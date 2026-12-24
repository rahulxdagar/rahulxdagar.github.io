// Small working models of four projects. Graphics are SVG and CSS; nothing is loaded from elsewhere.
import { $, $$, calm, wait, lock } from './shared.js';
const say = (el, text) => { el.textContent = text; };

/* ---------- ShelterMesh: two people, one last bed ---------- */
const bed = (x, y, k) => `<g class="bed" data-bed="${k}" transform="translate(${x} ${y})"><path d="M0 0v30M0 20h62v10" stroke="#0a2238" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="5" y="4" width="17" height="12" rx="5" fill="#fff"/><rect x="24" y="6" width="38" height="14" rx="5" class="quilt"/></g>`;
const person = (id, c, hat) => `<g class="person" id="${id}"><g class="legs"><path d="M-6-20v18M6-20v18" stroke="#0a2238" stroke-width="7" stroke-linecap="round"/></g><path d="M-15-24q0-32 15-32t15 32z" fill="${c}"/><circle cx="0" cy="-66" r="13" fill="#e8b48c"/><path d="M-14-68q0-15 14-15t14 15z" fill="${hat}"/><circle cx="0" cy="-85" r="4" fill="#fff"/><path d="M8-42l14-6" stroke="${c}" stroke-width="7" stroke-linecap="round"/><rect x="20" y="-62" width="11" height="18" rx="3" fill="#0a2238"/><rect x="22" y="-60" width="7" height="13" rx="1" fill="#22d3e6"/></g>`;
const house = (x, w, n, id) => {
  const c = x + w / 2, h = w / 2 + 14, s = (h * 1.24) / 4, y = 112 + 62 * 0.62;
  return `<g id="${id}"><path d="M${x} 300V170h${w}v130z" fill="#fff"/><path d="M${c - h} 174L${c} 112l${h} 62z" fill="#f0401f"/><path d="M${c} 109L${c + h * 0.62} ${y}${`q${-s / 2} 13 ${-s} 0`.repeat(4)}z" fill="#fff"/><path d="M${x + 14} 300V190h${w - 28}v110z" fill="#ffd977"/>${[...Array(n)].map((_, i) => bed(c - 31, 264 - i * 37, `${id}${i}`)).join('')}</g>`;
};
export function shelter() {
  const root = $('#shelter'), bolt = $('[role=switch]', root), go = $('[data-go]', root), out = $('.say', root);
  $('.scene', root).innerHTML = `<svg viewBox="0 -60 720 420" aria-hidden="true">
    <circle cx="636" cy="0" r="24" fill="#fff6d8"/><path d="M0 306V236h40v-34h34v34h52v-60h46v60h70v-22h52v92zM430 306v-88h44v-26h36v114zM690 306v-70h30v70z" fill="#0a2238" opacity=".45"/><path d="M0 300h720v60H0z" fill="#eaf5fb"/><path d="M0 300q120-16 260-5t240-3 220 5v14H0z" fill="#fff"/>
    ${house(300, 112, 1, 'near')}${house(556, 124, 3, 'far')}
    <g class="padlock"><g transform="translate(356 146)"><rect x="-19" y="-4" width="38" height="31" rx="7" fill="#ffc21a" stroke="#0a2238" stroke-width="4"/><path d="M-11-4v-9q0-11 11-11t11 11v9" fill="none" stroke="#0a2238" stroke-width="5"/><circle cx="0" cy="11" r="4" fill="#0a2238"/></g></g>
    <g class="clash"><g transform="translate(356 82)"><circle r="25" fill="#f0401f"/><path d="M0-12v14M0 11v1" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g></g>
    ${person('p1', '#f0401f', '#0a2238')}${person('p2', '#00a9c0', '#ffc21a')}</svg><div class="snow"></div>`;
  const p = [$('#p1', root), $('#p2', root)], at = (i, x, y = 312) => { p[i].style.transform = `translate(${x}px,${y}px)`; };
  const locked = () => bolt.getAttribute('aria-checked') === 'true';
  const walk = async (i, x, ms) => { p[i].classList.add('walks'); p[i].style.transitionDuration = calm.matches ? '0s' : `${ms}ms`; at(i, x); await wait(ms); p[i].classList.remove('walks'); };
  function reset() { root.classList.remove('is-locked', 'is-clash'); $$('.bed', root).forEach((b) => b.classList.remove('taken')); p.forEach((x) => { x.style.transitionDuration = '0s'; }); at(0, 62); at(1, 146); }
  const take = (k) => $(`[data-bed=${k}]`, root).classList.add('taken');
  bolt.addEventListener('click', () => { bolt.setAttribute('aria-checked', !locked()); reset(); say(out, locked() ? 'The lock is on. Send them again.' : 'The lock is off. Watch what happens.'); });
  go.addEventListener('click', async () => {
    const unlock = lock([go, bolt]); reset(); await wait(60);
    if (locked()) {
      say(out, 'The first tap locks the bed.'); root.classList.add('is-locked'); await wait(700);
      say(out, 'The second person is sent to the next shelter right away.');
      await Promise.all([walk(1, 356, 1700).then(() => take('near0')), walk(0, 618, 3000).then(() => take('far0'))]);
      say(out, 'Two people, two warm beds.');
    } else {
      say(out, 'Both phones say: 1 bed free.');
      await Promise.all([walk(1, 372, 1700), walk(0, 336, 2100)]);
      take('near0'); root.classList.add('is-clash');
      say(out, 'Oh no. Two people were promised the same bed. Now turn on the lock.');
    }
    unlock();
  });
  reset();
}

