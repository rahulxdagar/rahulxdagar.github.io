// The floating plant in the hello section. Every solid is a few <i> elements placed with CSS 3D transforms.
// Break a machine and the autoencoder in detector.js, trained in this browser, has to notice from the sensor readings alone.
import { $, $$, calm, clamp, wait, onScreen, lock } from './shared.js';
import { Machine, Detector, HZ } from './detector.js';

const px = (o) => Object.entries(o).map(([k, v]) => `${k}:${typeof v === 'number' ? `${v}px` : v}`).join(';');
/** A box standing on the ground at (x, y), z above it. Only the three faces the camera can see are drawn. */
const box = (x, y, w, d, h, { z = 0, cls = '', style = '', south = '', east = '', top = '' } = {}) => `<i class="b ${cls}" style="${px({ left: x, top: y })};transform:translateZ(${z}px);${style}">
  <i class="f t" style="${px({ width: w, height: d })};transform:translateZ(${h}px)">${top}</i>
  <i class="f s" style="${px({ width: w, height: h })};transform:translate3d(0,${d}px,${h}px) rotateX(-90deg)">${south}</i>
  <i class="f e" style="${px({ width: d, height: h })};transform:translate3d(${w}px,${d}px,${h}px) rotateZ(-90deg) rotateX(-90deg)">${east}</i></i>`;
/** An upright cylinder: a rectangle that always faces the camera, with a disc at each end. */
const can = (x, y, r, h, { z = 0, style = '', inner = '', cap = 'var(--top)' } = {}) => {
  const face = 'rotateZ(calc(-45deg - var(--spin)))';
  return `<i class="b" style="${px({ left: x, top: y })};transform:translateZ(${z}px);${style}">
  <i class="disc side" style="${px({ left: -r, top: -r, width: 2 * r, height: 2 * r })};transform-origin:50% 50%;transform:${face}"></i>
  <i class="side" style="${px({ left: -r, width: 2 * r, height: h })};transform-origin:${r}px 0;transform:translateZ(${h}px) ${face} rotateX(-90deg)">${inner}</i>
  <i class="disc" style="${px({ left: -r, top: -r, width: 2 * r, height: 2 * r })};background:${cap};transform:translateZ(${h}px)"></i></i>`;
};
/** Something flat that faces the camera, hung at height z. */
const sign = (x, y, z, html) => `<i class="b" style="${px({ left: x, top: y })};transform:translateZ(${z}px)"><i class="up">${html}</i></i>`;
const tree = (x, y, s = 1) => can(x, y, 3 * s, 12 * s, { style: '--c1:#9b6b43;--c2:#c08a5a;--c3:#7a5031' }) + sign(x, y, 46 * s, `<svg width="${30 * s}" height="${38 * s}" viewBox="0 0 30 38" style="position:absolute;left:${-15 * s}px"><path d="M15 0Q32 20 26 32 15 42 4 32-2 20 15 0z" fill="#23b57a"/><path d="M15 0Q-2 20 4 32q5 5 11 5z" fill="#4fd69c"/></svg>`);
const holo = (x, y, z, k) => sign(x, y, z, `<span class="holo" data-holo="${k}"><svg width="112" height="46" viewBox="0 0 112 46"><path/></svg></span>`);

const MACHINES = {
  tank: { tag: 0, at: [122, 128], z: 226, name: 'tank', sign: 1 },
  furnace: { tag: 1, at: [116, 352], z: 262, name: 'furnace', sign: 1 },
  pump: { tag: 2, at: [352, 128], z: 176, name: 'pump', sign: 1 },
};
const HOME = [344, 340, 196];

