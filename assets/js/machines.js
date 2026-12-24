import { $, $$, calm, wait, pick, shuffle, say, punch } from './shared.js';
import { play } from './sound.js';

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const dollars = (n) => '$' + Math.round(n).toLocaleString('en-CA');

/* ---------- MoneyTrail: a switchboard of accounts ---------- */
export function moneyTrail() {
  const root = $('#trail'), wires = $('.board svg', root), jacks = $('.jacks', root), ledger = $('.ledger', root);
  const status = $('.tape', root), calls = $$('[data-call]', root);
  const spot = (i) => ({ x: 65 + (i % 4) * 130, y: 55 + Math.floor(i / 4) * 110 });
  let game, right = 0, played = 0;

  function deal(kind = pick(['launder', 'clean'])) {
    const holes = shuffle([...Array(16).keys()]);
    const names = shuffle([...'ABCDEFGHJKLMNPRT']).map((l) => l + (10 + Math.floor(Math.random() * 89)));
    const next = () => holes.pop();
    const source = next(), pays = [];
    const pay = (from, to, amount, hour, proof = false) => pays.push({ from, to, amount, hour, proof });
    let sent = 0, back = 0, end = null;
    if (kind === 'launder') {
      // Split, move, gather: the same shape as the "scatter-gather" schemes in the IBM data.
      const mules = [next(), next(), next(), ...(Math.random() < 0.5 ? [next()] : [])];
      end = next();
      mules.forEach((m, i) => {
        const a = 1900 + Math.random() * 2600, b = a * (0.96 + Math.random() * 0.025);
        sent += a; back += b;
        pay(source, m, a, 8 + i, true);
        pay(m, end, b, 13 + i * 2 + Math.floor(Math.random() * 2), true);
      });
      pay(mules[0], next(), 20 + Math.random() * 60, 12);
      pay(mules[1], next(), 40 + Math.random() * 90, 15);
    } else {
      // Payday: equal amounts out, then everybody spends it somewhere different.
      const staff = [next(), next(), next(), next()], wage = 2100 + Math.random() * 1500;
      const rent = next();
      staff.forEach((m, i) => {
        pay(source, m, wage, 8);
        pay(m, i < 2 ? rent : next(), i < 2 ? 700 + Math.random() * 500 : 60 + Math.random() * 380, 11 + i * 2);
      });
      pay(staff[2], next(), 30 + Math.random() * 80, 19);
    }
    game = { kind, source, pays, names, sent, back, end, seen: new Set(), known: new Set([source]), rows: [], over: false };
    wires.replaceChildren(); ledger.replaceChildren(); jacks.replaceChildren();
    for (let i = 0; i < 16; i++) {
      const b = document.createElement('button'), p = spot(i);
      b.className = 'jack'; b.type = 'button'; b.dataset.i = i;
      b.style.left = `${(p.x / 520) * 100}%`; b.style.top = `${(p.y / 470) * 100}%`;
      b.append(document.createElement('i'), names[i]);
      b.addEventListener('click', () => trace(i));
      jacks.append(b);
    }
    calls.forEach((b) => { b.disabled = false; });
    paint();
    say(status, `${names[source]} sent several payments this morning. Start there.`);
  }

  function paint() {
    $$('.jack', jacks).forEach((b, i) => {
      const known = game.known.has(i), seen = game.seen.has(i);
      b.disabled = !known || seen || game.over;
      const plug = game.rows.find((p) => p.to === i || p.from === i);
      if (plug) b.style.setProperty('--plug', plug.plug);
      b.className = `jack ${plug ? 'in' : ''} ${i === game.source && !seen ? 'flag' : ''} ${known && !seen && i !== game.source ? 'lit' : ''} ${seen ? 'done' : ''}`;
      b.setAttribute('aria-label', `Account ${game.names[i]}${i === game.source ? ', flagged' : ''}${seen ? ', checked' : known ? ', press to trace its payments' : ', not connected yet'}`);
    });
  }

  function cable(p, colour, delay = 0) {
    const a = spot(p.from), b = spot(p.to), sag = 26 + Math.hypot(b.x - a.x, b.y - a.y) * 0.2;
    const bow = Math.abs(b.x - a.x) < 40 ? (a.x > 260 ? -58 : 58) : 0; // straight-down cables swing aside so labels stay readable
    const d = `M${a.x} ${a.y}Q${(a.x + b.x) / 2 + bow} ${(a.y + b.y) / 2 + (bow ? 0 : sag)} ${b.x} ${b.y}`;
    for (const cls of ['cable under', 'cable']) {
      const path = svg('path', { d, class: cls, pathLength: 1 });
      if (cls === 'cable') { path.style.stroke = colour; p.path = path; }
      path.style.animationDelay = `${delay}ms`;
      wires.append(path);
    }
    p.plug = colour;
  }

  function trace(i, quiet = false) {
    if (game.seen.has(i)) return;
    game.seen.add(i);
    const out = game.pays.filter((p) => p.from === i);
    out.forEach((p, k) => {
      cable(p, i === game.source ? '#4f8fe8' : '#f2b632', k * 90);
      game.known.add(p.to);
      const li = document.createElement('li'), route = document.createElement('span'), sum = document.createElement('span');
      li.dataset.k = 1;
      p.no = game.rows.push(p);
      route.textContent = `${p.no}. ${game.names[p.from]} → ${game.names[p.to]}  ${String(p.hour).padStart(2, '0')}:00`;
      sum.textContent = dollars(p.amount);
      li.append(route, sum); p.li = li;
      ledger.append(li);
    });
    ledger.scrollTop = ledger.scrollHeight;
    paint();
    if (quiet) return;
    play('clunk');
    const left = [...game.known].filter((k) => !game.seen.has(k)).length;
    if (!out.length) say(status, `${game.names[i]} sent nothing on. The money stopped here.`);
    else say(status, i === game.source ? 'Blue cables left the flagged account. Now follow each one.' : `Yellow shows where it went next.${left ? '' : ' Every account is checked. What do you think?'}`);
    const next = $('.jack:not(:disabled)', jacks);
    if (document.activeElement === document.body && next) next.focus({ preventScroll: true });
  }

  function call(answer) {
    if (game.over) return;
    const guess = game.seen.size < 3;
    [...Array(3)].forEach(() => [...game.known].forEach((i) => trace(i, true)));
    game.over = true; played++;
    calls.forEach((b) => { b.disabled = true; });
    paint();
    const good = answer === game.kind;
    if (good) right++;
    let why;
    if (game.kind === 'launder') {
      const proof = game.pays.filter((p) => p.proof);
      proof.forEach((p) => { p.li.classList.add('ev'); p.path.style.stroke = '#ff4a2c'; });
      why = `${dollars(game.sent)} left in pieces and ${dollars(game.back)} came back together at ${game.names[game.end]}. The red payments are the evidence.`;
    } else why = 'Equal amounts went out like a payday, and each person spent theirs on ordinary things. It never came back together.';
    say(status, `${good ? (guess ? 'Right, though you barely looked.' : 'Right.') : 'Not this time.'} ${why} (${right} of ${played})`, good ? 'good' : 'bad');
    play(good ? 'good' : 'bad');
    if (good) punch('case');
  }

  calls.forEach((b) => b.addEventListener('click', () => call(b.dataset.call)));
  $('[data-new]', root).addEventListener('click', () => { play('click'); deal(); });
  deal('launder');
  trace(game.source, true);
  say(status, `${game.names[game.source]} was flagged. Its payments are the blue cables. Follow each one.`);
}

