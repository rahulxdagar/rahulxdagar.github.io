import { $, $$, calm, store, say, punch } from './shared.js';
import { play, setSound } from './sound.js';
import { startRecorder } from './recorder.js';
import { moneyTrail, dispatch, f1Dial, shredder, arc } from './machines.js';

const html = document.documentElement;

/* ---------- gauges ---------- */
const S = -Math.PI * 0.8, E = -Math.PI * 0.2;
const gauges = $$('.gauges figure').map((f) => {
  const { max, from, to, unit } = f.dataset, a = (v) => S + (v / max) * (E - S);
  const steps = { 5: 5, 1.5: 3, 10: 5, 100: 4 }[max];
  let marks = '';
  for (let k = 0; k <= steps * 5; k++) {
    const t = a((max * k) / (steps * 5)), big = k % 5 === 0, r = big ? 92 : 98;
    marks += `<path d="M${120 + 106 * Math.cos(t)} ${134 + 106 * Math.sin(t)}L${120 + r * Math.cos(t)} ${134 + r * Math.sin(t)}" stroke="#1d2320" stroke-width="${big ? 2.4 : 1.2}"/>`;
    if (big) marks += `<text x="${120 + 79 * Math.cos(t)}" y="${139 + 79 * Math.sin(t)}" font-size="14" font-weight="600">${+((max * k) / (steps * 5)).toFixed(1)}</text>`;
  }
  const lo = Math.min(from, to), hi = Math.max(from, to);
  f.insertAdjacentHTML('afterbegin', `<svg class="meter" viewBox="0 0 240 150" aria-hidden="true"><rect class="face" width="240" height="150" rx="7"/>
    <path d="${arc(120, 134, 112, a(lo), a(hi))}" fill="none" stroke="#d8391f" stroke-opacity=".32" stroke-width="7"/>${marks}
    <text x="13" y="140" font-size="13" style="text-anchor:start">${unit}</text>
    <g class="needle"><path d="M117.5 134L119.3 30h1.4L122.5 134z" fill="#d8391f"/></g><circle cx="120" cy="134" r="10" fill="#17191a"/></svg>`);
  const needle = $('.needle', f);
  needle.style.transformOrigin = '120px 134px';
  return { f, set: (v) => { needle.style.transform = `rotate(${a(v) + Math.PI / 2}rad)`; }, from: +from, to: +to };
});
const swing = (key) => gauges.forEach((g) => g.set(key === 'zero' ? 0 : g[key]));
swing('from');
new IntersectionObserver((es, io) => {
  if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(() => swing('to'), 500); }
}, { threshold: 0.35 }).observe($('.gauges'));

const before = $('#before');
const hold = (on) => {
  if ((before.getAttribute('aria-pressed') === 'true') === on) return;
  before.setAttribute('aria-pressed', on); before.classList.toggle('down', on);
  before.textContent = on ? 'This was before' : 'Hold for before';
  swing(on ? 'from' : 'to'); play('clunk');
};
before.addEventListener('pointerdown', (e) => { before.setPointerCapture(e.pointerId); hold(true); });
for (const t of ['pointerup', 'pointercancel', 'blur']) before.addEventListener(t, () => hold(false));
before.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); hold(true); } });
before.addEventListener('keyup', () => hold(false));
before.addEventListener('contextmenu', (e) => e.preventDefault());

