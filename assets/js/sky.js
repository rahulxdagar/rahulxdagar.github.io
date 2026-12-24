// The day and night switch, shared by every page.
import { $ } from './shared.js';
export function sky() {
  const html = document.documentElement, b = $('#lights');
  const show = () => b.setAttribute('aria-checked', html.dataset.lights === 'off');
  show();
  b.addEventListener('click', () => {
    html.dataset.lights = html.dataset.lights === 'off' ? 'on' : 'off';
    try { localStorage.setItem('lights', html.dataset.lights); } catch { /* not kept */ }
    show();
  });
}
