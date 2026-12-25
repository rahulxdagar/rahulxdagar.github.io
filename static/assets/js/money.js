// Money moving between accounts, drawn on a canvas. Used by the MoneyTrail card and its report.
import { onScreen, calm } from './shared.js';

const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
/** Shapes criminals use to move money. x and y run from 0 to 1. */
export const SHAPES = {
  scatter_gather: { n: [[.08, .5], [.5, .1], [.5, .37], [.5, .63], [.5, .9], [.92, .5]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 5], [4, 5]] },
  gather_scatter: { n: [[.08, .15], [.08, .5], [.08, .85], [.5, .5], [.92, .15], [.92, .5], [.92, .85]], e: [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [3, 6]] },
  fan_out: { n: [[.12, .5], [.85, .08], [.92, .29], [.94, .5], [.92, .71], [.85, .92]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]] },
  fan_in: { n: [[.88, .5], [.15, .08], [.08, .29], [.06, .5], [.08, .71], [.15, .92]], e: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]] },
  cycle: { n: [[.5, .08], [.86, .32], [.76, .84], [.24, .84], [.14, .32]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
  bipartite: { n: [[.14, .15], [.14, .5], [.14, .85], [.86, .15], [.86, .5], [.86, .85]], e: [[0, 3], [0, 4], [1, 3], [1, 5], [2, 4], [2, 5]] },
  stack: { n: [[.08, .22], [.08, .78], [.5, .12], [.5, .5], [.5, .88], [.92, .28], [.92, .72]], e: [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6]] },
  random: { n: [[.1, .3], [.34, .78], [.46, .16], [.64, .6], [.84, .2], [.92, .8]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] },
};

export function network(canvas) {
  const c = canvas.getContext('2d');
  let W = 0, H = 0, nodes = [], edges = [], sweep = -1, found = false, clock = 0, mode = 'city', done = null;
  const quad = (a, b, k, t) => { const mx = (a.x + b.x) / 2 + (b.y - a.y) * k, my = (a.y + b.y) / 2 - (b.x - a.x) * k, u = 1 - t; return [u * u * a.x + 2 * u * t * mx + t * t * b.x, u * u * a.y + 2 * u * t * my + t * t * b.y, mx, my]; };
  function draw() {
    if (!W) return;
    const hot = css('--hot'), aqua = css('--aqua'), dim = css('--dim'), solid = css('--solid');
    c.clearRect(0, 0, W, H);
    for (const e of edges) {
      const a = nodes[e.a], b = nodes[e.b], lit = e.bad && (found || mode === 'shape' || (sweep >= 0 && Math.max(a.x, b.x) < sweep));
      const [, , mx, my] = quad(a, b, e.k, 0);
      c.strokeStyle = lit ? hot : dim; c.globalAlpha = lit ? 0.95 : 0.4; c.lineWidth = lit ? 4 : 1.6;
      c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(mx, my, b.x, b.y); c.stroke(); c.globalAlpha = 1;
      for (let i = 0; i < e.p; i++) {
        const [x, y] = quad(a, b, e.k, (clock * e.v + i / e.p + e.o) % 1);
        c.fillStyle = lit ? '#ffc21a' : aqua; c.beginPath(); c.arc(x, y, lit ? 6 : 3.4, 0, 7); c.fill();
        if (lit) { c.strokeStyle = '#0a2238'; c.lineWidth = 1.5; c.stroke(); }
      }
    }
    for (const n of nodes) {
      const lit = n.bad && (found || mode === 'shape' || (sweep >= 0 && n.x < sweep));
      c.fillStyle = lit ? hot : solid; c.strokeStyle = lit ? '#fff' : dim; c.lineWidth = 3;
      if (lit) { c.shadowColor = hot; c.shadowBlur = 18; }
      c.beginPath(); c.arc(n.x, n.y, n.r * (lit ? 1.25 : 1), 0, 7); c.fill(); c.shadowBlur = 0; c.stroke();
    }
    if (sweep >= 0) { const g = c.createLinearGradient(sweep - 130, 0, sweep, 0); g.addColorStop(0, '#22d3e600'); g.addColorStop(1, '#22d3e699'); c.fillStyle = g; c.fillRect(sweep - 130, 0, 130, H); c.fillStyle = '#22d3e6'; c.fillRect(sweep - 2, 0, 4, H); }
  }
  function city(key) {
    mode = 'city'; found = false; sweep = -1; nodes = []; edges = [];
    const cols = Math.max(5, Math.round(W / 84)), rows = Math.max(4, Math.round(H / 78));
    for (let i = 0; i < cols * rows; i++) nodes.push({ x: ((i % cols) + 0.5 + (Math.random() - 0.5) * 0.62) * (W / cols), y: (Math.floor(i / cols) + 0.5 + (Math.random() - 0.5) * 0.62) * (H / rows), r: 5 + Math.random() * 5 });
    for (let i = 0; i < nodes.length * 1.5; i++) {
      const a = Math.floor(Math.random() * nodes.length), near = nodes.map((n, j) => [Math.hypot(n.x - nodes[a].x, n.y - nodes[a].y), j]).sort((x, y) => x[0] - y[0]);
      edges.push({ a, b: near[1 + Math.floor(Math.random() * 6)][1], k: (Math.random() - 0.5) * 0.4, p: 1, v: 0.12 + Math.random() * 0.2, o: Math.random() });
    }
    const s = SHAPES[key], spots = s.n.map(([x, y]) => { const tx = W * (0.16 + x * 0.68), ty = H * (0.12 + y * 0.76); let best = 0, d = 1e9; nodes.forEach((n, j) => { const q = Math.hypot(n.x - tx, n.y - ty); if (q < d && !n.bad) { d = q; best = j; } }); nodes[best].bad = true; return best; });
    s.e.forEach(([a, b], i) => edges.push({ a: spots[a], b: spots[b], k: 0.1, p: 1, v: 0.24, o: i * 0.13, bad: true }));
  }
  function shape(key) {
    mode = 'shape'; sweep = -1; const s = SHAPES[key], m = 34;
    nodes = s.n.map(([x, y]) => ({ x: m + x * (W - 2 * m), y: m + y * (H - 2 * m), r: Math.min(15, (H - 2 * m) * 0.085), bad: true }));
    edges = s.e.map(([a, b], i) => ({ a, b, k: 0.08, p: 2, v: 0.34, o: i * 0.11, bad: true }));
  }
  let build = () => city('scatter_gather');
  new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    if (!r.width || (r.width === W && r.height === H)) return;
    W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); build(); draw();
  }).observe(canvas);
  onScreen(canvas.parentElement, (dt) => {
    clock += dt;
    if (sweep >= 0) { sweep += dt * W * 0.55; if (sweep > W + 130) { sweep = -1; found = true; done?.(); } }
    draw();
  });
  return {
    city(key) { build = () => city(key); if (W) { build(); draw(); } },
    shape(key) { build = () => shape(key); if (W) { build(); draw(); } },
    scan() { return new Promise((r) => { if (calm.matches) { found = true; draw(); r(); } else { done = r; sweep = 0; } }); },
  };
}