/* ---------- SnapShred: photos to keep, photos to shred ---------- */
const T = 'font-family="Onest,sans-serif" font-weight="700"';
const PHOTOS = [
  { hint: 'Boarding pass for a past flight. Probably safe to shred.', art: `<rect width="184" height="248" fill="#e9edf2"/><rect x="16" y="26" width="152" height="196" rx="12" fill="#fff"/><path d="M16 38a12 12 0 0 1 12-12h128a12 12 0 0 1 12 12v68H16z" fill="#1f5fae"/><g ${T} fill="#fff"><text x="28" y="72" font-size="25">YOW</text><text x="156" y="72" font-size="25" text-anchor="end">YVR</text><text x="28" y="94" font-size="13">Gate 14</text><text x="156" y="94" font-size="13" text-anchor="end">Seat 22A</text></g><path d="M84 62h14m-5-5l6 5-6 5" stroke="#fff" stroke-width="3" fill="none"/><g fill="#1b1f22"><path d="M56 126h24v24H56zM104 126h24v24h-24zM56 174h24v24H56zM90 126h6v18h-6zM90 152h14v8H90zM112 160h16v8h-16zM88 172h10v26H88zM106 180h8v18h-8zM120 178h8v8h-8z"/></g>` },
  { hint: 'Sunset over the river. Worth keeping.', art: `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#48307a"/><stop offset=".55" stop-color="#e8674a"/><stop offset="1" stop-color="#ffc765"/></linearGradient></defs><rect width="184" height="248" fill="url(#sky)"/><circle cx="118" cy="138" r="25" fill="#ffe9a8"/><path d="M0 156q26-24 50-10t48-8 40 8 46-12v30H0z" fill="#3d2255"/><path d="M0 160h184v88H0z" fill="#5b3568"/><path d="M92 170h54M100 182h40M88 196h62M106 210h30" stroke="#ffc765" stroke-width="4" stroke-linecap="round"/><path d="M22 210h58l-9 14H32zM50 168v40M50 170l25 33H50" fill="#1e1230" stroke="#1e1230" stroke-width="2.500"/>` },
  { hint: 'One-time sign-in code. It stopped working weeks ago.', art: `<rect width="184" height="248" fill="#f4f5f7"/><rect width="184" height="50" fill="#fff"/><circle cx="92" cy="20" r="11" fill="#b3b9c2"/><g ${T}><text x="92" y="44" font-size="11" text-anchor="middle" fill="#444">Sign-in</text></g><rect x="14" y="70" width="142" height="82" rx="16" fill="#dfe3e9"/><g ${T} fill="#20242a"><text x="28" y="94" font-size="13">Your code is</text><text x="28" y="124" font-size="27">402 917</text><text x="28" y="142" font-size="11" fill="#666">Expires in 5 minutes</text></g><rect x="14" y="212" width="156" height="24" rx="12" fill="#fff" stroke="#ccd1d8"/>` },
  { hint: 'A thumb, mostly. Probably an accident.', art: `<rect width="184" height="248" fill="#6d5a4c"/><path d="M0 0h184v90q-70 30-184 4z" fill="#8c7867"/><path d="M42 248Q14 150 66 96t104 16q26 44 14 136z" fill="#e0a184"/><path d="M80 118q34-32 70 4 8 34-6 52-32 16-60-4-14-26-4-52z" fill="#f2c4ad"/><path d="M62 212q50 18 104 4M58 230q54 16 112 4" stroke="#c07f63" stroke-width="3" fill="none"/>` },
  { hint: 'Dog in the snow. Obviously worth keeping.', art: `<rect width="184" height="248" fill="#a8cfe6"/><path d="M0 150q60-26 184 0v98H0z" fill="#f5fafd"/><path d="M24 154l22-60 22 60zM134 148l18-52 18 52z" fill="#2f6658"/><path d="M52 206q-6-50 22-62h38q28 12 22 62z" fill="#b8733a"/><circle cx="93" cy="120" r="35" fill="#c98446"/><path d="M61 100q-20 6-15 42 17 2 22-24zM125 100q20 6 15 42-17 2-22-24z" fill="#7c4720"/><ellipse cx="93" cy="133" rx="17" ry="14" fill="#f3e2cd"/><circle cx="80" cy="113" r="4.500" fill="#20130a"/><circle cx="106" cy="113" r="4.500" fill="#20130a"/><ellipse cx="93" cy="126" rx="6.500" ry="4.500" fill="#20130a"/><path d="M93 131v7m-8 0q8 8 16 0" stroke="#20130a" stroke-width="2.500" fill="none"/><path d="M88 143h11v8q-5 7-11 0z" fill="#e8606a"/><path d="M62 154q31 18 62 0l-3 14q-28 12-56 0z" fill="#d8391f"/><g fill="#fff"><circle cx="26" cy="44" r="4"/><circle cx="70" cy="26" r="3"/><circle cx="120" cy="50" r="4"/><circle cx="160" cy="24" r="3"/><circle cx="150" cy="78" r="3"/></g>` },
  { hint: 'Parking receipt from October. Probably safe to shred.', art: `<rect width="184" height="248" fill="#3c4246"/><path d="M34 18h116v204l-10 8-10-8-9 8-10-8-10 8-9-8-10 8-10-8-9 8-10-8-10 8-9-8z" fill="#fbfaf4"/><g ${T} fill="#2a2d2f"><text x="92" y="52" font-size="19" text-anchor="middle">PARKING</text><text x="46" y="88" font-size="13">2 h 10 min</text><text x="46" y="110" font-size="13">Level 3</text><text x="46" y="152" font-size="17">Total</text><text x="138" y="152" font-size="17" text-anchor="end">$9.00</text></g><path d="M46 124h92" stroke="#2a2d2f" stroke-dasharray="4 4" stroke-width="2"/><path d="M50 172v28m6-28v28m4-28v28m8-28v28m5-28v28m9-28v28m4-28v28m7-28v28m6-28v28m9-28v28m5-28v28m8-28v28m6-28v28m7-28v28" stroke="#2a2d2f" stroke-width="2.500"/>` },
];
const picture = (p) => `<svg viewBox="0 0 184 248" aria-hidden="true">${p.art}</svg>`;

