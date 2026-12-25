// Small drawings and helpers used across the page.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const words = (s) => esc(s).replace(/co-op|GPT-4o/g, '<span class="nb">$&</span>'); // never break these over two lines
export const arrow = '<svg class="arr" viewBox="0 0 22 10" aria-hidden="true"><path d="M0 5h20M16 1l4 4-4 4"/></svg>';

// The mark: an R built from a post, a dial and a leg. The needle is the dial's hand.
export const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="0 0 104 120" aria-hidden="true">
  <g class="m-body"><rect x="2" y="2" width="28" height="116"/><circle cx="64" cy="40" r="38"/></g>
  <path class="m-leg" d="M42 72 72 70 103 118 70 118Z"/>
  <circle class="m-hole" cx="64" cy="40" r="23"/>
  <g class="m-needle"><path d="M60.4 40 64 20l3.6 20Z"/><circle cx="64" cy="40" r="5.4"/></g>
</svg>`;

export const btn = ([label, href, kind = 'line'], extra = '') =>
  `<a class="btn ${kind}" href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}${extra}><span>${esc(label)}</span>${arrow}</a>`;

// Eight ways to move money, drawn as accounts (dots) and payments (dotted lines).
const G = {
  scatter_gather: { n: [[8, 30], [40, 8], [40, 23], [40, 37], [40, 52], [72, 30]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 5], [4, 5]] },
  fan_out: { n: [[10, 30], [70, 6], [70, 22], [70, 38], [70, 54]], e: [[0, 1], [0, 2], [0, 3], [0, 4]] },
  fan_in: { n: [[70, 30], [10, 6], [10, 22], [10, 38], [10, 54]], e: [[1, 0], [2, 0], [3, 0], [4, 0]] },
  gather_scatter: { n: [[40, 30], [8, 8], [8, 30], [8, 52], [72, 8], [72, 30], [72, 52]], e: [[1, 0], [2, 0], [3, 0], [0, 4], [0, 5], [0, 6]] },
  stack: { n: [[8, 16], [8, 44], [40, 16], [40, 44], [72, 16], [72, 44]], e: [[0, 2], [0, 3], [1, 2], [1, 3], [2, 4], [2, 5], [3, 4], [3, 5]] },
  random: { n: [[8, 46], [26, 14], [44, 42], [58, 10], [72, 48]], e: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  bipartite: { n: [[14, 8], [14, 30], [14, 52], [66, 8], [66, 30], [66, 52]], e: [[0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 3]] },
  cycle: { n: [[40, 6], [66, 22], [58, 52], [22, 52], [14, 22]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
};
export const glyph = (k) => `<svg class="glyph" viewBox="0 0 80 60" aria-hidden="true">${G[k].e.map(([a, b]) => `<path d="M${G[k].n[a]} L${G[k].n[b]}"/>`).join('')}${G[k].n.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6"/>`).join('')}</svg>`;