const scene = () => `<i class="iso"><i class="shade"></i><i class="bob">
  ${box(0, 0, 460, 460, 34, { z: -34, style: '--cs:var(--right);--ce:var(--deep)' })}
  ${box(60, 60, 340, 340, 40, { z: -78, style: '--ct:var(--deep);--cs:var(--deep);--ce:var(--deep)' })}
  <svg class="ground" viewBox="0 0 460 460" style="transform:translateZ(1px)">
    <rect x="6" y="6" width="448" height="448" rx="22" fill="none" stroke="var(--line)" stroke-width="2"/>
    <rect x="214" y="22" width="34" height="416" rx="17" fill="var(--right)"/><rect x="22" y="222" width="416" height="34" rx="17" fill="var(--right)"/>
    <path d="M231 34v392M34 239h392" stroke="var(--top)" stroke-width="2.500" stroke-dasharray="12 12"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="var(--deep)" stroke-width="13"><path d="M122 180v26h230v-24"/><path d="M116 300v-30h178v60"/></g>
    <g class="flow" stroke="var(--aqua)" stroke-width="6"><path d="M122 180v26h230v-24"/></g><g class="flow" stroke="var(--sun)" stroke-width="6"><path d="M116 300v-30h178v60"/></g></g>
  </svg>
  <i class="b" style="transform:translateZ(3px)"><i class="car" style="offset-path:path('M231 40V231H420V247H239V420H223V247H40V231H223V40z')"></i><i class="car two" style="offset-path:path('M231 40V231H420V247H239V420H223V247H40V231H223V40z')"></i></i>

  <i class="b m" data-m="tank"><i class="halo" style="left:32px;top:38px;width:180px;height:180px;transform:translateZ(2px)"></i><i class="spill" style="left:42px;top:48px"></i>${sign(150, 156, 60, '<svg class="jet" width="70" height="80" viewBox="0 0 70 80" style="position:absolute"><path d="M0 6Q40-6 52 74" fill="none" stroke="#3fe0ee" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 9"/><path d="M0 8Q24 4 30 76" fill="none" stroke="#00a9c0" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 9"/></svg>')}<i class="body b">
    ${can(122, 128, 60, 12, { style: '--c1:var(--right);--c2:var(--left);--c3:var(--deep)', cap: 'var(--left)' })}
    ${can(122, 128, 50, 128, { z: 12, inner: '<i class="liquid" data-level style="height:62%"></i><i style="position:absolute;left:0;right:0;top:0;height:20px;background:inherit"></i>' })}
    ${can(122, 128, 32, 12, { z: 140 })}${can(122, 128, 8, 16, { z: 152, style: '--c1:#c92f12;--c2:#ff6a4a;--c3:#a12208', cap: '#ff7a5c' })}
  </i>${holo(122, 128, 226, 0)}</i>

  <i class="b m" data-m="pump"><i class="halo" style="left:262px;top:38px;width:180px;height:180px;transform:translateZ(2px)"></i><i class="body b">
    ${box(286, 84, 136, 92, 14, { style: '--ct:var(--left)' })}
    ${box(296, 92, 116, 76, 66, { z: 14, south: '<i class="fan" style="left:29px;top:5px;width:56px;height:56px"></i>', east: '<i style="position:absolute;inset:12px 10px;background:repeating-linear-gradient(var(--deep) 0 5px,#0000 0 11px)"></i>' })}
    ${can(330, 130, 19, 26, { z: 80, style: '--c1:#e29b00;--c2:#ffd45e;--c3:#c07f00', cap: '#ffdf85' })}${can(382, 130, 19, 26, { z: 80, style: '--c1:#e29b00;--c2:#ffd45e;--c3:#c07f00', cap: '#ffdf85' })}
  </i>${sign(354, 170, 84, '<svg class="sparks" width="120" height="100" viewBox="0 0 120 100" style="position:absolute;left:-60px;top:-60px"><path d="M60 50L18 22M60 50l-8-44M60 50l40-34M60 50l50 6M60 50L8 62" stroke="#ffc21a" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 60"/></svg>')}${holo(352, 128, 176, 2)}</i>

  <i class="b m" data-m="furnace"><i class="halo" style="left:26px;top:262px;width:180px;height:180px;transform:translateZ(2px)"></i><i class="body b">
    ${box(60, 304, 112, 96, 58, { south: '<i class="heat" style="left:20px;top:18px;width:72px;height:26px;border-radius:13px"></i>', east: '<i class="heat" style="left:18px;top:18px;width:58px;height:26px;border-radius:13px"></i>' })}
    ${can(92, 334, 19, 120, { z: 58, inner: '<i style="position:absolute;inset:16px 0 auto;height:15px;background:var(--hot)"></i><i style="position:absolute;inset:44px 0 auto;height:15px;background:var(--hot)"></i>', cap: '#46525c' })}
    ${can(140, 354, 14, 62, { z: 58, cap: '#46525c' })}
    ${sign(92, 334, 180, '<b class="puff"></b><b class="puff"></b><b class="puff"></b>')}
  </i>${sign(128, 372, 58, '<svg class="fire" width="120" height="110" viewBox="0 0 120 110" style="position:absolute;left:-60px;top:-98px"><path d="M60 4Q98 46 92 78 82 108 60 108 34 108 28 78 28 58 46 46 44 66 56 66 70 44 60 4z" fill="#ff5b38"/><path d="M62 48Q84 74 76 92 70 104 60 104 46 102 46 86 48 72 62 48z" fill="#ffc21a"/></svg>')}${holo(122, 360, 250, 1)}</i>

  ${box(290, 288, 108, 104, 16, { style: '--ct:var(--left)' })}
  ${box(304, 300, 80, 80, 92, { z: 16, south: '<i class="win" style="position:absolute;inset:12px 6px 8px"></i>', east: '<i class="win" style="position:absolute;inset:12px 6px 8px"></i>' })}
  ${can(344, 340, 34, 6, { z: 108, style: '--c1:var(--aqua);--c2:#7ff0fa;--c3:#007c93', cap: 'radial-gradient(circle,var(--top) 0 30%,var(--aqua) 32% 44%,var(--top) 46%)' })}
  ${tree(428, 270)}${tree(424, 424, 1.2)}${tree(262, 424)}${tree(28, 262)}${tree(196, 34)}${tree(268, 40, 0.8)}${tree(192, 428, 0.9)}${tree(28, 40, 0.8)}
  <i class="drone" style="--x:${HOME[0]}px;--y:${HOME[1]}px;--z:${HOME[2]}px"><i class="up"><svg width="78" height="60" viewBox="0 0 78 60">
    <path class="beam" d="M34 34L6 118h66L44 34z" fill="#22d3e6" opacity="0"/><path d="M10 14h58" stroke="#0a2238" stroke-width="5" stroke-linecap="round"/><path d="M10 14V8M68 14V8" stroke="#0a2238" stroke-width="4"/>
    <ellipse class="rotor" cx="10" cy="6" rx="17" ry="3.500" fill="#7f9db1"/><ellipse class="rotor" cx="68" cy="6" rx="17" ry="3.500" fill="#7f9db1"/>
    <rect x="20" y="10" width="38" height="27" rx="13" fill="#fff" stroke="#0a2238" stroke-width="3"/><rect x="26" y="16" width="26" height="14" rx="7" fill="#0a2238"/><circle cx="34" cy="23" r="3" fill="#22d3e6"/><circle cx="44" cy="23" r="3" fill="#22d3e6"/></svg></i></i>
</i></i>`;