export function shredder() {
  const root = $('#shredder'), hopper = $('.hopper', root), bin = $('.bin', root), status = $('.say', root);
  const no = Object.assign(document.createElement('b'), { className: 'verdict no', textContent: 'Shred' });
  const yes = Object.assign(document.createElement('b'), { className: 'verdict yes', textContent: 'Keep' });
  const btn = (k) => $(`[data-do=${k}]`, root);
  let pile, busy, kept, gone;

  function reset() {
    pile = [...PHOTOS]; busy = false; kept = gone = 0;
    bin.replaceChildren(); deal();
  }
  function deal() {
    hopper.replaceChildren(no, yes);
    no.style.opacity = yes.style.opacity = 0;
    pile.slice(0, 3).reverse().forEach((p, i, all) => {
      const d = document.createElement('div'), depth = all.length - 1 - i;
      d.className = 'shot'; d.innerHTML = picture(p);
      d.style.transform = `translateY(${depth * -5}px) rotate(${depth * 3.5}deg) scale(${1 - depth * 0.04})`;
      hopper.append(d);
      if (!depth) grab(d);
    });
    btn('shred').disabled = btn('keep').disabled = !pile.length;
    if (pile.length) say(status, pile[0].hint);
    else say(status, `Done: ${kept} kept, ${gone} shredded. In the app nothing is really deleted until you confirm.`, 'good');
  }
  function lean(x) {
    no.style.opacity = Math.min(1, Math.max(0, -x / 70));
    yes.style.opacity = Math.min(1, Math.max(0, x / 70));
  }
  function grab(d) {
    let from = null, x = 0;
    d.addEventListener('pointerdown', (e) => { if (!busy) { from = e.clientX; d.setPointerCapture(e.pointerId); d.classList.add('drag'); } });
    d.addEventListener('pointermove', (e) => {
      if (from === null) return;
      x = e.clientX - from; d.style.transform = `translate(${x}px,${Math.abs(x) * 0.08}px) rotate(${x * 0.07}deg)`; lean(x);
    });
    const drop = (e) => {
      if (from === null) return;
      from = null; d.classList.remove('drag');
      if (e.type === 'pointerup' && Math.abs(x) > 70) return act(x < 0 ? 'shred' : 'keep');
      x = 0; lean(0); d.style.transform = '';
    };
    d.addEventListener('pointerup', drop); d.addEventListener('pointercancel', drop);
  }
  async function act(what) {
    if (busy || !pile.length) return;
    busy = true;
    const card = $('.shot:last-child', hopper), p = pile.shift(), from = getComputedStyle(card).transform, quick = calm.matches;
    lean(what === 'shred' ? -99 : 99);
    if (what === 'keep') {
      kept++;
      await card.animate([{ transform: from }, { transform: 'translate(560px,-30px) rotate(24deg)' }], { duration: quick ? 1 : 380, easing: 'ease-in', fill: 'forwards' }).finished;
    } else {
      gone++;
      const N = 13, w = 184 / N, left = bin.clientWidth / 2 - 92;
      for (let i = 0; i < N; i++) {
        const s = document.createElement('div'); s.className = 'strip';
        s.innerHTML = `<div style="left:${-i * w}px;top:${-148 + Math.random() * 40}px">${picture(p)}</div>`;
        s.style.cssText = `left:${left + i * w}px;width:${w - 1.5}px`;
        bin.append(s);
        const rest = `translate(${(i - 6) * 7 + (Math.random() * 50 - 25)}px,${30 + Math.random() * 42}px) rotate(${Math.random() * 90 - 45}deg)`;
        s.animate([{ transform: 'translateY(-110px)' }, { transform: 'translateY(-10px)', offset: 0.7 }, { transform: rest }], { duration: quick ? 1 : 900 + Math.random() * 350, delay: quick ? 0 : 120, easing: 'ease-in', fill: 'both' });
      }
      while (bin.children.length > 52) bin.firstChild.remove();
      await card.animate([{ transform: from }, { transform: 'translate(0,0) rotate(0)', offset: 0.2 }, { transform: 'translate(0,290px)' }], { duration: quick ? 1 : 950, easing: 'linear', fill: 'forwards' }).finished;
    }
    busy = false; deal();
  }
  btn('shred').addEventListener('click', () => act('shred'));
  btn('keep').addEventListener('click', () => act('keep'));
  btn('reset').addEventListener('click', () => { if (!busy) { reset(); } });
  hopper.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: 'shred', ArrowRight: 'keep' }[e.key];
    if (k) { e.preventDefault(); act(k); }
  });
  reset();
}

