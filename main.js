// Motion and small helpers. The page is complete without this file.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 999px)');
const OUT = 'cubic-bezier(.22, 1, .36, 1)';

/* 1. Opening: the R fills up from 2018 to 2026, then becomes the logo */
function opening() {
  const el = $('.opening');
  if (!root.classList.contains('intro')) return el.remove();
  try { sessionStorage.seen = 1; } catch {}
  const full = $('.full', el), box = $('.o-box', el), count = $('.o-count', el), logo = $('.logo');
  const FILL = 1250;
  let done = false;
  const end = () => {
    if (done) return;
    done = true;
    root.classList.remove('intro');
    el.remove();
    logo.style.visibility = '';
  };
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((e) => addEventListener(e, end, { once: true, passive: true }));
  setTimeout(end, 4200); // whatever happens, the page shows

  logo.style.visibility = 'hidden';
  const fill = (v) => `inset(${100 - v}% -10% 0 -10%)`;
  full.animate([{ clipPath: fill(0) }, { clipPath: fill(100) }], { duration: FILL, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' });
  $('.o-line', el).animate([{ top: '98%' }, { top: '1.5%' }], { duration: FILL, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' });
  $$('.yr', el).forEach((y, i, all) => y.animate(phone.matches && i < all.length - 1 ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 1 }], { duration: 460, delay: 60 + i * 420, fill: 'both' }));
  const t0 = performance.now();
  (function tick(t) {
    if (done) return;
    const p = Math.min(1, Math.max(0, (t - t0) / FILL));
    full.style.setProperty('--turn', p);
    count.textContent = 2018 + Math.round(p * 8);
    if (p < 1) requestAnimationFrame(tick);
  })(t0);

  setTimeout(() => {
    if (done) return;
    $('.m-leg', full).animate([{ transform: 'none' }, { transform: 'rotate(-34deg)' }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' });
    full.animate([{ clipPath: 'none' }, { clipPath: 'none' }], { duration: 1, fill: 'forwards' });
  }, FILL + 40);

  setTimeout(() => {
    if (done) return;
    const a = full.getBoundingClientRect(), b = $('.mark', logo).getBoundingClientRect(), s = b.height / a.height;
    const ease = 'cubic-bezier(.65, 0, .22, 1)';
    $$('.ghost, .o-line, .yr, .o-count', el).forEach((n) => n.animate({ opacity: 0 }, { duration: 200, fill: 'forwards' }));
    box.style.zIndex = 2;
    full.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${s})` }], { duration: 720, easing: ease, fill: 'forwards' });
    el.animate([{ backgroundColor: '#f0c469' }, { backgroundColor: 'transparent' }], { duration: 300, delay: 60, fill: 'forwards' });
    el.style.backgroundImage = 'none';
    const rise = (n, from, delay, dur = 800) => n.animate([from, { transform: 'none', opacity: 1 }], { duration: dur, delay, easing: OUT, fill: 'backwards' });
    $$('.hero h1 span').forEach((n, i) => rise(n, { transform: 'translateY(105%)', opacity: 0 }, 120 + i * 90));
    $$('.h-intro, .h-facts, .h-work, .h-nums > div, .h-name .acts').forEach((n, i) => rise(n, { transform: 'translateY(26px)', opacity: 0 }, 240 + i * 55, 700));
    rise($('.photo'), { transform: 'translateY(-60px) rotate(-7deg)', opacity: 0 }, 260);
    $('.stamp').animate([{ opacity: 0, transform: 'rotate(20deg) scale(2.4)' }, { opacity: 1, transform: 'rotate(8deg) scale(.95)', offset: 0.7 }, { opacity: 1, transform: 'rotate(8deg)' }], { duration: 380, delay: 900, easing: 'ease-in', fill: 'backwards' });
    setTimeout(end, 730);
  }, FILL + 430);
}

/* 2. Bar: takes the colour of the section below it, and the dial shows progress */
function bar() {
  const el = $('.bar'), secs = $$('.sec'), dial = $('.logo .mark');
  let queued = false;
  const run = () => {
    queued = false;
    const y = el.offsetHeight / 2;
    const s = secs.findLast((n) => n.getBoundingClientRect().top <= y) || secs[0];
    el.dataset.tone = s.classList.contains('dark') ? 'dark' : 'sun';
    const max = root.scrollHeight - innerHeight;
    dial.style.setProperty('--turn', max > 0 ? Math.min(1, scrollY / max) : 0);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run);
  run();
}

/* 3. Menu */
function menu() {
  const el = $('.menu'), open = $('.menu-btn'), shut = $('.shut'), rest = [$('main'), $('footer'), $('.bar')];
  el.hidden = false;
  el.inert = true;
  const set = (on) => {
    el.classList.toggle('open', on);
    root.classList.toggle('menu-open', on);
    open.setAttribute('aria-expanded', on);
    el.inert = !on;
    rest.forEach((n) => { n.inert = on; });
    (on ? $('a', el) : open).focus({ preventScroll: true });
  };
  open.addEventListener('click', () => set(true));
  shut.addEventListener('click', () => set(false));
  $('.veil').addEventListener('click', () => set(false));
  el.addEventListener('click', (e) => { if (e.target.closest('ul a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.classList.contains('open')) set(false); });
}

/* 4. Text that appears from behind solid bars, one bar per line */
function covers() {
  const els = $$('.rv');
  if (calm) return;
  const lines = (el) => {
    const r = document.createRange();
    r.selectNodeContents(el);
    const box = el.getBoundingClientRect(), out = [];
    for (const c of r.getClientRects()) {
      const last = out.at(-1), mid = c.top + c.height / 2;
      if (last && Math.abs(last.mid - mid) < c.height * 0.4) { last.l = Math.min(last.l, c.left); last.r = Math.max(last.r, c.right); } else out.push({ l: c.left, r: c.right, mid });
    }
    const step = out.length > 1 ? (out.at(-1).mid - out[0].mid) / (out.length - 1) : parseFloat(getComputedStyle(el).lineHeight);
    return out.map((o) => ({ x: o.l - box.left, w: o.r - o.l, y: o.mid - box.top - step / 2, h: step + 1 }));
  };
  const cover = (el) => {
    $$('.cover', el).forEach((n) => n.remove());
    lines(el).forEach((l) => {
      const c = document.createElement('span');
      c.className = 'cover';
      c.style.cssText = `left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${l.h}px`;
      el.append(c);
    });
  };
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    waiting.delete(e.target);
    $$('.cover', e.target).forEach((c, i) => {
      c.animate([{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: 620, delay: 120 + i * 120, easing: 'cubic-bezier(.65, 0, .22, 1)', fill: 'forwards' }).finished.then(() => c.remove(), () => c.remove());
    });
  }), { rootMargin: '0px 0px -16% 0px', threshold: 0.2 });
  const waiting = new Set(els);
  const start = () => els.forEach((el) => {
    if (el.getBoundingClientRect().bottom < 0) return waiting.delete(el); // already read
    cover(el);
    io.observe(el);
  });
  document.fonts.ready.then(start);
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; waiting.forEach(cover); } });
}

/* 5. Charts draw themselves once */
function charts() {
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { threshold: 0.25 });
  $$('.days, .res').forEach((n) => io.observe(n));
  const tip = document.createElement('div');
  tip.className = 'tip';
  document.body.append(tip);
  $$('.cols').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const d = e.target.closest('[data-tip]');
      tip.style.opacity = d ? 1 : 0;
      if (!d) return;
      tip.textContent = d.dataset.tip;
      const x = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, e.clientX - tip.offsetWidth / 2));
      tip.style.transform = `translate(${x}px, ${e.clientY - tip.offsetHeight - 16}px)`;
    });
    c.addEventListener('pointerleave', () => { tip.style.opacity = 0; });
  });
  const shapes = $('.p-shapes ul');
  if (shapes) new IntersectionObserver(([e]) => shapes.classList.toggle('go', e.isIntersecting && phone.matches)).observe(shapes);
}

/* 6. How it works: a thousand payments that rearrange themselves, step by step */
function steps() {
  const box = $('[data-steps]');
  if (!box) return;
  const cv = $('canvas', box), g = cv.getContext('2d'), cap = $('.cap', box), items = $$('.steps li', box), marks = $$('.ticks li', box), list = $('.steps ol', box);
  const SUN = [240, 196, 105], RED = [255, 90, 60], N = 1000, CASES = 40, BAD = 613;
  let W = 0, H = 0, now = [], from = [], to = [], t0 = -1e9, step = -1, raf = 0, near = false, net;
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
  const at = (x, y, s, a, c = SUN, o = 0) => ({ x, y, s, a, c, o }); // o: 1 = drawn as an outline
  const isCase = (i) => i % 25 === 13; // forty of them, and BAD is one
  const realCase = 'rrrrrrrrrrrrrrfrrrfrfrfrffffffffffffffff'; // twenty real, twenty false, almost in order

  // The free area of the picture, between the step numbers and the caption
  const area = () => { const s = phone.matches, y = s ? 56 : 70, b = H - (s ? 100 : 86); return { x: W * 0.06, y, w: W * 0.88, h: b - y, cx: W / 2, cy: (y + b) / 2 }; };
  const grid40 = (fn, dim) => {
    const A = area(), c = Math.min((A.w * 0.84) / 10, (A.h * 0.88) / 4);
    let k = 0;
    return scenes[0]().map((p, i) => { if (!isCase(i)) return { ...p, s: p.s * 0.7, a: dim, c: SUN }; const n = k++; return fn(n, A.cx + ((n % 10) - 4.5) * c, A.cy + (Math.floor(n / 10) - 1.5) * c, c * 0.68); });
  };
  const scenes = [
    () => { // every payment looks the same
      const A = area(), cols = Math.round(Math.sqrt((N * A.w) / A.h)), rows = Math.ceil(N / cols), c = Math.min(A.w / cols, A.h / rows), x0 = A.cx - (c * cols) / 2, y0 = A.cy - (c * rows) / 2;
      return Array.from({ length: N }, (_, i) => at(x0 + ((i % cols) + 0.5) * c, y0 + (Math.floor(i / cols) + 0.5) * c, i === BAD ? c * 0.8 : c * 0.4, 1, i === BAD ? RED : SUN));
    },
    () => grid40((n, x, y, s) => at(x, y, s, 1), 0.16), // forty alerts step forward
    () => grid40((n, x, y, s) => (realCase[n] === 'r' ? at(x, y, s, 1, RED) : at(x, y, s, 0.8, SUN, 1)), 0.05), // real first, false alarms last
    () => { // one case, followed from account to account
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
    () => { // the report: every line has its proof, and one line is taken out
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

  const ease = (t) => 1 - (1 - t) ** 4;
  function draw(t) {
    raf = 0;
    g.clearRect(0, 0, W, H);
    const age = t - t0, moving = age < 1500;
    for (let i = 0; i < N; i++) {
      const a = from[i], b = to[i], u = calm ? 1 : ease(Math.min(1, Math.max(0, (age - rnd(i) * 420) / 950)));
      const p = u >= 1 ? b : { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, s: a.s + (b.s - a.s) * u, a: a.a + (b.a - a.a) * u, c: u < 0.5 ? a.c : b.c, o: u < 0.5 ? a.o : b.o };
      now[i] = p;
      const col = `rgba(${p.c},${p.a})`;
      if (p.o) { g.strokeStyle = col; g.lineWidth = 2; g.setLineDash([2, 3]); g.strokeRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); g.setLineDash([]); } else if (step === 3 && isCase(i)) { g.fillStyle = col; g.beginPath(); g.arc(p.x, p.y, p.s / 2, 0, 7); g.fill(); } else { g.fillStyle = col; g.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
    }
    const show = calm ? 1 : Math.min(1, Math.max(0, (age - 900) / 500));
    if (step === 0 && show) { const p = to[BAD]; g.strokeStyle = `rgba(${RED},${show})`; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, (phone.matches ? 9 : 14) + (calm ? 0 : Math.sin(t / 420) * 3), 0, 7); g.stroke(); }
    if (step === 3 && show) {
      g.fillStyle = `rgba(255,250,240,${show})`;
      net.e.forEach(([a, b], k) => { const u = calm ? 0.5 : (t / 1500 + (a ? 0.5 : 0) + k * 0.07) % 1, A = net.n[a], B = net.n[b]; g.beginPath(); g.arc(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, 4.5, 0, 7); g.fill(); });
    }
    if (step === 4 && show) {
      let seen = 0;
      for (let i = 0; i < N && seen < 6; i++) if (isCase(i)) { const p = to[i], s = p.s * 0.26; g.lineWidth = Math.max(2.5, p.s * 0.1); g.strokeStyle = seen === 3 ? `rgba(${RED},${show})` : `rgba(11,10,9,${show})`; g.beginPath(); if (seen === 3) { g.moveTo(p.x - s, p.y - s); g.lineTo(p.x + s, p.y + s); g.moveTo(p.x + s, p.y - s); g.lineTo(p.x - s, p.y + s); } else { g.moveTo(p.x - s, p.y); g.lineTo(p.x - s * 0.25, p.y + s * 0.75); g.lineTo(p.x + s, p.y - s * 0.75); } g.stroke(); seen++; }
    }
    if (near && !calm && (moving || step === 0 || step === 3)) raf = requestAnimationFrame(draw);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

  function go(n) {
    if (n === step) return;
    step = n;
    items.forEach((l, i) => l.classList.toggle('on', i === n));
    marks.forEach((l, i) => l.classList.toggle('on', i === n));
    cap.style.opacity = 0;
    setTimeout(() => { cap.textContent = items[n].dataset.cap; cap.style.opacity = 1; }, calm ? 0 : 280);
    from = now.length ? now.map((p) => ({ ...p })) : scenes[n]();
    to = scenes[n]();
    t0 = performance.now();
    kick();
  }
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (!r.width || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (step >= 0) { from = to = scenes[step](); t0 = -1e9; kick(); }
  }
  size();
  go(0);
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) kick(); }).observe(cv);

  const pick = () => {
    if (phone.matches) { const m = list.scrollLeft + list.clientWidth / 2; return items.reduce((b, l, i) => (Math.abs(l.offsetLeft + l.offsetWidth / 2 - m) < Math.abs(items[b].offsetLeft + items[b].offsetWidth / 2 - m) ? i : b), 0); }
    const y = innerHeight * 0.52;
    return Math.max(0, items.findLastIndex((l) => l.getBoundingClientRect().top < y));
  };
  let q = false;
  const on = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; go(pick()); }); } };
  addEventListener('scroll', on, { passive: true });
  list.addEventListener('scroll', on, { passive: true });
}

for (const f of [opening, bar, menu, covers, charts, steps]) { try { f(); } catch (e) { console.error(f.name, e); } }
