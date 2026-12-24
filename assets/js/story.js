// "How I got here": one long landscape behind a pod. "New to this": a rocket that runs on what I know and what I want to learn.
import { $, $$, calm, clamp, wait } from './shared.js';

const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q6-40 0-78" stroke="#8a5a34" stroke-width="7" fill="none"/><g fill="#1fa36b"><path d="M0-78q-34-18-46 8 24-12 46-8zM0-78q34-18 46 8-24-12-46-8zM0-78q-22-34-42-26 26 4 42 26zM0-78q22-34 42-26-26 4-42 26z"/></g></g>`;
const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0h8v-12h-8z" fill="#7a5031"/><path d="M-26-10h52L0-46zM-21-34h42L0-66zM-15-56h30L0-84z" fill="#1d8f6c"/><path d="M-9-74L0-84l9 10-9-3zM-12-48L0-58l12 10-12-3z" fill="#fff"/></g>`;
const windows = (x, y, cols, rows, w = 12, h = 14, gx = 10, gy = 12, fill = '#bff2f7') => [...Array(cols * rows)].map((_, i) => `<rect x="${x + (i % cols) * (w + gx)}" y="${y + Math.floor(i / cols) * (h + gy)}" width="${w}" height="${h}" rx="2" fill="${fill}"/>`).join('');