/* ---------- ShelterMesh: a race for one bed, with and without a row lock ---------- */
export function dispatch() {
  const root = $('#dispatch'), lock = $('[data-lock]', root), go = $('[data-go]', root), status = $('.tape', root);
  const lanes = $$('[data-lane]', root), near = $('[data-shelter=near]', root), next = $('[data-shelter=next]', root);
  const locked = () => lock.getAttribute('aria-checked') === 'true';
  const beds = (el, n, text) => { $$('.lamp', el).forEach((l, i) => l.classList.toggle('on', i < n)); $('em', el).textContent = text; };
  function reset() {
    lanes.forEach((l) => { const li = document.createElement('li'); li.textContent = 'Standing by.'; l.replaceChildren(li); });
    near.classList.remove('bad');
    beds(near, 1, '1 bed free'); beds(next, 3, '3 beds free');
  }
  lock.addEventListener('click', () => {
    lock.setAttribute('aria-checked', !locked()); play('click'); reset();
    say(status, locked() ? 'Row lock is on. Run the same race again.' : 'Row lock is off. Press the button and watch what goes wrong.');
  });
  go.addEventListener('click', async () => {
    go.disabled = lock.disabled = true;
    reset(); play('clunk'); say(status, 'Both requests are in.');
    const a = Math.random() < 0.5 ? 0 : 1, b = 1 - a;
    const print = async (lane, text, cls = '') => {
      await wait(560);
      const li = document.createElement('li'); li.textContent = text; li.className = cls; lanes[lane].append(li); play('click');
    };
    if (locked()) {
      await print(a, 'Locks the row. Reads 1 bed free.');
      await print(b, 'Waits: the row is locked.');
      await print(a, 'Takes the bed. Held for 20 min.', 'hit'); beds(near, 0, 'full');
      await print(b, 'Gets the lock. Reads 0 beds free.');
      await print(b, 'Out of stock. Looks for the next nearest.');
      await print(b, 'Holds a bed there.', 'hit'); beds(next, 2, '2 beds free');
      say(status, 'Two people, two beds. The database made the second worker wait, so it read the true number.', 'good');
      play('good'); punch('bed');
    } else {
      await print(a, 'Reads 1 bed free.');
      await print(b, 'Reads 1 bed free.');
      await print(a, 'Takes the bed. Held.', 'hit'); beds(near, 0, 'full');
      await print(b, 'Takes the bed. Held.', 'miss');
      near.classList.add('bad'); $('em', near).textContent = '2 people, 1 bed';
      say(status, 'Double booked. Both read "1 bed free" before either one wrote. Turn on the row lock and try again.', 'bad');
      play('bad');
    }
    go.disabled = lock.disabled = false;
  });
  reset();
}

