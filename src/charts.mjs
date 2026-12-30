// Charts as plain HTML. Dotted = before or baseline, solid = after or ours.
import { esc } from './parts.mjs';

const fig = (c, body, cls = '') => `<figure class="fig ${cls}"><figcaption><b>${esc(c.title)}</b><span>${esc(c.note)}</span></figcaption>${body}</figure>`;
const pips = (n, of, cols) => `<span class="pips" style="--cols:${cols}" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i${i < n ? ' class="on"' : ''} style="--i:${of > 100 ? Math.round(i / 6) : of === 100 ? Math.round(i / 3) : i}"></i>`).join('')}</span>`;

export const bars = (c) => `<table class="bars">
<thead class="sr"><tr><th>Name</th><th>Score</th></tr></thead><tbody>
${c.rows.map(([name, v, ci, kind], i) => `<tr class="${kind}" style="--v:${v / c.max};--i:${i}"><th scope="row">${esc(name)}</th><td><span class="track" aria-hidden="true"><i></i>${ci ? `<u style="--a:${ci[0] / c.max};--b:${ci[1] / c.max}"></u>` : ''}</span><b style="--at:${(ci ? ci[1] : v) / c.max}">${v.toLocaleString('en-CA', { minimumFractionDigits: c.digits ?? 1, maximumFractionDigits: c.digits ?? 1 })}${c.unit ?? ''}${ci ? `<span class="sr"> (95% range ${ci[0].toFixed(1)} to ${ci[1].toFixed(1)})</span>` : ''}</b></td></tr>`).join('\n')}
</tbody></table>`;

const pos = (v, c) => ((v - c.min) / (c.max - c.min)).toFixed(4);
export const dumbbell = (c) => `<div class="legend" aria-hidden="true"><span><i class="o"></i>${c.legend[0]}</span><span><i class="s"></i>${c.legend[1]}</span></div>
<table class="dumb"><thead class="sr"><tr><th>Name</th><th>${c.legend[0]}</th><th>${c.legend[1]}</th></tr></thead><tbody>
${c.rows.map(([name, a, b], i) => `<tr class="${b < a ? 'rev' : 'fwd'}${Math.abs(b - a) < (c.max - c.min) * 0.2 ? ' near' : ''}" style="--a:${pos(a, c)};--b:${pos(b, c)};--lo:${pos(Math.min(a, b), c)};--hi:${pos(Math.max(a, b), c)};--i:${i}"><th scope="row">${esc(name)}</th><td class="from"><b>${a.toFixed(c.digits ?? 2)}</b></td><td class="to"><b>${b.toFixed(c.digits ?? 2)}</b></td></tr>`).join('\n')}
</tbody></table>
<div class="axis" aria-hidden="true">${c.ticks.map(([v, t]) => `<span style="--x:${pos(v, c)}">${t}</span>`).join('')}</div>`;

export const dots = (c) => `<table class="dots"><thead><tr><th class="sr">Judge</th>${c.heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>
${c.rows.map(([name, ...v]) => `<tr><th scope="row">${esc(name)}</th>${v.map((n, k) => `<td data-h="${c.heads[k]}">${pips(n, c.of, 20)}<b>${n}<small> of ${c.of}</small></b></td>`).join('')}</tr>`).join('\n')}
</tbody></table>`;

// One row of dots per line: 28 of 32 filled.
export const tally = (c) => `<ul class="tally ${c.cols > 30 ? 'many' : ''}">${c.rows.map(([name, n, of]) => `<li><p>${esc(name)} <b>${n} <small>of ${of}</small></b></p>${pips(n, of, c.cols)}</li>`).join('')}</ul>`;

// Better or worse than a starting point: solid to the right, dotted to the left.
export const versus = (c) => `<div class="versus">${c.panels.map(([name, base, rows]) => `<table style="--base:${pos(base, c)}"><caption>${esc(name)} <span>plain prompt: ${base.toFixed(3)}</span></caption><thead class="sr"><tr><th>Added to the prompt</th><th>Score</th></tr></thead><tbody>
${rows.map(([t, v], i) => `<tr class="${v > base ? 'up' : 'down'}" style="--v:${pos(v, c)};--lo:${pos(Math.min(v, base), c)};--hi:${pos(Math.max(v, base), c)};--i:${i}"><th scope="row">${esc(t)}</th><td><i aria-hidden="true"></i><b>${v.toFixed(3)}</b></td></tr>`).join('\n')}
</tbody></table>`).join('')}</div>`;

// Before and after, on one scale.
export const pairs = (c) => fig(c, `<table class="pairs"><thead class="sr"><tr><th>What</th><th>Before</th><th>After</th></tr></thead><tbody>
${c.rows.map(([name, a, b, ta, tb], i) => `<tr style="--a:${a / c.max};--b:${b / c.max};--i:${i}"><th scope="row">${esc(name)}</th><td class="was"><i aria-hidden="true"></i><b>${ta}</b></td><td class="is"><i aria-hidden="true"></i><b>${tb}</b></td></tr>`).join('\n')}
</tbody></table>`, 'wide');

export const waffle = (c) => `<div class="waffle g">${fig(c, `<div class="two">${c.rows.map(([name, n]) => `<div>${pips(n, 100, 10)}<p><b>${n}</b> ${esc(name)}</p></div>`).join('')}</div>`)}
<div class="side"><h4>${esc(c.side.title)}</h4><ol>${c.side.l.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="with">${esc(c.side.s)}</p></div></div>`;

export const number = (c) => `<div class="same"><p><span>${c.from[0]}</span><b>${c.from[1]}</b></p><p><span>${c.to[0]}</span><b>${c.to[1].replace('49.4', '49.4<wbr><em>')}</em></b></p></div>`;

export const days = (c) => {
  const pct = ([, n, l]) => (l / n) * 100;
  const f = (v) => (v < 1 ? v.toFixed(2) : v.toFixed(0)) + '%';
  return fig(c, `
<div class="cols" style="--split:${c.split};--all:${c.days.length}" aria-hidden="true">
${c.days.map((d, i) => `<div class="${d[0] > c.split ? 'late' : ''}" style="--v:${(pct(d) / 75).toFixed(4)};--i:${i}" data-tip="${d[0]} September: ${d[2].toLocaleString('en-CA')} of ${d[1].toLocaleString('en-CA')} payments, ${f(pct(d))}"><i></i><span>${d[0]}</span></div>`).join('')}
<p class="l1">${c.labels[0]}</p><p class="l2">${c.labels[1]}</p></div>
<table class="sr"><caption>${c.title}</caption><thead><tr><th>Day</th><th>Payments</th><th>Laundering</th><th>Share</th></tr></thead><tbody>${c.days.map((d) => `<tr><td>${d[0]} September</td><td>${d[1]}</td><td>${d[2]}</td><td>${f(pct(d))}</td></tr>`).join('')}</tbody></table>`, 'days');
};

const inFig = { bars: (c) => fig(c, bars(c)), days, pairs, waffle };
export const figure = (c) => inFig[c.type](c); // a chart with its own title
export const plain = { bars, dumbbell, dots, tally, versus, number }; // a chart inside a result card
