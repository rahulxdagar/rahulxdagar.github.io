import { $, $$, calm } from './shared.js';
import { sky } from './sky.js';
import { plant } from './plant.js';
import { network } from './money.js';

/** The small drone in the top bar sits above the section you are reading. */
function scout() {
  const nav = $('.bar nav'), links = $$('a', nav), drone = $('.scout', nav), spots = links.map((a) => $(a.hash));
  let waiting = false;
  function look() {
    waiting = false;
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const now = end ? links.length - 1 : spots.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.45);
    links.forEach((a, i) => { if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    nav.classList.toggle('flying', now >= 0);
    if (now >= 0) drone.style.translate = `${links[now].offsetLeft + links[now].offsetWidth / 2}px 0`;
  }
  const soon = () => { if (!waiting) { waiting = true; requestAnimationFrame(look); } };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); look();
}
/** Pictures only move while you can see them. */
function pictures() {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '40px' });
  $$('.art, .post').forEach((el) => io.observe(el));
  network($('#trail canvas')).shape('scatter_gather');
}
/** Bars grow the first time you see them. Point at a row for the exact numbers. */
function charts() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }), { threshold: 0.1 });
  if (!calm.matches) $$('.fig').forEach((f) => { f.classList.add('wait'); io.observe(f); });
  const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
  $$('[data-tip]').forEach((r) => {
    r.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      tip.textContent = r.dataset.tip; tip.hidden = false;
      tip.style.left = `${Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 10)}px`; tip.style.top = `${e.clientY - tip.offsetHeight - 12}px`;
    });
    r.addEventListener('pointerleave', () => { tip.hidden = true; });
  });
}
function contact() {
  const b = $('#copy');
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('rrahu095@uottawa.ca'); b.textContent = 'Copied'; } catch { b.textContent = 'Select it above'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
  });
}
// One broken part must not stop the others.
for (const start of [sky, scout, pictures, plant, charts, contact]) {
  try { start(); } catch (err) { console.error(start.name, err); }
}