/* ---------- Smart Fridge: thresholds are the ones in the 2021 Arduino code ---------- */
export function fridge() {
  const root = $('#fridge'), status = $('.say', root), shelves = $('.shelves', root);
  const EGG = [16, 12, 8, 3]; // cm from the sensor to the nearest egg, by eggs left; 16 is the far wall
  const MILK = [15, 11, 7, 4], GAS = [160, 340, 560, 780];
  let eggs, milk, days, told;
  const sensor = (x, y) => `<g transform="translate(${x} ${y})"><rect width="30" height="46" rx="4" fill="#1f5fae"/><circle cx="19" cy="13" r="8.500" fill="#d9ddd6" stroke="#23282a" stroke-width="2.500"/><circle cx="19" cy="33" r="8.500" fill="#d9ddd6" stroke="#23282a" stroke-width="2.500"/></g>`;
  const beam = (x, y, len) => [...Array(Math.max(1, Math.floor(len / 13)))].map((_, i) => `<path d="M${x + 5 + i * 13} ${y - 11}q8 11 0 22" fill="none" stroke="#d8391f" stroke-width="2.500" stroke-linecap="round"/>`).join('');
  shelves.innerHTML = `
    <button type="button" class="food eggs"><svg viewBox="0 0 260 104" aria-hidden="true"></svg><span>Take an egg</span></button>
    <button type="button" class="food milk"><svg viewBox="0 0 120 250" aria-hidden="true"></svg><span>Pour a glass</span></button>
    <button type="button" class="food leaf"><svg viewBox="0 0 260 104" aria-hidden="true"></svg><span>Wait three days</span></button>`;
  const [eggB, milkB, leafB] = $$('.food', shelves), art = (b, s) => { $('svg', b).innerHTML = s; };
  const read = (k, value, text, bad) => {
    $(`[data-r=${k}]`, root).textContent = value;
    const s = $(`[data-s=${k}]`, root); s.textContent = text; s.classList.toggle('bad', bad);
  };

  function draw() {
    const cm = EGG[eggs], count = cm > 10 ? 1 : cm >= 7 ? 2 : 3;
    const egg = (d) => `<path d="M${39 + d * 13 + 20} 24c13 0 20 20 20 34a20 20 0 0 1-40 0c0-14 7-34 20-34z" fill="#efc9a2" stroke="#a8754a" stroke-width="2"/>`;
    art(eggB, `<path d="M0 88h260v8H0z" fill="#8fb3bd"/><path d="M36 74h218l-6 14H42z" fill="#aeb6b1"/>${beam(38, 56, cm * 13)}${[3, 8, 12].slice(3 - eggs).map(egg).join('')}${sensor(6, 33)}`);
    read('egg', `${cm} cm`, count === 1 ? '1 egg' : `${count} eggs`, count === 1);

    const mm = MILK[milk], top = 52 + mm * 11;
    art(milkB, `<path d="M42 44h36v22q24 14 24 42v124q0 10-10 10H28q-10 0-10-10V108q0-28 24-42z" fill="#ffffff66" stroke="#6f9099" stroke-width="3"/>
      <clipPath id="milk-in"><path d="M44 46h32v22q24 14 24 41v122q0 9-9 9H29q-9 0-9-9V109q0-27 24-41z"/></clipPath>
      <rect clip-path="url(#milk-in)" x="16" y="${top}" width="88" height="200" fill="#fff"/><path clip-path="url(#milk-in)" d="M16 ${top}h88" stroke="#b9ccd0" stroke-width="3"/>
      <path d="M60 50V${top - 4}" stroke="#d8391f" stroke-width="3" stroke-dasharray="5 6"/><rect x="34" y="18" width="52" height="28" rx="5" fill="#1f5fae"/><circle cx="50" cy="42" r="5" fill="#111"/><circle cx="70" cy="42" r="5" fill="#ff5638"/>`);
    read('milk', `${mm} cm`, mm > 10 ? 'low' : 'fine', mm > 10);

    const gas = GAS[days], [c1, c2] = [['#3f9a4b', '#2c7538'], ['#7d9a3c', '#5b7430'], ['#8c7a33', '#665722'], ['#6f5a2c', '#4a3a1d']][days];
    const leaf = (x, r, c) => `<g transform="translate(${x} 88) rotate(${r})"><path d="M0 0q-22-26-13-50Q-6-66 0-70q6 4 13 20Q22-26 0 0z" fill="${c}"/><path d="M0 0v-58" stroke="#ffffff66" stroke-width="2"/></g>`;
    const droop = days * 9;
    art(leafB, `${[[70, -34], [96, -16], [122, 4], [150, 20], [176, 38]].map(([x, r], i) => leaf(x, r + Math.sign(r) * droop, i % 2 ? c1 : c2)).join('')}
      ${days > 1 ? [88, 124, 160].slice(0, days).map((x) => `<path d="M${x} 24q-9-7 0-13t0-13" stroke="#7b6a22" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('') : ''}
      <rect x="212" y="26" width="40" height="40" rx="4" fill="#1f5fae"/><circle cx="232" cy="46" r="14" fill="#d9ddd6" stroke="#23282a" stroke-width="2.500"/><circle cx="232" cy="46" r="8" fill="none" stroke="#8b9089" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M0 74h260v30H0z" fill="#b9d4db" fill-opacity=".85"/><path d="M104 86h52" stroke="#5f828c" stroke-width="6" stroke-linecap="round"/>`);
    read('gas', gas, gas > 500 ? 'rotting' : 'fresh', gas > 500);

    eggB.disabled = !eggs; milkB.disabled = !milk; leafB.disabled = days === 3;
  }
  function alarm(k, text) {
    told.add(k);
    say(status, `Phone buzzes: "${text}"`, 'bad');
    if (told.size === 3) { status.textContent += ' That is all three alerts.'; }
  }
  function use(b, change) {
    b.addEventListener('click', () => {
      change(); draw();
      if (b === eggB) {
        if (eggs === 1) alarm('egg', 'Only 1 Egg left! Buy Eggs');
        else if (!eggs) say(status, 'No eggs, but the sensor still says 1. My 2021 code never learned what zero looks like.');
        else say(status, 'The next egg is further from the sensor, so there must be two.');
      } else if (b === milkB) {
        if (MILK[milk] > 10 && !told.has('milk')) alarm('milk', 'Milk Quantity Low, Buy Milk!');
        else say(status, milk ? 'The cap looks down at the milk and measures the gap.' : 'That was the last glass.');
      } else if (GAS[days] > 500 && !told.has('gas')) alarm('gas', 'Fumes Detected : Possible Rotten Food!');
      else say(status, days > 1 ? 'Please throw that away.' : 'The spinach is wilting, but the gas level is still fine.');
      if (b.disabled && document.activeElement !== b) ($('.food:not(:disabled)', shelves) || $('[data-stock]', root)).focus({ preventScroll: true });
    });
  }
  use(eggB, () => { eggs--; }); use(milkB, () => { milk--; }); use(leafB, () => { days++; });
  function stock() {
    eggs = milk = 3; days = 0; told = new Set(); draw();
    say(status, 'Everything is stocked and quiet.', 'good');
  }
  $('[data-stock]', root).addEventListener('click', () => stock());
  stock();
}
