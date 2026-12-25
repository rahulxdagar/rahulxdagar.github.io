// One project section. Every block is optional, so a new project only needs the blocks it has content for.
import { esc, btn, glyph } from './parts.mjs';
import { bars, dumbbell, dots, days } from './charts.mjs';

const res = (c, chart, cls) => `<article class="res ${cls}">
  <h4>${esc(c.title)}</h4>
  ${c.big ? `<p class="big"><b>${c.big[0]}</b> <span>${esc(c.big[1])}</span></p>` : ''}
  ${chart}
  <p class="note">${esc(c.note)}</p>
  ${c.after ? `<p class="after">${esc(c.after)}</p>` : ''}
</article>`;

export const project = (p, i) => `
<section class="sec ${p.tone} proj" id="${p.id}" aria-labelledby="${p.id}-h">
  <header class="p-head">
    <p class="lab">[ ${String(i + 1).padStart(2, '0')} / project ]</p><p class="lab">${esc(p.when)}</p>
    <h2 id="${p.id}-h" style="--fit:${p.fit}">${esc(p.name)}</h2>
    <ul class="tags">${p.tags.map((t) => `<li>[ ${esc(t)} ]</li>`).join('')}</ul>
  </header>

  <div class="g p-lead">
    <p class="say rv">${esc(p.lead)}</p>
    <div class="short"><h3 class="lab">[ short answer ]</h3><dl>${p.short.map(([v, k, t]) => `<div class="${v}"><dt><span>${v}</span>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl></div>
  </div>

  ${p.data ? `<div class="g p-data">
    <div class="d-text"><h3 class="lab">[ the data ]</h3><p class="h rv">${esc(p.data.title)}</p>${p.data.text.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    <dl class="d-facts">${p.data.facts.map(([n, t]) => `<div><dt>${n}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
    ${days(p.data.chart)}
  </div>` : ''}

  ${p.steps ? `<div class="p-how" data-steps>
    <div class="stage"><canvas aria-hidden="true"></canvas><p class="cap" aria-hidden="true"></p><p class="tiny">A drawing, not real data</p><ol class="ticks" aria-hidden="true">${p.steps.map((_, k) => `<li>${k + 1}</li>`).join('')}</ol></div>
    <div class="steps"><h3 class="lab">[ how it works ]</h3><ol tabindex="0" aria-label="How it works, step by step">${p.steps.map(([t, d, c], k) => `<li data-cap="${esc(c)}"><b class="no">${k + 1}</b><h4>${esc(t)}</h4><p>${esc(d)}</p></li>`).join('')}</ol></div>
  </div>` : ''}

  ${p.results ? `<div class="p-res"><h3 class="lab">[ the results ]</h3>
    <div class="g reel" tabindex="0" role="group" aria-label="Three results">${res(p.results.find, bars(p.results.find), 'half')}${res(p.results.sort, dumbbell(p.results.sort), 'half')}${res(p.results.judge, dots(p.results.judge), 'full')}</div>
  </div>` : ''}

  ${p.shapes ? `<div class="p-shapes"><div class="g"><p class="h rv">${esc(p.shapes.title)}</p><p class="t">${esc(p.shapes.text)}</p></div>
    <ul tabindex="0" aria-label="Schemes found, by shape">${p.shapes.items.map(([k, n, a, b]) => `<li>${glyph(k)}<b>${esc(n)}</b><span>${a} of ${b} found</span></li>`).join('')}</ul></div>` : ''}

  <div class="p-found">
    <h3 class="lab">[ ${esc(p.found.title.toLowerCase())} ]</h3>
    <p class="say rv">${esc(p.found.text)}</p>
    <div class="acts">${p.links.map((l) => btn(l)).join('')}</div>
    <div class="g lists">${p.found.lists.map(([t, l]) => `<div><h4>${esc(t)}</h4><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>
</section>`;
