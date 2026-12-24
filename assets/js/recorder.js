import { $, $$, calm, say, punch } from './shared.js';
import { play } from './sound.js';
import { Machine, Detector, HZ, TAGS, LIMIT } from './detector.js';

const PX = 3.2;                              // paper moved per reading
const INK = ['#c7321a', '#1d4f9e', '#1b2422'];

export function startRecorder() {
  const root = $('#recorder'), canvas = $('#paper'), c = canvas.getContext('2d');
  const knob = $('#knob'), status = $('#rec-status'), drive = $('#drive');
  const lampAe = $('#alarm-ae'), lampFixed = $('#alarm-fixed');

  const began = performance.now();
  const detector = new Detector();
  const took = Math.max(1, Math.round(performance.now() - began));
  const machine = new Machine(45);
  const log = [];                            // one entry per reading: values, alarm, fixed, mark
  let running = !calm.matches, visible = true, tripped = false, open = null, total = 0, W = 0, H = 0;

  function tick(live) {
    const o = machine.step();
    const r = detector.push(o, +knob.value);
    const prev = log.at(-1), entry = { v: o, ae: r.alarm, fixed: r.fixed, mark: null };
    log.push(entry); total++;
    if (log.length > 900) log.shift();
    if (r.alarm && !prev?.ae) {
      // An alarm counts as a catch while the fault is there, or just after it clears.
      if (open && !open.caught && total - open.at < open.life + HZ) {
        open.caught = true;
        const s = ((total - open.at) / HZ).toFixed(1);
        entry.mark = `caught in ${s} s`;
        if (live) {
          say(status, `Caught after ${s} s. ${open.fixed ? 'The fixed limits noticed too.' : 'The fixed limits have seen nothing.'}`, 'good');
          play('alarm'); punch('fault');
        }
      } else if (!open) {
        entry.mark = 'false alarm';
        if (live) { say(status, 'False alarm: nothing is broken. Try turning the sensitivity down.', 'bad'); play('alarm'); }
      }
    }
    if (open) {
      if (r.fixed) open.fixed = true;
      if (total - open.at > open.life + HZ) {
        if (!open.caught && live) say(status, `Missed it. ${open.tag} was broken and the autoencoder said nothing. Try more sensitivity.`, 'bad');
        open = null;
      }
    }
    if (live) {
      set(lampAe, r.alarm); set(lampFixed, r.fixed);
    }
  }
  function set(el, on) {
    if (el.classList.contains('on') === on) return;
    el.classList.toggle('on', on);
    el.lastElementChild.textContent = on ? 'alarm' : 'quiet';
  }

  function inject(kind, live = true) {
    const tag = kind === 'stuck' ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 3);
    const f = machine.inject(kind, tag);
    open = { at: total, life: f.life, caught: false, fixed: false, tag: TAGS[tag] };
    if (log.length) log.at(-1).start = { stuck: 'frozen', drift: 'drifting', spike: 'spike' }[kind];
    if (log.length) log.at(-1).tag = tag;
    if (!live) return;
    say(status, { stuck: `${TAGS[tag]} is frozen at its last reading. Its value still looks normal.`, drift: `${TAGS[tag]} is slowly drifting away from the truth.`, spike: `${TAGS[tag]} just jumped.` }[kind]);
    play('clunk');
    if (!running) { for (let i = 0; i < f.life + HZ * 2; i++) tick(true); draw(); }
  }

  function draw() {
    const pens = W - 34, lane = (H - 26) / 3, dark = '#1d2320';
    c.fillStyle = '#f6f1e1'; c.fillRect(0, 0, W, H);
    const drift = (total * PX) % 24;
    c.lineWidth = 1; c.strokeStyle = '#9cc4b080'; c.beginPath();
    for (let x = -drift; x < W; x += 12) { c.moveTo(x, 13); c.lineTo(x, H - 13); }
    for (let k = 0; k <= 12; k++) { const y = 13 + (k * (H - 26)) / 12; c.moveTo(0, y); c.lineTo(W, y); }
    c.stroke();
    c.fillStyle = '#22292a';                 // sprocket holes
    for (let x = -drift; x < W + 24; x += 24) { c.beginPath(); c.arc(x, 6.5, 2.6, 0, 7); c.arc(x, H - 6.5, 2.6, 0, 7); c.fill(); }

    const n = Math.min(log.length, Math.ceil(pens / PX) + 2), first = log.length - n;
    const X = (i) => pens - (log.length - 1 - i) * PX;
    c.fillStyle = '#ff5a3638';               // shaded wherever the autoencoder was alarming
    for (let i = first; i < log.length; i++) if (log[i].ae) c.fillRect(X(i) - PX, 13, PX + 0.4, H - 26);

    for (let k = 0; k < 3; k++) {
      const mid = 13 + lane * (k + 0.5), amp = lane * 0.27;
      const Y = (v) => mid - Math.max(-1.8, Math.min(1.8, v)) * amp;
      c.strokeStyle = '#4d575180'; c.lineWidth = 1; c.setLineDash([3, 5]); c.beginPath();
      for (const s of [LIMIT, -LIMIT]) { c.moveTo(0, Y(s)); c.lineTo(pens, Y(s)); }
      c.stroke(); c.setLineDash([]);
      c.strokeStyle = INK[k]; c.lineWidth = 2; c.lineJoin = 'round'; c.beginPath();
      for (let i = first; i < log.length; i++) c.lineTo(X(i), Y(log[i].v[k]));
      c.stroke();
      const y = Y(log.at(-1)?.v[k] ?? 0);     // pen arm
      c.strokeStyle = '#3b4244'; c.lineWidth = 4; c.beginPath(); c.moveTo(W, mid); c.lineTo(pens + 3, y); c.stroke();
      c.fillStyle = INK[k]; c.beginPath(); c.arc(pens + 1, y, 4.5, 0, 7); c.fill();
      c.font = '600 14px "National Park", sans-serif'; c.textAlign = 'left';
      const w = c.measureText(TAGS[k]).width;
      c.fillStyle = '#f6f1e1e6'; c.fillRect(6, 15 + lane * k, w + 10, 18);
      c.fillStyle = INK[k]; c.fillText(TAGS[k], 11, 29 + lane * k);
    }
    c.font = '13px "B612 Mono", monospace';
    for (let i = first; i < log.length; i++) {
      const e = log[i];
      if (e.start) {
        const x = X(i), top = 13 + lane * e.tag;
        c.strokeStyle = dark; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, top + 4); c.lineTo(x, top + lane - 4); c.stroke();
        note(e.start, x + 5, top + lane - 8, 'left', dark);
      }
      if (e.mark) note(e.mark, X(i) + 4, H - 18, 'left', '#8f2110');
    }
  }
  function note(text, x, y, align, colour) {
    const w = c.measureText(text).width, left = align === 'right' ? x - w : x;
    c.fillStyle = '#f6f1e1e6'; c.fillRect(left - 3, y - 12, w + 6, 16);
    c.fillStyle = colour; c.textAlign = 'left'; c.fillText(text, left, y);
  }

  function size() {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    if (!r.width) return;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
    c.setTransform(d, 0, 0, d, 0, 0);
    draw();
  }

  // Start with a used roll of paper: a frozen sensor that was caught a few seconds ago.
  for (let i = 0; i < 700; i++) tick(false);
  machine.inject('stuck', 0);
  open = { at: total, life: 7 * HZ, caught: false, fixed: false, tag: TAGS[0] };
  log.at(-1).start = 'frozen'; log.at(-1).tag = 0;
  for (let i = 0; i < 7 * HZ + 14; i++) tick(false);
  open = null;
  say(status, `Healthy. The network trained in ${took} ms when you opened the page.`);

  let last = 0, debt = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (!running || !visible || tripped) return;
    debt += dt * HZ;
    if (debt < 1) return;
    while (debt >= 1) { tick(true); debt--; }
    draw();
  }
  requestAnimationFrame(frame);

  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(root);
  document.fonts?.ready.then(draw);

  $$('[data-fault]', root).forEach((b) => b.addEventListener('click', () => inject(b.dataset.fault)));
  const turn = () => knob.nextElementSibling.style.setProperty('--v', knob.value / 10);
  knob.addEventListener('input', () => { turn(); play('click'); });
  turn();
  drive.setAttribute('aria-checked', running);
  drive.addEventListener('click', () => { running = !running; drive.setAttribute('aria-checked', running); play('click'); });

  document.addEventListener('trip', (e) => {
    tripped = e.detail;
    if (tripped) { set(lampAe, true); set(lampFixed, true); say(status, 'No signal.', 'bad'); }
    else { set(lampAe, false); set(lampFixed, false); say(status, 'Back online. All three sensors are reading.'); }
  });
  return { inject, detector };
}
