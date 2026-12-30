// One project section. Every block is optional, so a new project only needs the blocks it has content for.
import { esc, words, btn, glyph } from './parts.mjs';
import { figure, plain } from './charts.mjs';
import { cloud } from './cloud.mjs';

const res = (c) => `<article class="res ${c.size}">
  <h4>${esc(c.title)}</h4>
  ${c.big ? `<p class="big"><b>${c.big[0]}</b> <span>${esc(c.big[1])}</span></p>` : ''}
  ${plain[c.type](c)}
  <p class="note">${esc(c.note)}</p>
  ${c.after ? `<p class="after">${esc(c.after)}</p>` : ''}
</article>`;

export const head = (p, label) => `<header class="p-head">
    <p class="lab">[ ${label} ]</p><p class="lab">${esc(p.when)}</p>
    <h2 id="${p.id}-h"${/[gjpqy]/.test(p.name) ? '' : ' class="flat"'} style="--fit:${p.fit}${p.fitPhone ? `;--fitp:${p.fitPhone}` : ''}">${p.lines ? p.lines.map((l) => `<span>${esc(l)}</span>`).join(' ') : esc(p.name)}</h2>
    <ul class="tags">${p.tags.map((t) => `<li>[ ${esc(t)} ]</li>`).join('')}</ul>
  </header>`;

export const stage = (set, title, steps) => `<div class="p-how" data-steps="${set}">
    <div class="stage"><canvas aria-hidden="true"></canvas><p class="cap" aria-hidden="true"></p><p class="tiny">A drawing, not real data</p><ol class="ticks" aria-hidden="true">${steps.map((_, k) => `<li>${k + 1}</li>`).join('')}</ol></div>
    <div class="steps"><h3 class="lab">[ ${title} ]</h3><ol tabindex="0" aria-label="${title}, step by step">${steps.map(([t, d, c], k) => `<li data-cap="${esc(c)}"><b class="no">${k + 1}</b><h4>${esc(t)}</h4><p>${esc(d)}</p></li>`).join('')}</ol></div>
  </div>`;

export const facts = (f) => `<dl class="d-facts">${f.map(([n, t]) => `<div><dt>${n}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>`;

// An app: its screens next to what it does. One wide picture goes left, phone screens go right.
const app = (a, name) => `<article class="app g ${a.shots.length > 1 ? 'tall' : 'wide'}">
    <div class="shots reel"${a.shots.length > 1 ? ` tabindex="0" role="group" aria-label="${name} screens"` : ''}>${a.shots.map(([f, alt, w, h]) => `<img src="img/shots/${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy">`).join('')}</div>
    <div class="a-text"><h3>${words(a.question)}</h3><p class="q">${esc(a.text)}</p>
      <dl>${a.l.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
      <p class="with">${esc(a.built)}</p>${a.credit ? `<p class="with">${esc(a.credit)}</p>` : ''}
      ${a.link ? `<div class="acts">${btn(['See the code', a.link])}</div>` : ''}</div>
  </article>`;

// Yellow and black take turns, starting with yellow.
export const project = (p, i) => `
<section class="sec ${i % 2 ? 'dark' : 'sun'} proj" id="${p.id}" aria-labelledby="${p.id}-h">
  ${head(p, `${String(i + 1).padStart(2, '0')} / project`)}

  ${p.lead ? `<div class="g p-lead">
    <div class="say-box"><p class="say rv">${words(p.lead)}</p>${p.by ? `<p class="by">${esc(p.by)}</p>` : ''}</div>
    <div class="short"><h3 class="lab">[ short answer ]</h3><dl>${p.short.map(([v, k, t]) => `<div class="${v}"><dt><span>${v}</span>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl></div>
  </div>` : ''}

  ${p.shots ? `<div class="p-shots">${p.shots.map(([f, alt, w, h, note]) => `<figure class="${w < h ? 'tall' : ''}" style="--r:${(w / h).toFixed(3)}"><img src="img/shots/${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"><figcaption>${esc(note)}</figcaption></figure>`).join('')}</div>` : ''}

  ${p.data ? `<div class="g p-data">
    <div class="d-text"><h3 class="lab">[ the data ]</h3><p class="h rv">${esc(p.data.title)}</p>${p.data.text.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    ${facts(p.data.facts)}
    ${figure(p.data.chart)}
  </div>` : ''}

  ${p.steps ? stage(p.stepsSet, 'how it works', p.steps) : ''}

  ${p.cloud ? cloud(p.cloud, facts) : ''}

  ${p.app ? app(p.app, p.name) : ''}

  ${p.flow ? `<div class="p-flow"><h3 class="lab">[ how it works ]</h3><ol class="g reel" tabindex="0" aria-label="How it works, step by step">${p.flow.items.map(([t, d, tag], k) => `<li><b class="no">${k + 1}</b><h4>${esc(t)}</h4><p>${esc(d)}</p>${tag ? `<span class="chip">${esc(tag)}</span>` : ''}</li>`).join('')}</ol></div>` : ''}

  ${p.results ? `<div class="p-res"><h3 class="lab">[ the results ]</h3>
    <div class="g reel" tabindex="0" role="group" aria-label="Results">${p.results.map(res).join('')}</div>
  </div>` : ''}

  ${p.shapes ? `<div class="p-shapes"><div class="g"><p class="h rv">${esc(p.shapes.title)}</p><p class="t">${esc(p.shapes.text)}</p></div>
    <ul tabindex="0" aria-label="Schemes found, by shape">${p.shapes.items.map(([k, n, a, b]) => `<li>${glyph(k)}<b>${esc(n)}</b><span>${a} of ${b} found</span></li>`).join('')}</ul></div>` : ''}

  ${p.found ? `<div class="p-found">
    <h3 class="lab">[ ${esc(p.found.title.toLowerCase())} ]</h3>
    <p class="say rv">${words(p.found.text)}</p>
    <div class="acts">${p.links.map((l) => btn(l)).join('')}</div>
    <div class="g lists reel" tabindex="0" role="group" aria-label="More about ${esc(p.name)}">${p.found.lists.map(([t, l]) => `<div><h4>${esc(t)}</h4><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>` : ''}
</section>`;
