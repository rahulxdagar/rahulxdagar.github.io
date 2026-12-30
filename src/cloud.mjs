// How a project runs in the cloud: a map with one lane per thing that can happen, and a small square that travels along it.
import { esc, words } from './parts.mjs';

// My own drawings, 24 by 24. "o" marks a filled shape.
const I = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.6 2.4"/>',
  fn: '<path d="M6.5 4h3.2l7.4 16h3M11.6 9 6 20"/>',
  queue: '<path d="M2 7v10M22 7v10"/><path class="o" d="M5.5 8h3v8h-3zM10.5 8h3v8h-3zM15.5 8h3v8h-3z"/>',
  bucket: '<path d="M3.5 6h17l-2.6 14H6.1zM4.6 11.5h14.8"/>',
  table: '<path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/><ellipse cx="12" cy="6" rx="8" ry="3"/>',
  mail: '<path d="M2.5 5.5h19v13h-19zM2.5 6l9.5 7.5L21.5 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  lock: '<path d="M4.5 10.5h15v10h-15zM8 10.5V7a4 4 0 0 1 8 0v3.5"/><path class="o" d="M11 14h2v3.5h-2z"/>',
  door: '<path d="M3 21h18M5.5 21V3h13v18"/><circle class="o" cx="15" cy="12.5" r="1.3"/>',
  page: '<path d="M5 2.5h9.5L19 7v14.5H5zM8.5 11h7M8.5 14.5h7M8.5 18h4"/>',
  dots: [0, 1, 2, 3].flatMap((y) => [0, 1, 2, 3].map((x) => `<circle class="o" cx="${4 + x * 5.3}" cy="${4 + y * 5.3}" r="${[1.9, 0.9, 1.5, 0.7, 1.2][(x * 3 + y * 2) % 5]}"/>`)).join(''),
  find: '<circle cx="10.5" cy="10.5" r="7"/><path d="m15.7 15.7 6 6"/>',
  spark: '<path class="o" d="M11 2.5c.8 5.6 3 7.8 8.5 8.5-5.5.8-7.7 3-8.5 8.5-.8-5.5-3-7.7-8.5-8.5 5.5-.7 7.7-2.9 8.5-8.5zM19.5 16c.3 1.9 1.1 2.7 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.3 2.7-1.1 3-3z"/>',
  check: '<path d="M3.5 3.5h17v17h-17zM7.5 12.3l3.2 3.2 6-7"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="M7.7 12.3l3 3 5.6-6.6"/>',
  branch: '<path d="M6.5 6.5v11M6.5 15c0-4 11-2.5 11-7"/><circle class="o" cx="6.5" cy="4.7" r="2.3"/><circle class="o" cx="6.5" cy="19.3" r="2.3"/><circle class="o" cx="17.5" cy="6.3" r="2.3"/>',
  key: '<circle cx="7.5" cy="12" r="4.7"/><path d="M12.2 12H22v4M18 12v3"/>',
  blocks: '<path d="M3 13h8v8H3zM13 13h8v8h-8z"/><path class="o" d="M8 3h8v8H8z"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;

const lane = (l, i) => `<li class="lane${l.planned ? ' planned' : ''}" style="--n:${l.stops.length};--i:${i}">
      <div class="l-when"><h4>${esc(l.when)}</h4><p>${esc(l.what)}</p>${l.planned ? '<span class="chip">planned</span>' : ''}</div>
      <div class="l-way"><span class="l-line" aria-hidden="true"><i></i></span>
        <ol>${l.stops.map(([k, what, by], n) => `<li style="--k:${n}"><span class="tile">${icon(k)}</span><p><b>${words(what)}</b><span>${esc(by)}</span></p></li>`).join('')}</ol>
        ${l.side ? `<p class="l-side"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2v12h15M14 9l5 5-5 5"/></svg><span>${esc(l.side[0])} <i>${esc(l.side[1])}</i></span></p>` : ''}
      </div>
    </li>`;

export const cloud = (c, facts) => `<div class="p-cloud">
    <h3 class="lab">[ in the cloud ]</h3>
    <div class="g c-head"><p class="say rv">${words(c.title)}</p><p class="t">${esc(c.text)}</p></div>
    ${facts(c.facts)}
    ${c.key ? `<p class="key"><span class="sk">${esc(c.key[0])}</span><span class="sk own">${esc(c.key[1])}</span></p>` : ''}
    <ol class="map" aria-label="What runs where">${c.lanes.map(lane).join('')}</ol>
    <ul class="g reel choices" tabindex="0" aria-label="What I thought about">${c.choices.map(([q, a]) => `<li><h4>${esc(q)}</h4><p>${esc(a)}</p></li>`).join('')}</ul>
  </div>`;
