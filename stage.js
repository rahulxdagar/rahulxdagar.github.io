// The pictures that change while you read the steps: a thousand small squares that rearrange themselves.
// Each set has five scenes. A scene gives every square a place, a size and a colour.
const SUN = [240, 196, 105], RED = [255, 90, 60], N = 1000;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const at = (x, y, s, a, c = SUN, o = 0) => ({ x, y, s, a, c, o }); // o: 1 = drawn as an outline

// Payments that look the same, alerts, sorted alerts, one case, one report
function money(area, st) {
  const BAD = 613, isCase = (i) => i % 25 === 13; // forty of them, and BAD is one
  const realCase = 'rrrrrrrrrrrrrrfrrrfrfrfrffffffffffffffff'; // twenty real, twenty false, almost in order
  let net;
  const grid40 = (fn, dim) => {
    const A = area(), c = Math.min((A.w * 0.84) / 10, (A.h * 0.88) / 4);
    let k = 0;
    return scenes[0]().map((p, i) => { if (!isCase(i)) return { ...p, s: p.s * 0.7, a: dim, c: SUN }; const n = k++; return fn(n, A.cx + ((n % 10) - 4.5) * c, A.cy + (Math.floor(n / 10) - 1.5) * c, c * 0.68); });
  };
  const scenes = [
    () => {
      const A = area(), cols = Math.round(Math.sqrt((N * A.w) / A.h)), rows = Math.ceil(N / cols), c = Math.min(A.w / cols, A.h / rows), x0 = A.cx - (c * cols) / 2, y0 = A.cy - (c * rows) / 2;
      return Array.from({ length: N }, (_, i) => at(x0 + ((i % cols) + 0.5) * c, y0 + (Math.floor(i / cols) + 0.5) * c, i === BAD ? c * 0.8 : c * 0.4, 1, i === BAD ? RED : SUN));
    },
    () => grid40((n, x, y, s) => at(x, y, s, 1), 0.16),
    () => grid40((n, x, y, s) => (realCase[n] === 'r' ? at(x, y, s, 1, RED) : at(x, y, s, 0.8, SUN, 1)), 0.05),
    () => {
      const A = area(), dx = Math.min(A.w * 0.4, 380), dy = Math.min(A.h * 0.22, 108), y = A.cy;
      net = { n: [[A.cx - dx, y], [A.cx, y - 2 * dy], [A.cx, y - dy], [A.cx, y], [A.cx, y + dy], [A.cx, y + 2 * dy], [A.cx + dx, y]] };
      net.e = [1, 2, 3, 4, 5].flatMap((m) => [[0, m], [m, 6]]);
      const big = Math.min(dy * 0.56, 48);
      let k = 0;
      return scenes[0]().map((p, i) => {
        if (isCase(i)) { const n = k++ % 7, [nx, ny] = net.n[n]; return at(nx, ny, n === 0 || n === 6 ? big * 1.4 : big, 1, RED); }
        if (i % 3) return { ...p, s: p.s * 0.6, a: 0.05, c: SUN };
        const [a, b] = net.e[i % 10], u = Math.round(rnd(i) * 34) / 34, P = net.n[a], Q = net.n[b];
        return at(P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u, 3, 0.6);
      });
    },
    () => {
      const A = area(), w = Math.min(A.w * 0.86, 620), rows = 6, gap = Math.min(A.h / 6, 74), x0 = A.cx - w / 2 + gap * 0.3, y0 = A.cy - gap * 2.5, len = [0.94, 0.78, 0.88, 0.6, 0.9, 0.7], unit = w / 60;
      let k = 0;
      return Array.from({ length: N }, (_, i) => {
        if (isCase(i)) { const r = k++ % rows; return at(x0, y0 + r * gap, gap * 0.56, 1, r === 3 ? RED : SUN, r === 3 ? 1 : 0); }
        const r = i % rows;
        let q = Math.floor(rnd(i + 5) * 52 * len[r]);
        if ((q * 7 + r * 3) % 9 === 0) q = Math.max(1, q - 1); // gaps between words
        return at(x0 + gap * 0.75 + q * unit, y0 + r * gap, unit * 1.02, r === 3 ? 0.03 : 0.9);
      });
    },
  ];
  const extra = (g, step, to, show, t) => {
    if (step === 0) { const p = to[BAD]; g.strokeStyle = `rgba(${RED},${show})`; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, (st.phone ? 9 : 14) + (st.calm ? 0 : Math.sin(t / 420) * 3), 0, 7); g.stroke(); }
    if (step === 3) {
      g.fillStyle = `rgba(255,250,240,${show})`;
      net.e.forEach(([a, b], k) => { const u = st.calm ? 0.5 : (t / 1500 + (a ? 0.5 : 0) + k * 0.07) % 1, A = net.n[a], B = net.n[b]; g.beginPath(); g.arc(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, 4.5, 0, 7); g.fill(); });
    }
    if (step === 4) {
      let seen = 0;
      for (let i = 0; i < N && seen < 6; i++) if (isCase(i)) { const p = to[i], s = p.s * 0.26; g.lineWidth = Math.max(2.5, p.s * 0.1); g.strokeStyle = seen === 3 ? `rgba(${RED},${show})` : `rgba(11,10,9,${show})`; g.beginPath(); if (seen === 3) { g.moveTo(p.x - s, p.y - s); g.lineTo(p.x + s, p.y + s); g.moveTo(p.x + s, p.y - s); g.lineTo(p.x - s, p.y + s); } else { g.moveTo(p.x - s, p.y); g.lineTo(p.x - s * 0.25, p.y + s * 0.75); g.lineTo(p.x + s, p.y - s * 0.75); } g.stroke(); seen++; }
    }
  };
  return { scenes, extra, round: (step, i) => step === 3 && isCase(i), alive: [0, 3] };
}

