// Results from course projects, each shown as something you can move. Every number is a measured one.
import { $, $$, onScreen, wait } from './shared.js';

/** Test tubes that fill up to a score. items: [label, value or null]. */
export function tubes(box, max, unit = (v) => v.toFixed(3)) {
  let made = [];
  return (items, line) => {
    if (made.length !== items.length) {
      box.innerHTML = `${items.map(() => '<div class="tube"><b></b><div class="glass"><i></i></div><span></span></div>').join('')}<div class="mark"><span></span></div>`;
      made = $$('.tube', box);
    }
    made.forEach((t, i) => {
      const [label, v, best] = items[i];
      $('span', t).textContent = label; $('b', t).textContent = v === null ? '?' : unit(v);
      t.classList.toggle('best', !!best); t.classList.toggle('none', v === null);
      requestAnimationFrame(() => $('.glass i', t).style.setProperty('--h', `${((v ?? 0) / max) * 100}%`));
    });
    const mark = $('.mark', box); mark.hidden = !line;
    if (line) {
      $('span', mark).textContent = line[0];
      const place = () => { const g = $('.glass', box); mark.style.top = `${g.offsetTop + 3 + (g.offsetHeight - 6) * (1 - line[1] / max)}px`; };
      place(); if (!box.watched) { box.watched = new ResizeObserver(place); box.watched.observe(box); }
    }
  };
}

