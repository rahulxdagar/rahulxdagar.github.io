import { $, $$, lock } from './shared.js';
import { plant } from './plant.js';
import { trip, rocket } from './story.js';
import { race, balls } from './results.js';
import { network, SHAPES } from './money.js';
import { shelter, shredder, fridge } from './projects.js';
import { tabs, verify, press, fraud, hand } from './lab.js';
import { pit } from './pit.js';
import { sky } from './sky.js';

function money() {
  const root = $('#trail'), net = network($('canvas', root)), b = $('button', root), out = $('.say', root);
  const TEXT = { scatter_gather: 'Found it. One account split the money four ways, and it all came back together.', cycle: 'Found it. The money went in a circle, back to where it started.', stack: 'Found it. The money passed through layers to hide where it came from.', fan_out: 'Found it. One account sent money out in many small pieces.' };
  const keys = Object.keys(TEXT); let i = 0, used = false;
  net.city(keys[0]);
  b.addEventListener('click', async () => {
    if (used) { i = (i + 1) % keys.length; net.city(keys[i]); }
    used = true; const unlock = lock([b]); out.textContent = 'Looking for a pattern...';
    await net.scan(); out.textContent = TEXT[keys[i]]; unlock(); b.textContent = 'Scan another city';
  });
}
function cabinet() {
  const tiles = $$('details.tile');
  $$('[name=cab]').forEach((i) => i.addEventListener('change', () => tiles.forEach((t) => { t.hidden = i.value !== 'all' && t.dataset.type !== i.value; })));
}
function contact() {
  const b = $('#copy');
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('rrahu095@uottawa.ca'); b.textContent = 'Copied'; } catch { b.textContent = 'Select it above'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
  });
}
// One broken toy must not stop the others.
for (const start of [sky, plant, trip, rocket, race, balls, money, shelter, shredder, fridge, () => tabs($('#lab')), verify, press, fraud, hand, cabinet, pit, contact]) {
  try { start(); } catch (err) { console.error(start.name, err); }
}
