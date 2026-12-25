// Charts as plain HTML. Dotted = before or baseline, solid = after or ours.
import { esc } from './parts.mjs';

export const bars = (c) => `<table class="bars" style="--n:${c.rows.length}">
<thead class="sr"><tr><th>Model</th><th>Score</th></tr></thead><tbody>
${c.rows.map(([name, v, ci, kind], i) => `<tr class="${kind}" style="--v:${v / c.max};--i:${i}"><th scope="row">${esc(name)}</th><td><span class="track" aria-hidden="true"><i></i>${ci ? `<u style="--a:${ci[0] / c.max};--b:${ci[1] / c.max}"></u>` : ''}</span><b style="--at:${(ci ? ci[1] : v) / c.max}">${v.toFixed(1)}${ci ? `<span class="sr"> (95% range ${ci[0].toFixed(1)} to ${ci[1].toFixed(1)})</span>` : ''}</b></td></tr>`).join('\n')}
</tbody></table>`;

const pos = (v, c) => (v - c.min) / (c.max - c.min);
export const dumbbell = (c) => `<div class="legend" aria-hidden="true"><span><i class="o"></i>${c.legend[0]}</span><span><i class="s"></i>${c.legend[1]}</span></div>
<table class="dumb"><thead class="sr"><tr><th>Alerts</th><th>${c.legend[0]}</th><th>${c.legend[1]}</th></tr></thead><tbody>
${c.rows.map(([name, a, b], i) => `<tr style="--a:${pos(a, c)};--b:${pos(b, c)};--i:${i}"><th scope="row">${esc(name)}</th><td class="from"><b>${a.toFixed(2)}</b></td><td class="to"><b>${b.toFixed(2)}</b></td></tr>`).join('\n')}
</tbody></table>
<div class="axis" aria-hidden="true">${c.ticks.map(([v, t]) => `<span style="--x:${pos(v, c)}">${t}</span>`).join('')}</div>`;

export const dots = (c) => `<table class="dots"><thead><tr><th class="sr">Judge</th>${c.heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>
${c.rows.map(([name, ...v]) => `<tr><th scope="row">${esc(name)}</th>${v.map((n, k) => `<td data-h="${c.heads[k]}"><span class="pips" aria-hidden="true">${Array.from({ length: c.of }, (_, i) => `<i${i < n ? ' class="on"' : ''} style="--i:${i}"></i>`).join('')}</span><b>${n}<small> of ${c.of}</small></b></td>`).join('')}</tr>`).join('\n')}
</tbody></table>`;

export const days = (c) => {
  const pct = ([, n, l]) => (l / n) * 100;
  const f = (v) => (v < 1 ? v.toFixed(2) : v.toFixed(0)) + '%';
  return `<figure class="days"><figcaption><b>${c.title}</b><span>${c.note}</span></figcaption>
<div class="cols" style="--split:${c.split};--all:${c.days.length}" aria-hidden="true">
${c.days.map((d, i) => `<div class="${d[0] > c.split ? 'late' : ''}" style="--v:${(pct(d) / 75).toFixed(4)};--i:${i}" data-tip="${d[0]} September: ${d[2].toLocaleString('en-CA')} of ${d[1].toLocaleString('en-CA')} payments, ${f(pct(d))}"><i></i><span>${d[0]}</span></div>`).join('')}
<p class="l1">${c.labels[0]}</p><p class="l2">${c.labels[1]}</p></div>
<table class="sr"><caption>${c.title}</caption><thead><tr><th>Day</th><th>Payments</th><th>Laundering</th><th>Share</th></tr></thead><tbody>${c.days.map((d) => `<tr><td>${d[0]} September</td><td>${d[1]}</td><td>${d[2]}</td><td>${f(pct(d))}</td></tr>`).join('')}</tbody></table></figure>`;
};
