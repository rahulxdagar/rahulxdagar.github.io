// The MoneyTrail report: things to tap. The moving payments are drawings, not real data.
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const value = (name) => $(`input[name=${name}]:checked`).value;
  const onPick = (name, show) => { $$(`input[name=${name}]`).forEach((i) => i.addEventListener('change', show)); show(); };

  /* 1. One payment in a thousand */
  const needle = () => {
    const root = $('#needle'), box = $('.thousand', root), out = $('.talk', root);
    box.innerHTML = '<i></i>'.repeat(1000);
    const cells = [...box.children];
    let bad, tries, over;
    const hide = () => { cells.forEach((c) => { c.className = ''; }); bad = Math.floor(Math.random() * 1000); tries = 0; over = false; out.textContent = 'One of these 1,000 payments is dirty. Tap the one you suspect.'; };
    const reveal = (text) => { over = true; cells[bad].className = 'bad'; out.textContent = text; };
    box.addEventListener('click', (e) => {
      const i = cells.indexOf(e.target);
      if (i < 0 || over) return;
      tries++;
      if (i === bad) return reveal('Wow. That was a one in a thousand guess.');
      cells[i].className = 'fine';
      out.textContent = tries < 3 ? 'That one is fine. They all look the same, right?' : `${tries} checked, ${(1000 - tries).toLocaleString('en-CA')} to go. A bank has millions of these.`;
    });
    $('[data-show]', root).addEventListener('click', () => reveal('There it is. Now picture 5 million payments.'));
    $('[data-again]', root).addEventListener('click', hide);
    hide();
  };

  /* 2. The shapes. x and y run from 0 to 1. */
  const S = {
    scatter_gather: [22, 22, 'One account splits the money, and the pieces meet again in another account.', [[.05, .5], [.5, .06], [.5, .35], [.5, .65], [.5, .94], [.95, .5]], [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 5], [4, 5]]],
    gather_scatter: [35, 37, 'Many accounts pay one, and it pays many others.', [[.05, .12], [.05, .5], [.05, .88], [.5, .5], [.95, .12], [.95, .5], [.95, .88]], [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [3, 6]]],
    fan_out: [20, 21, 'One account sends money to many.', [[.08, .5], [.9, .06], [.93, .28], [.95, .5], [.93, .72], [.9, .94]], [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]],
    fan_in: [18, 19, 'Many accounts send money to one.', [[.92, .5], [.1, .06], [.07, .28], [.05, .5], [.07, .72], [.1, .94]], [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]]],
    cycle: [18, 22, 'The money goes around and comes home.', [[.5, .06], [.9, .36], [.76, .92], [.24, .92], [.1, .36]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]],
    stack: [22, 25, 'The money moves through layers of accounts.', [[.05, .22], [.05, .78], [.5, .08], [.5, .5], [.5, .92], [.95, .22], [.95, .78]], [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6]]],
    bipartite: [17, 20, 'A group of accounts pays another group.', [[.12, .1], [.12, .5], [.12, .9], [.88, .1], [.88, .5], [.88, .9]], [[0, 3], [0, 4], [1, 3], [1, 5], [2, 4], [2, 5]]],
    random: [15, 17, 'The money wanders from account to account.', [[.05, .3], [.3, .86], [.44, .1], [.64, .64], [.8, .14], [.95, .86]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]],
  };
  const shapes = () => {
    const root = $('#shapes'), cv = $('canvas', root), c = cv.getContext('2d'), M = 40;
    let W = 0, H = 0, key = 'scatter_gather', clock = 0, grow = 1, live = false, last = 0;
    const draw = () => {
      if (!W) return;
      const [, , , n, e] = S[key], at = ([x, y]) => [M + x * (W - 2 * M), M + y * (H - 2 * M)];
      c.clearRect(0, 0, W, H);
      c.strokeStyle = '#f0c469'; c.lineWidth = 2; c.setLineDash([3, 5]);
      e.forEach(([a, b]) => { const p = at(n[a]), q = at(n[b]); c.beginPath(); c.moveTo(...p); c.lineTo(p[0] + (q[0] - p[0]) * grow, p[1] + (q[1] - p[1]) * grow); c.stroke(); });
      c.setLineDash([]); c.fillStyle = '#ff6a4d';
      if (grow === 1) e.forEach(([a, b], i) => { for (let k = 0; k < 3; k++) { const t = (clock * 0.3 + k / 3 + i * 0.11) % 1, p = at(n[a]), q = at(n[b]); c.fillRect(p[0] + (q[0] - p[0]) * t - 5, p[1] + (q[1] - p[1]) * t - 5, 10, 10); } });
      c.fillStyle = '#f0c469';
      n.forEach((p) => { const [x, y] = at(p); c.beginPath(); c.arc(x, y, Math.min(18, W / 24), 0, 7); c.fill(); });
    };
    const loop = (t) => { if (!live) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; clock += dt; grow = Math.min(1, grow + dt * 2.4); draw(); requestAnimationFrame(loop); };
    new ResizeObserver(() => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); draw(); }).observe(cv);
    if (!calm) new IntersectionObserver(([e]) => { const was = live; live = e.isIntersecting; if (live && !was) { last = performance.now(); requestAnimationFrame(loop); } }).observe(cv);
    onPick('shape', () => {
      key = value('shape');
      const [a, b, text] = S[key];
      grow = calm ? 1 : 0;
      $('[data-found]', root).innerHTML = `${a} <small>of ${b} found</small>`;
      $('.meter i', root).style.width = `${(a / b) * 100}%`;
      $('.talk', root).textContent = text;
      draw();
    });
  };

  /* 3 and 4. A hundred dots each */
  const field = (name) => {
    const box = $(`[data-f=${name}]`), n = $(`[data-n=${name}]`);
    box.innerHTML = Array.from({ length: 100 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
    return (v, before = v) => { n.textContent = v; [...box.children].forEach((d, i) => { d.className = i < before ? 'on' : i < v ? 'new' : ''; }); };
  };
  const alerts = () => {
    const right = field('right'), found = field('found'), out = $('#alerts .talk');
    onPick('look', () => {
      const both = value('look') === 'both';
      right(both ? 49 : 12); found(both ? 47 : 20);
      out.textContent = both ? 'Looking at what both accounts did in the 3 days before makes the model about three times better.' : 'Looking at one payment alone is not enough. Most alerts are wrong.';
    });
  };
  // An AUC of 0.93 means: take one real case and one false alarm, and the real one ranks higher 93 times out of 100.
  const sorting = () => {
    const all = field('all'), hard = field('hard'), out = $('#sorting .talk');
    onPick('sort', () => {
      const closed = value('sort') === 'closed';
      all(closed ? 93 : 87, 87); hard(closed ? 80 : 58, 58);
      out.textContent = closed ? 'The second model learned from cases that were just closed. White is what it added. It helps the most on the hardest alerts.' : 'This is the first model on its own. On the hardest alerts it is only a bit better than flipping a coin (50).';
    });
  };

  /* 5. The agent on 40 practice cases */
  const agent = () => {
    const root = $('#agent'), out = $('.talk', root), rows = $$('.cases', root);
    const J = { score: [10, 18, 'The first score alone misses half of the real cases.'], closed: [17, 14, 'Learning from closed cases finds 17 of 20. No language model needed.'], agent: [17, 13, 'The AI agent does about the same. It explains well, but it does not judge better.'] };
    rows.forEach((r) => { r.innerHTML = Array.from({ length: 20 }, (_, i) => `<i style="--i:${i}"></i>`).join(''); });
    onPick('judge', () => {
      const [a, b, text] = J[value('judge')];
      [a, b].forEach((n, k) => { [...rows[k].children].forEach((c, i) => { c.className = i < n ? 'ok' : 'no'; }); $('b', rows[k].previousElementSibling).textContent = `${n} of 20`; });
      out.textContent = text;
    });
  };
  for (const f of [needle, shapes, alerts, sorting, agent]) { try { f(); } catch (e) { console.error(f.name, e); } }
}
