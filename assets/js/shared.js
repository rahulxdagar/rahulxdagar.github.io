export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? Math.min(ms, 60) : ms));
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
/** Runs fn once per frame, but only while el is on screen and the visitor allows motion. */
export function onScreen(el, fn) {
  let live = false, last = 0;
  const loop = (now) => { if (!live) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt, now / 1000); requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => {
    const was = live; live = e.isIntersecting && !(calm.matches && !el.dataset.always);
    el.classList.toggle('off', !e.isIntersecting);
    if (live && !was) { last = performance.now(); requestAnimationFrame(loop); }
  }, { rootMargin: '60px' }).observe(el);
}
/** Turns buttons off while something plays. Call the result to turn them on again, with keyboard focus back where it was. */
export function lock(buttons) {
  const had = document.activeElement;
  buttons.forEach((b) => { b.disabled = true; });
  return () => { buttons.forEach((b) => { b.disabled = false; }); if (buttons.includes(had) && document.activeElement === document.body) had.focus({ preventScroll: true }); };
}
