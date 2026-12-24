// The skill pit: balls you can throw, with switchable gravity.
import { $, $$, clamp, calm, onScreen } from './shared.js';

export function pit() {
  const box = $('#pit .box'), flip = $('#gravity');
  const balls = $$('.ball', box).map((el) => ({ el, x: 0, y: 0, vx: 0, vy: 0, r: 40, a: 0 }));
  let W = 0, H = 0, held = null, gravity = 1, px = 0, py = 0;
  function size() {
    const first = !W; W = box.clientWidth; H = box.clientHeight;
    const k = clamp(Math.sqrt((W * H) / 420000), 0.62, 1);
    balls.forEach((b, i) => {
      b.r = +b.el.dataset.r * k; b.el.style.setProperty('--r', `${b.r}px`);
      if (first) { b.x = b.r + Math.random() * (W - 2 * b.r); b.y = calm.matches ? b.r + Math.random() * (H - 2 * b.r) : -b.r - i * 34; b.vx = (Math.random() - 0.5) * 120; }
      b.x = clamp(b.x, b.r, W - b.r); b.y = Math.min(b.y, H - b.r);
    });
  }
  function step(dt) {
    for (const b of balls) {
      if (b === held) { b.vx = (px - b.x) * 14; b.vy = (py - b.y) * 14; }
      else { b.vy += (gravity ? 1500 : 0) * dt; if (!gravity) { b.vx *= 0.998; b.vy *= 0.998; b.vy -= 5 * dt; } }
      b.x += b.vx * dt; b.y += b.vy * dt;
      const e = gravity ? 0.45 : 0.9;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * e; } else if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * e; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * e; if (Math.abs(b.vy) < 40 && gravity) b.vy = 0; b.vx *= 0.985; } else if (b.y < b.r && !gravity) { b.y = b.r; b.vy = Math.abs(b.vy) * e; }
    }
    // Push touching balls apart, then back inside the walls. A few rounds keep a full pit steady.
    for (let round = 0; round < 3; round++) {
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, over = a.r + b.r - d;
      if (over <= 0) continue;
      const nx = dx / d, ny = dy / d, ma = a.r * a.r, mb = b.r * b.r, m = ma + mb, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      a.x -= nx * over * (mb / m); a.y -= ny * over * (mb / m); b.x += nx * over * (ma / m); b.y += ny * over * (ma / m);
      if (v < 0) { const p = -(1 + (gravity ? 0.35 : 0.9)) * v; a.vx -= nx * p * (mb / m); a.vy -= ny * p * (mb / m); b.vx += nx * p * (ma / m); b.vy += ny * p * (ma / m); }
    }
    balls.forEach((b) => { b.x = clamp(b.x, b.r, W - b.r); b.y = Math.min(b.y, H - b.r); });
    }
  }
  const paint = () => balls.forEach((b) => { b.a += (b.vx / b.r) * 0.016; b.el.style.transform = `translate(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px) rotate(${clamp(Math.sin(b.a) * 16, -16, 16).toFixed(1)}deg)`; });
  box.classList.add('live');
  size(); new ResizeObserver(size).observe(box);
  if (calm.matches) { for (let i = 0; i < 700; i++) step(1 / 60); paint(); }
  onScreen(box, (dt) => { step(dt / 2); step(dt / 2); paint(); });

  const where = (e) => { const r = box.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
  box.addEventListener('pointerdown', (e) => { const el = e.target.closest('.ball'); if (!el) return; where(e); held = balls.find((b) => b.el === el); el.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', (e) => { if (held) where(e); });
  for (const t of ['pointerup', 'pointercancel']) box.addEventListener(t, () => { held = null; });
  flip.addEventListener('click', () => {
    gravity = 1 - gravity; flip.setAttribute('aria-checked', !!gravity);
    if (!gravity) balls.forEach((b) => { b.vy = -120 - Math.random() * 260; b.vx += (Math.random() - 0.5) * 260; });
  });
  $('#shake').addEventListener('click', () => { balls.forEach((b) => { b.vy = -500 - Math.random() * 700; b.vx = (Math.random() - 0.5) * 900; }); if (calm.matches) { for (let i = 0; i < 400; i++) step(1 / 60); paint(); } });
}