export function plant() {
  const root = $('#plant'), stage = $('.stage', root), status = $('.status', root);
  stage.innerHTML = scene();
  const drone = $('.drone', stage), level = $('[data-level]', stage), buttons = $$('[data-break]', root);
  const lines = [0, 1, 2].map((k) => $(`[data-holo="${k}"] path`, stage)), logs = [[], [], []];
  const tell = (text, mood = '') => { status.textContent = text; status.className = `status ${mood}`; };
  const fit = () => stage.style.setProperty('--u', clamp(Math.min(stage.clientWidth / 640, stage.clientHeight / 560), 0.4, 1.2));
  new ResizeObserver(fit).observe(stage); fit();

  let detector, machine, broken = null, brokeAt = 0, unlock = null, busy = false, readings = 0;
  function tick() {
    const row = machine.step();
    readings++;
    const { alarm } = detector.push(row, 6);
    row.forEach((v, k) => { logs[k].push(v); if (logs[k].length > 38) logs[k].shift(); });
    if (alarm && broken && !busy) repair(broken, ((readings - brokeAt) / HZ).toFixed(1));
  }
  function draw() {
    lines.forEach((p, k) => p.setAttribute('d', logs[k].map((v, i) => `${i ? 'L' : 'M'}${i * 3} ${(23 - clamp(v, -1.9, 1.9) * 10).toFixed(1)}`).join('')));
    level.style.height = `${clamp(62 + (logs[0].at(-1) ?? 0) * 20, 8, 100)}%`;
  }
  const fly = ([x, y, z]) => { drone.style.setProperty('--x', `${x}px`); drone.style.setProperty('--y', `${y}px`); drone.style.setProperty('--z', `${z}px`); };

  function smash(key) {
    if (broken || busy) return;
    broken = key; brokeAt = readings;
    const m = MACHINES[key];
    machine.inject('broken', m.tag).sign = m.sign;
    $(`[data-m=${key}]`, stage).classList.add('broken');
    unlock = lock(buttons);
    tell(`You broke the ${m.name}. Will the AI notice?`, 'bad');
    if (calm.matches) { for (let i = 0; i < 200 && broken && !busy; i++) tick(); draw(); }
  }
  async function repair(key, seconds) {
    busy = true;
    const m = MACHINES[key], el = $(`[data-m=${key}]`, stage), chart = $('.holo', el);
    chart.classList.add('seen');
    tell(`Spotted in ${seconds} seconds. Help is on the way.`, 'look');
    fly([m.at[0], m.at[1], m.z + 34]); await wait(1150);
    drone.classList.add('work'); await wait(1100);
    machine.fault = null; broken = null; el.classList.remove('broken'); chart.classList.remove('seen');
    drone.classList.remove('work');
    tell(`Fixed. The ${m.name} is fine again.`);
    fly(HOME); await wait(900);
    busy = false; unlock();
  }
  buttons.forEach((b) => b.addEventListener('click', () => smash(b.dataset.break)));
  $$('.m', stage).forEach((m) => m.addEventListener('click', () => { if (!moved) smash(m.dataset.m); }));

  // Turn the island: drag it, or just move the mouse.
  let spin = 0, goal = 0, from = null, base = 0, moved = false;
  stage.addEventListener('pointerdown', (e) => { from = e.clientX; base = goal; moved = false; });
  addEventListener('pointermove', (e) => {
    if (from !== null) { const d = e.clientX - from; if (Math.abs(d) > 6) moved = true; goal = clamp(base - d * 0.18, -38, 38); }
    else if (e.pointerType === 'mouse' && scrollY < innerHeight) goal = -(e.clientX / innerWidth - 0.5) * 26;
  }, { passive: true });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { from = null; });

  // Let the page appear first, then train the network (about 50 ms).
  setTimeout(() => {
    detector = new Detector(); machine = new Machine(45);
    for (let i = 0; i < 80; i++) tick();
    draw(); buttons.forEach((b) => { b.disabled = false; });
    let debt = 0;
    onScreen(root, (dt) => {
      debt += dt * HZ; if (debt >= 1) { while (debt >= 1) { tick(); debt--; } draw(); }
      if (Math.abs(goal - spin) > 0.05) { spin += (goal - spin) * Math.min(1, dt * 5); stage.style.setProperty('--spin', `${spin.toFixed(2)}deg`); }
    });
  }, 60);
}