/* ---------- a round dial, used by the F1 machine and the gauges ---------- */
export function arc(cx, cy, r, from, to) {
  const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(from)}A${r} ${r} 0 0 1 ${p(to)}`;
}

/* ---------- Verify Before You Link: every reading was measured (test slice, 205 requirements) ---------- */
export function f1Dial() {
  const root = $('#f1'), status = $('.tape', root), verify = $('[data-verify]', root);
  const F1 = {
    qwen: { base: 0.249, def: 0.199, sum: 0.22, proj: 0.213, ex: 0.322 },
    llama: { base: 0.26, def: 0.313, sum: 0.257, proj: 0.254, ex: 0.158, defsum: 0.312 },
  };
  const CHECKED = { qwen: { base: 0.22, ex: 0.279 }, llama: { base: 0.238, defsum: 0.28 } };
  const GPT = 0.352, MAX = 0.4, S = -Math.PI * 0.86, E = -Math.PI * 0.14;
  const at = (v) => S + (v / MAX) * (E - S);
  let ticks = '';
  for (let k = 0; k <= 40; k++) {
    const a = at(k / 100), big = k % 10 === 0, r = big ? 190 : k % 5 === 0 ? 197 : 202;
    ticks += `<path d="M${300 + 210 * Math.cos(a)} ${258 + 210 * Math.sin(a)}L${300 + r * Math.cos(a)} ${258 + r * Math.sin(a)}" stroke="#1d2320" stroke-width="${big ? 3 : 1.4}"/>`;
    if (big) ticks += `<text x="${300 + 166 * Math.cos(a)}" y="${265 + 166 * Math.sin(a)}" font-size="21" font-weight="600">${(k / 100).toFixed(1)}</text>`;
  }
  const g = at(GPT);
  $('.bigdial', root).innerHTML = `<svg viewBox="0 0 600 286" aria-hidden="true">
    <rect width="600" height="286" rx="14" fill="var(--dial)"/>
    <path d="${arc(300, 258, 218, at(0.3), at(0.4))}" fill="none" stroke="#2f8f5b" stroke-width="7"/>${ticks}
    <path d="M${300 + 240 * Math.cos(g)} ${258 + 240 * Math.sin(g)}L${300 + 186 * Math.cos(g)} ${258 + 186 * Math.sin(g)}" stroke="#1d4f9e" stroke-width="5"/>
    <text x="530" y="66" font-size="19" font-weight="700" style="fill:#1d4f9e">GPT-4o</text><text x="530" y="87" font-size="17" style="fill:#1d4f9e">0.352</text>
    <g class="needle"><path d="M296 258L299 62h2L304 258z" fill="#d8391f"/></g>
    <path d="M200 286a100 100 0 0 1 200 0z" fill="#17191a"/><text x="300" y="222" font-size="18" font-weight="600" style="fill:#c9cec7">F1 score</text><text class="num" x="300" y="270" font-size="52" font-weight="700" style="fill:#f8f5ea"></text></svg>`;
  const needle = $('.needle', root), num = $('.num', root);
  needle.style.transformOrigin = '300px 258px';
  const val = (n) => $(`[name=${n}]:checked`, root).value;
  const NAMES = { base: 'the plain prompt', def: 'a definition of a trace link', sum: 'a code summary', proj: 'project info', ex: 'labelled examples', defsum: 'a definition and a code summary' };

  function show(first) {
    const m = val('f1m');
    $$('[name=f1p]', root).forEach((i) => { i.disabled = !(i.value in F1[m]); });
    if (!(val('f1p') in F1[m])) $('[name=f1p][value=base]', root).checked = true;
    const p = val('f1p'), can = p in CHECKED[m];
    verify.disabled = !can;
    if (!can) verify.setAttribute('aria-checked', false);
    const on = verify.getAttribute('aria-checked') === 'true', v = on ? CHECKED[m][p] : F1[m][p];
    needle.style.transform = `rotate(${at(v) + Math.PI / 2}rad)`;
    num.textContent = v.toFixed(3);
    const base = F1[m].base, who = m === 'qwen' ? 'Qwen' : 'Llama';
    const best = m === 'qwen' && p === 'ex' && !on;
    let text;
    if (best) text = 'That is the best we measured with a free model. GPT-4o gets 0.352 on the same requirements.';
    else if (on) text = `Checking each claim against the code dropped ${who} from ${F1[m][p].toFixed(3)} to ${v.toFixed(3)}. It threw out correct links too.`;
    else if (p === 'base') text = `${who} with the plain prompt. Try adding something to it.`;
    else text = `Adding ${NAMES[p]} moved ${who} from ${base.toFixed(3)} to ${v.toFixed(3)}.`;
    if (!can) text += ' We didn\'t measure claim checking with this prompt.';
    say(status, text, best ? 'good' : '');
    if (first) return;
    play(best ? 'good' : 'click');
    if (best) punch('f1');
  }
  $$('input', root).forEach((i) => i.addEventListener('change', () => show()));
  verify.addEventListener('click', () => { verify.setAttribute('aria-checked', verify.getAttribute('aria-checked') !== 'true'); show(); });
  show(true);
}

/* ---------- SnapShred: photos to keep, photos to shred ---------- */
const T = 'font-family="National Park,sans-serif" font-weight="700"';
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
  const root = $('#shredder'), hopper = $('.hopper', root), bin = $('.bin', root), status = $('.tape', root);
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
      kept++; play('good');
      await card.animate([{ transform: from }, { transform: 'translate(560px,-30px) rotate(24deg)' }], { duration: quick ? 1 : 380, easing: 'ease-in', fill: 'forwards' }).finished;
    } else {
      gone++; play('shred');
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
      punch('shred');
    }
    busy = false; deal();
  }
  btn('shred').addEventListener('click', () => act('shred'));
  btn('keep').addEventListener('click', () => act('keep'));
  btn('reset').addEventListener('click', () => { if (!busy) { play('click'); reset(); } });
  hopper.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: 'shred', ArrowRight: 'keep' }[e.key];
    if (k) { e.preventDefault(); act(k); }
  });
  reset();
}