// Sensor rows, the same rows on one beat, one that drifts, an alert on every screen, fewer false alarms
function sensor(area) {
  const COLS = 50, ROWS = 20, BAD = 9, FROM = 27, row = (i) => Math.floor(i / COLS), col = (i) => i % COLS;
  const wave = (r, k, h) => (Math.sin(k * 0.16 * (1 + (r % 4) * 0.4) + r * 1.7) + Math.sin(k * 0.55 + r) * 0.35) * h * 0.24;
  const lay = () => { const A = area(); return { A, x: (k) => A.x + ((k + 0.5) / COLS) * A.w, y: (r) => A.y + ((r + 0.5) / ROWS) * A.h, h: A.h / ROWS, s: Math.max(2.4, Math.min(5, A.w / COLS * 0.42)) }; };
  const drift = (k) => Math.max(0, k - FROM) ** 1.35;
  const screens = () => { const A = area(), cols = Math.round(Math.sqrt((N * A.w) / A.h)), rows = Math.ceil(N / cols), c = Math.min(A.w / cols, A.h / rows); return { A, c, x0: A.cx - (c * cols) / 2, y0: A.cy - (c * rows) / 2, cols }; };
  const scenes = [
    () => { const L = lay(); return Array.from({ length: N }, (_, i) => { const r = row(i), k = col(i), j = (rnd(i) - 0.5) * 2.6; return at(Math.min(L.A.x + L.A.w, Math.max(L.A.x, L.x(k + j))), L.y(r) + wave(r, k + j, L.h) + (rnd(i + 9) - 0.5) * L.h * 0.3, L.s * (0.6 + rnd(i + 3) * 0.7), 0.45 + rnd(i + 4) * 0.55); }); },
    () => { const L = lay(); return Array.from({ length: N }, (_, i) => at(L.x(col(i)), L.y(row(i)) + wave(row(i), col(i), L.h), L.s, 1)); },
    () => { const L = lay(); return Array.from({ length: N }, (_, i) => { const r = row(i), k = col(i), y = L.y(r) + wave(r, k, L.h); if (r !== BAD) return at(L.x(k), y, L.s * 0.8, 0.13); return at(L.x(k), y - drift(k) * L.h * 0.085, L.s * 1.7, 1, k >= FROM ? RED : SUN); }); },
    () => { const S = screens(); return Array.from({ length: N }, (_, i) => { const x = S.x0 + ((i % S.cols) + 0.5) * S.c, y = S.y0 + (Math.floor(i / S.cols) + 0.5) * S.c, d = Math.hypot(x - S.A.cx, y - S.A.cy); return at(x, y, S.c * 0.56, d < S.c * 2.6 ? 0 : 0.85, SUN, 1); }); },
    () => { const A = area(), c = Math.min(A.w / 20, A.h / 5); let n = 0; return Array.from({ length: N }, (_, i) => { const m = i % 10 ? Math.floor(rnd(i) * 100) : n++, x = A.cx + ((m % 20) - 9.5) * c, y = A.cy + (Math.floor(m / 20) - 2) * c, gone = (m * 37) % 100 < 35; return i % 10 ? at(x, y, 2, 0) : at(x, y, c * 0.68, gone ? 0.75 : 1, SUN, gone ? 1 : 0); }); },
  ];
  const extra = (g, step, to, show, t, calm) => {
    if (step === 2) { const L = lay(); g.strokeStyle = `rgba(255,250,240,${show})`; g.lineWidth = 2; g.setLineDash([2, 5]); g.beginPath(); for (let k = FROM - 1; k < COLS; k++) g[k === FROM - 1 ? 'moveTo' : 'lineTo'](L.x(k), L.y(BAD) + wave(BAD, k, L.h)); g.stroke(); g.setLineDash([]); }
    if (step === 3) {
      const S = screens(), max = Math.hypot(S.A.w, S.A.h) / 2, r = calm ? max * 0.55 : ((t / 1900) % 1) * max * 1.15;
      g.fillStyle = `rgba(${RED},${show})`;
      for (const p of to) { const d = Math.hypot(p.x - S.A.cx, p.y - S.A.cy); if (p.a && (calm ? d < r : d < r && d > r - max * 0.26)) g.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
      g.beginPath(); g.arc(S.A.cx, S.A.cy, S.c * 1.7, 0, 7); g.fill();
    }
  };
  // The rows move a little while nobody has cleaned them up yet
  const drift0 = (step, p, i, t) => (step === 0 ? Math.sin(t / 380 + i * 0.7) * p.s * 0.5 : 0);
  return { scenes, extra, round: () => false, alive: [0, 3], sway: drift0 };
}

// Forty boards, the student jobs, one posting with the line that rules you out, the wall, the tracker
function jobs(area, st) {
  const isJob = (i) => i % 22 === 13 && i < 981; // forty-four of them
  const no = new Set([3, 9, 14, 20, 27, 33, 41]), ask = new Set([6, 17, 24, 36, 39]);
  const COLS = [['Saved', 14], ['Applied', 10], ['Interview', 6], ['Offer', 2]]; // the 32 that are clear
  const tiles = (fn, dim) => {
    const A = area(), cols = st.phone ? 8 : 11, rows = 44 / cols, c = Math.min(A.w / cols, A.h / Math.ceil(rows));
    let k = 0;
    return scenes[0]().map((p, i) => { if (!isJob(i)) return { ...p, a: dim }; const n = k++; return fn(n, A.cx + ((n % cols) - (cols - 1) / 2) * c, A.cy + (Math.floor(n / cols) - (Math.ceil(rows) - 1) / 2) * c, c * 0.78); });
  };
  const board = () => { const A = area(), w = Math.min(A.w, 760) / 4, c = Math.min(w * 0.36, (A.h - 40) / 7); return { c, x: (k) => A.cx + (k - 1.5) * w, y: A.cy - (c * 7) / 2 + 24 }; };
  const LINE = 6, page = () => { const A = area(), w = Math.min(A.w * 0.9, 620), gap = Math.min(A.h / 12, 40); return { w, gap, x: A.cx - w / 2, y: A.cy - gap * 5.5 }; };
  const scenes = [
    () => {
      const A = area(), cols = A.w > A.h ? 8 : 5, rows = 40 / cols, c = Math.min(A.w / cols, A.h / rows), s = (c * 0.72) / 5;
      return Array.from({ length: N }, (_, i) => { const b = Math.floor(i / 25), q = i % 25; return at(A.cx + ((b % cols) - (cols - 1) / 2) * c + ((q % 5) - 2) * s, A.cy + (Math.floor(b / cols) - (rows - 1) / 2) * c + (Math.floor(q / 5) - 2) * s, s * 0.66, 1); });
    },
    () => tiles((n, x, y, s) => at(x, y, s, 1), 0.1),
    () => {
      const P = page(), unit = P.w / 62, len = [0.5, 0.96, 0.9, 0.98, 0.7, 0.94, 0.86, 0.97, 0.62, 0.95, 0.9, 0.55];
      return Array.from({ length: N }, (_, i) => {
        const r = i % 12;
        let q = Math.floor(rnd(i + 5) * 62 * len[r]);
        if ((q * 7 + r * 3) % 9 === 0) q = Math.max(1, q - 1); // gaps between words
        return at(P.x + (q + 0.5) * unit, P.y + r * P.gap, unit * 1.02, r === LINE ? 1 : 0.4, r === LINE ? RED : SUN);
      });
    },
    () => tiles((n, x, y, s) => (no.has(n) ? at(x, y, s, 1, RED) : at(x, y, s, 1, SUN, ask.has(n) ? 1 : 0)), 0.04),
    () => {
      const B = board(), spot = COLS.flatMap(([, n], k) => Array.from({ length: n }, (_, j) => [B.x(k) + ((j % 2) - 0.5) * B.c, B.y + (Math.floor(j / 2) + 0.5) * B.c]));
      let k = 0, m = 0;
      return scenes[3]().map((p, i) => { if (!isJob(i)) return { ...p, a: 0 }; const n = k++; if (no.has(n) || ask.has(n)) return { ...p, a: 0 }; const [x, y] = spot[m++]; return at(x, y, B.c * 0.8, 1); });
    },
  ];
  const extra = (g, step, to, show, t) => {
    if (step === 0 && !st.calm) { // one board after the other is checked
      const b = Math.floor(t / 260) % 40, p = to[b * 25 + 12], s = p.s * 9.4;
      g.strokeStyle = `rgba(255,250,240,${show})`; g.lineWidth = 2; g.strokeRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    if (step === 2) { const P = page(), h = P.gap * 0.86; g.strokeStyle = `rgba(${RED},${show})`; g.lineWidth = 2; g.strokeRect(P.x - 10, P.y + LINE * P.gap - h / 2, P.w * 0.86 + 20, h); }
    if (step === 3) {
      let n = 0;
      g.strokeStyle = `rgba(11,10,9,${show})`; g.lineWidth = 3;
      to.forEach((p, i) => { if (!isJob(i)) return; if (no.has(n++)) { const s = p.s / 2; g.beginPath(); g.moveTo(p.x - s, p.y - s); g.lineTo(p.x + s, p.y + s); g.stroke(); } });
    }
    if (step === 4) { const B = board(); g.fillStyle = `rgba(${SUN},${show})`; g.textAlign = 'center'; g.font = `700 ${st.phone ? 15 : 20}px ${getComputedStyle(document.body).fontFamily}`; COLS.forEach(([name], k) => g.fillText(name, B.x(k), B.y - 14)); }
  };
  return { scenes, extra, round: () => false, alive: [0] };
}

function stage(box) {
  const cv = $('canvas', box), g = cv.getContext('2d'), cap = $('.cap', box), items = $$('.steps li', box), marks = $$('.ticks li', box), list = $('.steps ol', box);
  let W = 0, H = 0, now = [], from = [], to = [], t0 = -1e9, step = -1, raf = 0, near = false;
  // The free area of the picture, between the step numbers and the caption
  const area = () => { const s = phone.matches, y = s ? 56 : 70, b = H - (s ? 100 : 86); return { x: W * 0.06, y, w: W * 0.88, h: b - y, cx: W / 2, cy: (y + b) / 2 }; };
  const set = { money, sensor, jobs }[box.dataset.steps](area, { calm, get phone() { return phone.matches; } });
  const ease = (t) => 1 - (1 - t) ** 4;

  function draw(t) {
    raf = 0;
    g.clearRect(0, 0, W, H);
    const age = t - t0, alive = set.alive.includes(step);
    for (let i = 0; i < N; i++) {
      const a = from[i], b = to[i], u = calm ? 1 : ease(Math.min(1, Math.max(0, (age - rnd(i) * 420) / 950)));
      const p = u >= 1 ? b : { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, s: a.s + (b.s - a.s) * u, a: a.a + (b.a - a.a) * u, c: u < 0.5 ? a.c : b.c, o: u < 0.5 ? a.o : b.o };
      now[i] = p;
      if (p.a < 0.01) continue;
      const col = `rgba(${p.c},${p.a})`, y = p.y + (set.sway && !calm && u >= 1 ? set.sway(step, p, i, t) : 0);
      if (p.o) { g.strokeStyle = col; g.lineWidth = p.s > 14 ? 2 : 1; g.setLineDash(p.s > 14 ? [2, 3] : []); g.strokeRect(p.x - p.s / 2, y - p.s / 2, p.s, p.s); g.setLineDash([]); } else if (set.round(step, i)) { g.fillStyle = col; g.beginPath(); g.arc(p.x, y, p.s / 2, 0, 7); g.fill(); } else { g.fillStyle = col; g.fillRect(p.x - p.s / 2, y - p.s / 2, p.s, p.s); }
    }
    const show = calm ? 1 : Math.min(1, Math.max(0, (age - 900) / 500));
    if (show) set.extra(g, step, to, show, t, calm);
    if (near && !calm && (age < 1500 || alive)) raf = requestAnimationFrame(draw);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  function go(n) {
    if (n === step) return;
    step = n;
    items.forEach((l, i) => l.classList.toggle('on', i === n));
    marks.forEach((l, i) => l.classList.toggle('on', i === n));
    cap.style.opacity = 0;
    setTimeout(() => { cap.textContent = items[n].dataset.cap; cap.style.opacity = 1; }, calm ? 0 : 280);
    from = now.length ? now.map((p) => ({ ...p })) : set.scenes[n]();
    to = set.scenes[n]();
    t0 = performance.now();
    kick();
  }
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (!r.width || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (step >= 0) { from = to = set.scenes[step](); t0 = -1e9; kick(); }
  }
  size();
  go(0);
  new ResizeObserver(size).observe(cv);
  const pick = () => {
    if (phone.matches) { const m = list.scrollLeft + list.clientWidth / 2; return items.reduce((b, l, i) => (Math.abs(l.offsetLeft + l.offsetWidth / 2 - m) < Math.abs(items[b].offsetLeft + items[b].offsetWidth / 2 - m) ? i : b), 0); }
    const y = innerHeight * 0.52;
    return Math.max(0, items.findLastIndex((l) => l.getBoundingClientRect().top < y));
  };
  let q = false;
  const on = () => { if (near && !q) { q = true; requestAnimationFrame(() => { q = false; go(pick()); }); } };
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) { kick(); on(); } }).observe(cv);
  addEventListener('scroll', on, { passive: true });
  list.addEventListener('scroll', on, { passive: true });
}
for (const b of $$('[data-steps]')) { try { stage(b); } catch (e) { console.error(e); } }
