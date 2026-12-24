// A miniature of the anomaly detection idea: an autoencoder learns what three related
// sensors look like when the machine is healthy, then alarms when it can't rebuild a reading.
// Everything here is plain arithmetic, trained in the visitor's browser when the page loads.

export const HZ = 20;                       // readings per second
export const TAGS = ['Pressure', 'Temperature', 'Vibration'];
export const LIMIT = 1.35;                  // the old-style fixed limit, same for every tag

export function random(seed) {              // mulberry32: small, seeded, repeatable
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

// ---- the machine: one hidden "load" drives all three sensors ----
export class Machine {
  constructor(seed = 7) {
    this.r = random(seed);
    this.t = this.r() * 1000;
    this.wander = 0;
    this.heat = 0;
    this.fault = null;
    this.last = [0, 0, 0];
  }

  inject(kind, tag = Math.floor(this.r() * 3)) {
    const seconds = { spike: 0.7, drift: 7, stuck: 7, broken: 60 }[kind];
    this.fault = { kind, tag, age: 0, life: seconds * HZ, held: this.last[tag], sign: this.r() < 0.5 ? -1 : 1 };
    return this.fault;
  }

  step() {
    this.t += 1 / HZ;
    this.wander = this.wander * 0.985 + gauss(this.r) * 0.03;
    const load = 0.55 * Math.sin(this.t * 0.86) + 0.28 * Math.sin(this.t * 2.03 + 1) + this.wander;
    this.heat += (load - this.heat) / (0.7 * HZ);
    const out = [
      load + gauss(this.r) * 0.03,
      this.heat * 1.15 + gauss(this.r) * 0.02,
      1.5 * load * load - 0.45 + gauss(this.r) * 0.05,
    ];
    const f = this.fault;
    if (f) {
      if (f.kind === 'spike') out[f.tag] += f.sign * 1.9 * Math.sin((Math.PI * f.age) / f.life);
      if (f.kind === 'drift') out[f.tag] += f.sign * 0.95 * Math.min(1, f.age / (f.life * 0.75));
      if (f.kind === 'broken') { const k = Math.min(1, f.age / 24); out[f.tag] += f.sign * 1.15 * k + 0.5 * k * Math.sin(f.age * 1.7); }
      if (f.kind === 'stuck') out[f.tag] = f.held + gauss(this.r) * 0.004;
      if (++f.age >= f.life) this.fault = null;
    }
    this.last = out;
    return out;
  }
}

// ---- windows: 0.8 s of all three sensors, every second reading ----
const TAPS = 8, STRIDE = 2, SPAN = TAPS * STRIDE, INPUTS = TAPS * 3, HIDDEN = 6;

export class Window {
  constructor() { this.rows = []; }
  push(row) {
    this.rows.push(row);
    if (this.rows.length > SPAN) this.rows.shift();
    if (this.rows.length < SPAN) return null;
    const x = new Float64Array(INPUTS);
    for (let c = 0, k = 0; c < 3; c++) for (let i = 0; i < SPAN; i += STRIDE) x[k++] = this.rows[i][c];
    return x;
  }
}

// ---- the autoencoder: 24 inputs -> 6 tanh units -> 24 outputs, trained with Adam ----
export class Autoencoder {
  constructor(seed = 11) {
    const r = random(seed);
    this.n = HIDDEN * (INPUTS + 1) + INPUTS * (HIDDEN + 1);
    this.w = Float64Array.from({ length: this.n }, () => gauss(r) * 0.2);
    this.h = new Float64Array(HIDDEN);
    this.y = new Float64Array(INPUTS);
  }

  forward(x) {
    const { w, h, y } = this;
    let k = 0;
    for (let j = 0; j < HIDDEN; j++) {
      let s = w[k++];
      for (let i = 0; i < INPUTS; i++) s += w[k++] * x[i];
      h[j] = Math.tanh(s);
    }
    let e = 0;
    for (let i = 0; i < INPUTS; i++) {
      let s = w[k++];
      for (let j = 0; j < HIDDEN; j++) s += w[k++] * h[j];
      y[i] = s;
      e += (s - x[i]) ** 2;
    }
    return e / INPUTS;                      // reconstruction error
  }

  train(data, epochs = 24, batch = 16, rate = 0.006, seed = 3) {
    const r = random(seed), { w, h, y, n } = this;
    const g = new Float64Array(n), m = new Float64Array(n), v = new Float64Array(n), dh = new Float64Array(HIDDEN);
    const order = data.map((_, i) => i);
    let step = 0;
    for (let ep = 0; ep < epochs; ep++) {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      for (let b = 0; b + batch <= order.length; b += batch) {
        g.fill(0);
        for (let q = 0; q < batch; q++) {
          const x = data[order[b + q]];
          this.forward(x);
          dh.fill(0);
          let k = HIDDEN * (INPUTS + 1);
          for (let i = 0; i < INPUTS; i++) {
            const d = (2 * (y[i] - x[i])) / (INPUTS * batch);
            g[k++] += d;
            for (let j = 0; j < HIDDEN; j++) { dh[j] += d * w[k]; g[k++] += d * h[j]; }
          }
          k = 0;
          for (let j = 0; j < HIDDEN; j++) {
            const d = dh[j] * (1 - h[j] * h[j]);
            g[k++] += d;
            for (let i = 0; i < INPUTS; i++) g[k++] += d * x[i];
          }
        }
        step++;
        const lr = (rate * Math.sqrt(1 - 0.999 ** step)) / (1 - 0.9 ** step) * (1 - ep / (epochs * 1.15));
        for (let i = 0; i < n; i++) {
          m[i] = 0.9 * m[i] + 0.1 * g[i];
          v[i] = 0.999 * v[i] + 0.001 * g[i] * g[i];
          w[i] -= (lr * m[i]) / (Math.sqrt(v[i]) + 1e-8);
        }
      }
    }
  }
}

// ---- detector: smooths the error and compares it with a threshold set by the knob ----
export class Detector {
  constructor() {
    const data = [];
    for (let s = 0; s < 6; s++) {
      const machine = new Machine(100 + s), win = new Window();
      for (let i = 0; i < 1500; i++) {
        const x = win.push(machine.step());
        if (x && i % 5 === 0) data.push(x);
      }
    }
    this.model = new Autoencoder();
    this.model.train(data);
    this.reset();
    // Thresholds come from healthy readings the model has never seen.
    const healthy = [], machine = new Machine(999);
    for (let i = 0; i < 6000; i++) {
      const s = this.score(machine.step());
      if (s !== null) healthy.push(s);
    }
    healthy.sort((a, b) => a - b);
    const q = (p) => healthy[Math.floor(p * (healthy.length - 1))];
    this.low = q(0.9);                      // knob at 10: jumpy
    this.high = q(0.999) * 9;               // knob at 0: half asleep
    this.reset();
  }

  reset() { this.win = new Window(); this.ema = null; this.on = false; this.quiet = 0; }

  score(row) {
    const x = this.win.push(row);
    if (!x) return null;
    const e = this.model.forward(x);
    this.ema = this.ema === null ? e : this.ema * 0.65 + e * 0.35;
    return this.ema;
  }

  threshold(knob) { return this.high * (this.low / this.high) ** (knob / 10); }

  push(row, knob) {
    const score = this.score(row), limit = this.threshold(knob);
    if (score !== null) {
      if (score > limit) { this.on = true; this.quiet = 0; }
      else if (this.on && ++this.quiet > 12) this.on = false;
    }
    return { score: score ?? 0, limit, alarm: this.on, fixed: row.some((v) => Math.abs(v) > LIMIT) };
  }
}