/* ---------- skills board ---------- */
const out = $('#skill-out');
const tiles = $$('.annunciator li').map((li) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'tile'; b.textContent = li.textContent; b.dataset.m = li.dataset.m;
  b.setAttribute('aria-pressed', false);
  li.replaceChildren(b);
  b.addEventListener('click', () => {
    tiles.forEach((t) => t.setAttribute('aria-pressed', t === b));
    say(out, `${b.textContent}: ${li.dataset.u}.`); play('click');
  });
  return b;
});
// Blank windows fill each row, the way real alarm boards leave spares.
const lists = $$('.annunciator ul');
function spares() {
  for (const ul of lists) {
    $$('.spare', ul).forEach((s) => s.remove());
    const cols = getComputedStyle(ul).gridTemplateColumns.split(' ').length, n = ul.children.length;
    for (let i = 0; i < (cols - (n % cols)) % cols; i++) {
      const li = document.createElement('li'); li.className = 'spare'; li.setAttribute('aria-hidden', true); ul.append(li);
    }
  }
}
let boardWidth = 0;
new ResizeObserver(([e]) => { if (e.contentRect.width !== boardWidth) { boardWidth = e.contentRect.width; spares(); } }).observe(lists[0]);

let testing = false;
async function lampTest() {
  if (testing) return;
  testing = true;
  const step = calm.matches ? 0 : 16;
  tiles.forEach((t, i) => { setTimeout(() => t.classList.add('flash'), i * step); setTimeout(() => t.classList.remove('flash'), i * step + 700); });
  say(out, `Lamp test: ${tiles.length} of ${tiles.length} working.`, 'good');
  play('good');
  await new Promise((r) => setTimeout(r, tiles.length * step + 750));
  testing = false;
}
$('#lamp-test').addEventListener('click', lampTest);

/* ---------- Software / Both / Data ---------- */
function light(mode) {
  const both = mode === 'sd';
  const fits = (m) => both || m.includes(mode);
  gauges.forEach((g) => g.f.classList.toggle('unlit', !fits(g.f.dataset.m)));
  for (const el of [...tiles, ...$$('.sheet li[data-m]')]) {
    el.classList.toggle('hot', !both && fits(el.dataset.m));
    el.classList.toggle('cold', !both && !fits(el.dataset.m));
  }
}
$$('.mode input').forEach((i) => {
  if (i.value === store.get('mode', 'sd')) i.checked = true;
  i.addEventListener('change', () => {
    light(i.value); store.set('mode', i.value); play('clunk');
    toast({ s: 'Software lit: results, experience and skills', d: 'Data and AI lit: results, experience and skills', sd: 'Everything lit' }[i.value]);
  });
});
light($('.mode input:checked').value);

/* ---------- lights and sound ---------- */
const lights = $('#lights'), sound = $('#sound');
const showLights = () => lights.setAttribute('aria-checked', html.dataset.lights === 'on');
showLights();
lights.addEventListener('click', () => {
  html.dataset.lights = html.dataset.lights === 'on' ? 'off' : 'on';
  try { localStorage.setItem('lights', html.dataset.lights); } catch { /* not kept */ }
  showLights(); play('clunk');
});
sound.addEventListener('click', () => {
  const on = sound.getAttribute('aria-checked') !== 'true';
  sound.setAttribute('aria-checked', on); setSound(on); play('good');
});

/* ---------- permit ---------- */
const TASKS = { fault: 'caught a broken sensor', case: 'closed a case', bed: 'stopped a double booking', f1: 'found the best prompt', shred: 'shredded a photo', trip: 'tripped the plant' };
const done = new Set(store.get('permit', []).filter((t) => t in TASKS));
const toastEl = $('#toast');
let toastTimer;
function toast(text) {
  toastEl.textContent = text; toastEl.classList.add('up');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('up'), 3200);
}
function showPermit() {
  $('#permit-count').textContent = `${done.size}/6`;
  $$('.ticket [data-task]').forEach((li) => {
    const ok = done.has(li.dataset.task);
    li.classList.toggle('done', ok);
    ok ? li.firstElementChild.setAttribute('aria-description', 'done') : li.firstElementChild.removeAttribute('aria-description');
  });
  $('.ticket').classList.toggle('full', done.size === 6);
  if (done.size === 6) $('#permit-note').textContent = 'You can run the whole room. Now call the person who built it.';
}
document.addEventListener('punch', ({ detail }) => {
  if (done.has(detail)) return;
  done.add(detail); store.set('permit', [...done]); showPermit();
  toast(done.size === 6 ? 'Permit complete. It is waiting at the bottom of the page.' : `Permit punched: ${TASKS[detail]} (${done.size} of 6)`);
});
showPermit();