const LAND = `
<g data-far=".2" fill="#fff" opacity=".75">${[[-260, 70], [90, 48], [430, 96], [700, 40], [980, 84], [1290, 52]].map(([x, y]) => `<path d="M${x} ${y}h92a17 17 0 0 0-10-31 30 30 0 0 0-54-9 22 22 0 0 0-34 14 14 14 0 0 0 6 26z"/>`).join('')}</g>
<g data-far=".45"><path d="M-900 262L0 250Q160 150 330 230T700 210T1040 235T1420 190T1800 220T2260 180T2700 215T3200 190L4100 210V400H-900z" fill="#fff" opacity=".28"/></g>
<g data-far=".72"><path d="M-900 280L0 290Q180 220 420 270T900 262T1330 280T1720 250T2200 276T2620 246T3200 270H4100V400H-900z" fill="#fff" opacity=".34"/></g>
<g data-far="1">
  <path d="M-900 322h5000v90H-900z" fill="#17405f"/><path d="M-900 322h5000v9H-900z" fill="#22d3e6"/><path d="M-900 364h5000" stroke="#fff" stroke-width="4" stroke-dasharray="26 26" opacity=".55"/>

  <g>${palm(110, 322, 1.25)}${palm(560, 322, 1.05)}${palm(620, 322, 0.75)}
    <path d="M200 322V190h260v132z" fill="#fff3e2"/><path d="M185 190l145-62 145 62z" fill="#f0401f"/><path d="M306 322v-58q24-30 48 0v58z" fill="#0a2238"/>${windows(222, 212, 3, 2, 14, 24, 10, 20, '#ffc21a')}${windows(378, 212, 3, 2, 14, 24, 10, 20, '#ffc21a')}
    <circle cx="330" cy="164" r="13" fill="#ffc21a"/></g>

  <g transform="translate(800 0)"><path d="M20 322V150h56v172z" fill="#e6f0f6"/><path d="M20 170h56v18H20zM20 206h56v18H20z" fill="#f0401f"/><circle cx="48" cy="138" r="12" fill="#ffc21a"/><path d="M34 128q14-54 26-4 6 14-12 16-14-2-14-12z" fill="#ff7a4d"/>
    <path d="M110 322V232q0-34 48-34t48 34v90z" fill="#fff"/><path d="M110 262h96v60h-96z" fill="#00a9c0"/><path d="M228 322V252q0-26 36-26t36 26v70z" fill="#dbe8f0"/><path d="M228 292h72v30h-72z" fill="#ffc21a"/>
    <path d="M76 246h34M206 276h22M300 280h52v42" stroke="#8fa9ba" stroke-width="12" fill="none"/><path d="M352 322V174h34l14 148z" fill="#fff"/><path d="M352 212h38M352 250h42M352 288h46" stroke="#8fa9ba" stroke-width="6"/>
    <path d="M430 322v-86h126v86z" fill="#0a2238"/><path d="M446 296l22-22 18 12 22-32 32 16" stroke="#22d3e6" stroke-width="5" fill="none"/><circle cx="540" cy="256" r="5" fill="#ff5b38"/></g>

  <g transform="translate(1600 0)">${pine(30, 322, 1.2)}${pine(90, 322, 0.85)}${pine(590, 322, 1.25)}${pine(530, 322, 0.8)}
    <path d="M140 322V206h330v116z" fill="#e8dcc8"/><path d="M130 206l40-34h270l40 34z" fill="#3f8f7e"/><path d="M280 322V108h50v214z" fill="#f3ead9"/><path d="M272 108l33-62 33 62z" fill="#3f8f7e"/><circle cx="305" cy="132" r="15" fill="#fff" stroke="#0a2238" stroke-width="3"/><path d="M305 123v9l7 4" stroke="#0a2238" stroke-width="3" fill="none"/><path d="M305 46V22l18 7-18 7" fill="#f0401f" stroke="#0a2238" stroke-width="2"/>
    ${windows(160, 226, 4, 2, 13, 26, 14, 16, '#7fb4d4')}${windows(352, 226, 4, 2, 13, 26, 14, 16, '#7fb4d4')}<path d="M130 206l40-34h270l40 34q-40-12-90-6t-90 0-90 0-80 6z" fill="#fff"/><path d="M0 322q80-16 160-8t170-4 170 4 160 8z" fill="#fff"/></g>

  <g transform="translate(2400 0)"><path d="M150 322V120q0-24 24-24h252q24 0 24 24v202z" fill="#fff"/><path d="M150 140h300" stroke="#dbe8f0" stroke-width="4"/><path d="M252 322V214q48-50 96 0v108z" fill="#ffc21a"/><path d="M252 322V214q48-50 96 0v108z" fill="none" stroke="#0a2238" stroke-width="5"/><circle cx="332" cy="270" r="5" fill="#0a2238"/>
    ${windows(176, 160, 2, 3, 24, 30, 12, 16, '#22d3e6')}${windows(376, 160, 2, 3, 24, 30, 12, 16, '#22d3e6')}<rect x="236" y="112" width="128" height="52" rx="26" fill="#0a2238"/><path d="M268 138h64m-18-14l18 14-18 14" stroke="#ffc21a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M200 96V64M400 96V64" stroke="#8fa9ba" stroke-width="5"/><path d="M200 62l34 11-34 12zM400 62l34 11-34 12z" fill="#f0401f"/>${pine(90, 322, 1)}${palm(520, 322, 0.9)}</g>
</g>`;
const POD = `<svg viewBox="0 0 190 110" aria-hidden="true"><ellipse cx="95" cy="100" rx="66" ry="7" fill="#0006"/><path class="jetglow" d="M12 62L-24 56l36-8z" fill="#ffc21a"/><path d="M12 56Q22 20 88 18q74 0 92 42-6 28-52 28H48Q14 88 12 56z" fill="#fff" stroke="#0a2238" stroke-width="4"/><path d="M70 52Q74 27 104 28q40 2 52 24z" fill="#0a2238"/><circle cx="106" cy="42" r="8" fill="#ffd9b0"/><path d="M97 41q0-13 10-12 9 1 8 9z" fill="#ffc21a"/><path d="M80 48q6-14 18-15" stroke="#22d3e6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M13 62h165q-6 26-50 26H48Q18 88 13 62z" fill="#f0401f"/><path d="M40 74h46" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
const SKIES = [[255, 178, 92, 255, 226, 170], [102, 190, 220, 205, 238, 245], [104, 158, 214, 222, 236, 248], [96, 214, 186, 214, 250, 236]];

export function trip() {
  const root = $('#trip'), scene = $('.land', root), slider = $('input', root), stops = $$('[data-stop]', root), cards = $$('.stop', root);
  let at = 0, goal = 0, shown = -1, running = false;
  scene.innerHTML = `<svg class="world" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${LAND}</svg><div class="snow"></div><div class="pod">${POD}</div>`;
  const layers = $$('[data-far]', scene), pod = $('.pod', scene), world = $('.world', scene);
  // The scene is always 400 units tall, so wide screens simply see more of the road.
  let half = 400;
  new ResizeObserver(() => { half = (200 * scene.clientWidth) / scene.clientHeight; world.setAttribute('viewBox', `0 0 ${half * 2} 400`); paint(); }).observe(scene);
  function paint() {
    layers.forEach((g) => g.setAttribute('transform', `translate(${(half - 400 - at * 800 * g.dataset.far).toFixed(1)} 0)`));
    const i = Math.min(2, Math.floor(at)), f = at - i, mix = SKIES[i].map((v, k) => Math.round(v + (SKIES[i + 1][k] - v) * f));
    scene.style.background = `linear-gradient(rgb(${mix.slice(0, 3)}),rgb(${mix.slice(3)}))`;
    scene.style.setProperty('--snow', clamp(1 - Math.abs(at - 2) * 1.6, 0, 1));
    pod.style.rotate = `${clamp((goal - at) * -7, -9, 9)}deg`;
    const n = Math.round(at);
    if (n !== shown) { shown = n; cards.forEach((c, k) => c.classList.toggle('on', k === n)); stops.forEach((s, k) => s.setAttribute('aria-pressed', k === n)); }
  }
  function move() {
    if (Math.abs(goal - at) < 0.002) { at = goal; running = false; paint(); return; }
    at += (goal - at) * 0.085; paint(); requestAnimationFrame(move);
  }
  const go = (v) => { goal = clamp(v, 0, 3); slider.value = goal; if (calm.matches) { at = goal; paint(); } else if (!running) { running = true; requestAnimationFrame(move); } };
  slider.addEventListener('input', () => go(+slider.value));
  slider.addEventListener('change', () => go(Math.round(goal)));
  stops.forEach((s, k) => s.addEventListener('click', () => go(k)));
  let from = null, base = 0;
  scene.addEventListener('pointerdown', (e) => { from = e.clientX; base = goal; scene.setPointerCapture(e.pointerId); });
  scene.addEventListener('pointermove', (e) => { if (from !== null) go(base - ((e.clientX - from) / scene.clientWidth) * 1.6); });
  for (const t of ['pointerup', 'pointercancel']) scene.addEventListener(t, () => { if (from !== null) { from = null; go(Math.round(goal)); } });
  root.classList.add('ready'); paint();
}

const ROCKET = `<svg viewBox="0 0 300 520" aria-hidden="true">
  <g class="pad"><path d="M40 492h220v16H40z" fill="var(--deep)"/><path d="M62 492l22-60M238 492l-22-60" stroke="var(--deep)" stroke-width="10"/></g>
  <g class="ship"><g class="flame"><path d="M112 424Q104 500 150 560 196 500 188 424z" fill="#ff5b38"/><path d="M128 424Q124 476 150 516 176 476 172 424z" fill="#ffc21a"/></g>
    <path d="M86 330L38 400v46l48-26zM214 330l48 70v46l-48-26z" fill="#f0401f"/><path d="M116 414h68l10 26h-88z" fill="#0a2238"/>
    <path d="M150 12Q214 78 214 190v226H86V190Q86 78 150 12z" fill="var(--top)" stroke="#0a2238" stroke-width="5"/><path d="M150 12Q186 50 202 104H98Q114 50 150 12z" fill="#f0401f" stroke="#0a2238" stroke-width="5"/>
    <circle cx="150" cy="150" r="26" fill="#0a2238"/><circle cx="150" cy="150" r="19" fill="#22d3e6"/><path d="M139 146q4-9 13-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="106" y="190" width="88" height="212" rx="14" fill="#0a2238"/>${[...Array(8)].map((_, i) => `<rect class="cell" data-cell="${i}" x="114" y="${374 - i * 25}" width="72" height="20" rx="6"/>`).join('')}</g></svg>`;

export function rocket() {
  const root = $('#fuel'), box = $('.rocket', root), learn = $$('.learn button', root), out = $('.say', root);
  box.innerHTML = ROCKET;
  const cells = $$('.cell', box);
  for (let i = 0; i < 4; i++) cells[i].classList.add('full');
  let flying = false;
  const loaded = () => learn.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
  learn.forEach((b) => b.addEventListener('click', async () => {
    if (flying || b.getAttribute('aria-pressed') === 'true') return;
    b.setAttribute('aria-pressed', true);
    const n = loaded(); cells[3 + n].classList.add('full', 'new');
    if (n < 4) { out.textContent = `${['', 'Three', 'Two', 'One'][n]} more to go.`; return; }
    flying = true; out.textContent = 'Full tank. Here we go!';
    box.classList.add('go'); await wait(3000);
    out.textContent = 'That is what I want from a co-op: bring what I know, learn the rest with you.';
    await wait(900); box.classList.remove('go');
    learn.forEach((x) => x.setAttribute('aria-pressed', false)); cells.forEach((c, i) => { if (i > 3) c.classList.remove('full', 'new'); });
    flying = false;
  }));
}