/* ---------- Verify Before You Link: test slice, 205 requirements ---------- */
const F1 = {
  qwen: { base: 0.249, def: 0.199, sum: 0.22, proj: 0.213, ex: 0.322 },
  llama: { base: 0.26, def: 0.313, sum: 0.257, proj: 0.254, ex: 0.158 },
};
const CHECKED = { qwen: { base: 0.22, ex: 0.279 }, llama: { base: 0.238 } };
const ADD = { base: 'Nothing extra', def: 'A definition', sum: 'A code summary', proj: 'Project info', ex: 'A few examples' };
export function verify() {
  const root = $('#lab-verify'), sw = $('[role=switch]', root), out = $('.say', root), draw = tubes($('.tubes', root), 0.4);
  function show() {
    const m = $('input:checked', root).value, on = sw.getAttribute('aria-checked') === 'true', src = on ? CHECKED[m] : F1[m];
    const top = Math.max(...Object.values(src));
    draw(Object.keys(ADD).map((k) => [ADD[k], src[k] ?? null, src[k] === top]), ['GPT-4o: 0.352', 0.352]);
    out.textContent = on ? 'Asking the AI to double-check itself sounds smart. It threw out good answers too, so every score fell.'
      : m === 'qwen' ? 'Showing Qwen a few examples helped the most. It got close to GPT-4o, for free, on a laptop.'
        : 'Llama is different: examples confused it, but a clear definition helped.';
  }
  $$('input', root).forEach((i) => i.addEventListener('change', show));
  sw.addEventListener('click', () => { sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true'); show(); });
  show();
}

/* ---------- DeXOR: average bits per number after compression, our own runs ---------- */
const NAMES = ['Gorilla', 'Chimp', 'Elf', 'Elf+', 'Camel', 'DeXOR'];
const BITS = {
  all: ['All 22 datasets', 49.09, 51.18, 29.72, 27.31, null, 17.82], WS: ['Wind speed', 52.77, 51.94, 16.44, 14.27, 10.36, 10.35], CT: ['City temperature', 46.34, 45.75, 20.78, 18.35, 11.47, 11.33],
  SUSA: ['US stocks', 43.85, 49.52, 24.78, 21.86, 11.45, 9.71], BP: ['Bitcoin price', 53.1, 58.59, 43.92, 40.97, null, 25.89], EVC: ['EV charging', 59.33, 57.99, 24.2, 21.58, 13.85, 14.13], AS: ['Air sensors', 53.06, 58.33, 62.73, 63.69, null, 52.28],
};
export function press() {
  const root = $('#lab-dexor'), row = $('.presses', root), out = $('.say', root);
  row.innerHTML = NAMES.map((n) => `<div class="press${n === 'DeXOR' ? ' star' : ''}"><div class="chamber"><i class="piston"></i><i class="block"><b></b></i></div><span>${n}</span></div>`).join('');
  const els = $$('.press', row);
  let run = 0;
  async function squeeze(k) {
    const me = ++run, [name, ...bits] = BITS[k];
    els.forEach((e) => { e.style.setProperty('--bits', 64); $('b', e).textContent = '64'; e.classList.remove('win'); });
    await wait(650); if (me !== run) return;
    const best = Math.min(...bits.filter(Boolean));
    els.forEach((e, i) => { const v = bits[i]; e.classList.toggle('none', v === null); e.style.setProperty('--bits', v ?? 64); $('b', e).textContent = v === null ? 'n/a' : v.toFixed(1); e.classList.toggle('win', v === best); });
    out.textContent = k === 'all' ? 'Each number starts at 64 bits. DeXOR squeezes it to about 18, the smallest of all.'
      : `${name}: ${NAMES[bits.indexOf(best)]} wins with ${best.toFixed(1)} bits per number.`;
  }
  const sel = $('select', root);
  sel.innerHTML = Object.entries(BITS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('');
  sel.addEventListener('change', () => squeeze(sel.value));
  squeeze('all');
}

/* ---------- Fraud detection: average precision on the real mix of payments ---------- */
export function fraud() {
  const root = $('#lab-fraud');
  tubes($('.tubes', root), 1, (v) => v.toFixed(2))([['XGBoost', 0.982, true], ['Random forest', 0.912], ['CatBoost', 0.86]]);
}

/* ---------- Sign language: three ways for a computer to look at a hand ---------- */
const FINGERS = [[-74, 34, 0.62, -0.95], [-34, -46, 0.95, -0.28], [-4, -56, 1.06, -0.05], [25, -48, 0.98, 0.16], [51, -30, 0.78, 0.38]];
export function hand() {
  const root = $('#lab-sign'), svg = $('svg', root), ring = $('.ring', root), out = $('.say', root);
  const SEE = { points: [86, 'It sees 21 dots. If the hand moves or turns, every dot changes.'], angles: [95, 'It sees how far each finger bends. That stays the same wherever the hand is.'], both: [98, 'It sees the bends and the gaps between fingertips. Best of the three.'] };
  let mode = 'points', t = 0;
  function draw() {
    const wrist = [0, 92], joints = [wrist];
    let bones = '', marks = '';
    const tips = FINGERS.map(([x, y, len, lean], f) => {
      const curl = 0.16 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.1 + f * 0.75)), sway = Math.sin(t * 0.7) * 0.05;
      let px = x * 0.92, py = y + 26, a = lean + sway; const pts = [[px, py]];
      for (const seg of [44, 30, 23]) { px += Math.sin(a) * seg * len; py -= Math.cos(a) * seg * len; pts.push([px, py]); a += curl * (f === 0 ? 0.75 : f < 3 ? 0.42 : -0.42); }
      const d = `M${wrist}L${pts.map((q) => q.map((v) => v.toFixed(1))).join('L')}`;
      bones += `<path d="${d}" class="skin"/>`; marks += `<path d="${d}" class="bone"/>`; joints.push(...pts);
      if (mode !== 'points') marks += pts.slice(1, 3).map(([jx, jy]) => `<path d="M${(jx - 11).toFixed(1)} ${jy.toFixed(1)}a11 11 0 0 1 22 0" class="arcs"/>`).join('');
      return pts[3];
    });
    if (mode === 'both') marks += `<path d="M${tips.map((q) => q.map((v) => v.toFixed(1))).join('L')}M${tips[0]}L${tips[4]}" class="gaps"/>`;
    svg.innerHTML = `<path d="M-27 96h52l5 90h-62z" class="palm"/><path d="M-41 142q40 9 80 0l5 50h-90z" class="cuff"/><path d="M-56 44Q-60 6-38-6h84q20 10 14 44-8 62-34 74h-50q-26-20-32-68z" class="palm"/>${bones}${marks}${joints.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.500"/>`).join('')}`;
  }
  const show = () => { mode = $('input:checked', root).value; const [v, text] = SEE[mode]; ring.style.setProperty('--v', v); $('b', ring).textContent = `${v}%`; out.textContent = text; draw(); };
  $$('input', root).forEach((i) => i.addEventListener('change', show));
  show(); onScreen(root, (dt) => { t += dt; draw(); });
}

/** Tabs: arrow keys move between them, and only one panel shows. */
export function tabs(root) {
  const all = $$('[role=tab]', root), panels = all.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const open = (i, focus) => { all.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; }); if (focus) all[i].focus(); };
  all.forEach((t, i) => {
    t.addEventListener('click', () => open(i));
    t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); open((i + d + all.length) % all.length, true); } });
  });
  open(0);
}