/* ---------- the button nobody should press ---------- */
const scram = $('#scram'), lid = $('.scram-lid'), trip = $('.scram-btn');
lid.addEventListener('click', () => {
  scram.classList.add('open'); lid.setAttribute('aria-expanded', true); lid.tabIndex = -1;
  trip.tabIndex = 0; trip.removeAttribute('aria-hidden'); trip.focus({ preventScroll: true });
  lid.setAttribute('aria-hidden', true); play('click');
});
trip.addEventListener('click', async () => {
  if ('tripped' in html.dataset) return;
  const was = html.dataset.lights;
  html.dataset.tripped = ''; html.dataset.lights = 'off';
  document.dispatchEvent(new CustomEvent('trip', { detail: true }));
  swing('zero'); play('trip');
  tiles.forEach((t) => t.classList.add('cold'));
  for (const n of [3, 2, 1]) { toast(`You tripped the plant. Restarting in ${n}`); await new Promise((r) => setTimeout(r, 1000)); }
  delete html.dataset.tripped; html.dataset.lights = was;
  document.dispatchEvent(new CustomEvent('trip', { detail: false }));
  swing('to'); light($('.mode input:checked').value);
  scram.classList.remove('open'); lid.removeAttribute('aria-hidden'); lid.setAttribute('aria-expanded', false); lid.tabIndex = 0;
  trip.tabIndex = -1; trip.setAttribute('aria-hidden', true);
  lid.focus({ preventScroll: true });
  await lampTest();
  punch('trip');
});

/* ---------- contact ---------- */
$('.phone').innerHTML = `<svg viewBox="0 0 320 300" aria-hidden="true">
  <ellipse cx="160" cy="276" rx="140" ry="14" fill="#0004"/>
  <path d="M50 274q-14 0-12-16l16-86q8-42 52-46h108q44 4 52 46l16 86q2 16-12 16z" fill="#1c1f20"/>
  <path d="M106 126h108q44 4 52 46l3 16q-109-34-218 0l3-16q8-42 52-46z" fill="#3a4042"/>
  <path d="M104 128v-26q0-8 8-8h10q8 0 8 8v14h60v-14q0-8 8-8h10q8 0 8 8v26z" fill="#2a2e30"/>
  <circle cx="160" cy="202" r="53" fill="#f6f1e1"/><circle cx="160" cy="202" r="50" fill="none" stroke="#1c1f20" stroke-width="2"/>
  ${[...Array(10)].map((_, i) => { const t = -1.050 - i * 0.52; return `<circle cx="${160 + 36 * Math.cos(t)}" cy="${202 + 36 * Math.sin(t)}" r="8" fill="#1c1f20"/>`; }).join('')}
  <circle cx="160" cy="202" r="19" fill="#d8391f"/>
  <g class="handset"><path d="M30 92q-10-54 40-64 90-20 180 0 50 10 40 64-2 12-16 12h-32q-13 0-15-12l-3-19q-64-13-128 0l-3 19q-2 12-15 12H46q-14 0-16-12z" fill="#1c1f20"/><path d="M44 50q10-14 32-18 84-18 168 0 22 4 32 18-20-10-40-12-76-14-152 0-20 2-40 12z" fill="#4b5254"/></g></svg>`;
$('#copy').addEventListener('click', async (e) => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('rrahu095@uottawa.ca'); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select it above'; }
  play('good'); setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
});

/* ---------- start the machines; one failing must not stop the rest ---------- */
for (const start of [startRecorder, moneyTrail, dispatch, f1Dial, shredder]) {
  try { start(); } catch (err) { console.error(start.name, err); }
}
console.log('Found the maintenance hatch. The detector lives in assets/js/detector.js. Say hello: rrahu095@uottawa.ca');
