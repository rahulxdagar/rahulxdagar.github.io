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
  if (!el) return;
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
  if (!el) return;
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
  $$('.fig, .res').forEach((n) => io.observe(n));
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
  $$('.map').forEach((m) => new IntersectionObserver(([e]) => m.classList.toggle('go', e.isIntersecting)).observe(m)); // the map only moves while you see it
  if (shapes) new IntersectionObserver(([e]) => shapes.classList.toggle('go', e.isIntersecting && phone.matches)).observe(shapes);
}

/* 6. Rows that can be swiped are also keyboard stops, but only where they really scroll */
function rows() {
  const els = $$('main [tabindex]');
  const run = () => els.forEach((el) => { if (el.scrollWidth > el.clientWidth + 2) el.tabIndex = 0; else el.removeAttribute('tabindex'); });
  run();
  addEventListener('resize', run);
}

for (const f of [opening, bar, menu, covers, charts, rows]) { try { f(); } catch (e) { console.error(f.name, e); } }
