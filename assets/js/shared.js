export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? Math.min(ms, 60) : ms));
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: nothing is kept */ } },
};
export function say(el, text, mood = '') { el.textContent = text; el.className = `tape ${mood}`.trim(); }
export const punch = (task) => document.dispatchEvent(new CustomEvent('punch', { detail: task }));
