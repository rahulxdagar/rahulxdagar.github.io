// The MoneyTrail report. Every number comes from docs/report.md, docs/risk_model_results.md and results/risk_model.json
// in github.com/rahulxdagar/moneytrail. The moving payments are drawings, not real data.
import { $, $$, wait } from './shared.js';
import { sky } from './sky.js';
import { network } from './money.js';
import { field } from './results.js';
import { tubes } from './lab.js';

const on = (sw) => sw.getAttribute('aria-checked') === 'true';
const toggle = (sw, fn) => sw.addEventListener('click', () => { sw.setAttribute('aria-checked', !on(sw)); fn(); });

/* 1. One payment in a thousand */
function needle() {
  const root = $('#needle'), box = $('.thousand', root), out = $('.say', root), COUNT = 1000;
  box.innerHTML = '<i></i>'.repeat(COUNT);
  const dots = [...box.children]; let bad, tries, over;
  function hide() { dots.forEach((d) => { d.className = ''; }); bad = Math.floor(Math.random() * COUNT); tries = 0; over = false; out.textContent = 'One of these 1,000 payments is dirty. Tap the one you suspect.'; }
  const reveal = (text) => { over = true; dots[bad].className = 'bad'; out.textContent = text; };
  box.addEventListener('click', (e) => {
    const i = dots.indexOf(e.target); if (i < 0 || over) return;
    tries++;
    if (i === bad) return reveal('Wow. That was a one in a thousand guess.');
    dots[i].className = 'fine';
    out.textContent = tries < 3 ? 'That one is fine. They all look the same, right?' : `${tries} checked, ${(1000 - tries).toLocaleString('en-CA')} to go. A bank has millions of these.`;
  });
  $('[data-show]', root).addEventListener('click', () => reveal('There it is. Now picture 5 million payments.'));
  $('[data-again]', root).addEventListener('click', hide);
  hide();
}

/* 2. The shapes */
function shapes() {
  const root = $('#shapes'), net = network($('canvas', root)), out = $('.say', root), big = $('.big', root), bar = $('.meterbar i', root);
  const S = {
    scatter_gather: [22, 22, 'One account splits the money, and the pieces meet again in another account.'],
    gather_scatter: [35, 37, 'Many accounts pay one, and it pays many others.'],
    fan_out: [20, 21, 'One account sends money to many.'],
    fan_in: [18, 19, 'Many accounts send money to one.'],
    cycle: [18, 22, 'The money goes around and comes home.'],
    stack: [22, 25, 'The money moves through layers of accounts.'],
    bipartite: [17, 20, 'A group of accounts pays another group.'],
    random: [15, 17, 'The money wanders from account to account.'],
  };
  const show = () => { const k = $('input:checked', root).value, [a, b, text] = S[k]; net.shape(k); big.innerHTML = `<b>${a}</b> of ${b} found`; bar.style.width = `${(a / b) * 100}%`; out.textContent = text; };
  $$('input', root).forEach((i) => i.addEventListener('change', show)); show();
}

/* 3. Raising alerts */
function alerts() {
  const root = $('#alerts'), sw = $('[role=switch]', root), right = field($('[data-f=right]', root)), found = field($('[data-f=found]', root)), out = $('.say', root);
  const draw = tubes($('.tubes', root), 100, (v) => v.toFixed(1));
  function show() {
    const [p, r] = on(sw) ? [49, 47] : [12, 20];
    right((i) => (i < p ? 'good' : 'miss')); found((i) => (i < r ? 'good' : 'miss'));
    $('[data-n=right]', root).textContent = p; $('[data-n=found]', root).textContent = r;
    draw([['Only the payment', 14.8, !on(sw)], ['Plus the accounts', 47.8, on(sw)]]);
    out.textContent = on(sw) ? 'Looking at what both accounts did in the 3 days before makes the model about three times better.' : 'Looking at one payment alone is not enough. Most alerts are wrong.';
  }
  toggle(sw, show); show();
}

/* 4. Sorting alerts. An AUC of 0.93 means: take one real case and one false alarm, and the real one ranks higher 93 times out of 100. */
function sorting() {
  const root = $('#sorting'), sw = $('[role=switch]', root), balls = field($('.balls', root)), big = $('.big', root), out = $('.say', root);
  const V = { all: [87, 93], weak: [58, 80] };
  function show() {
    const k = $('input:checked', root).value, [a, b] = V[k], n = on(sw) ? b : a;
    balls((i) => (i < a ? 'good' : i < n ? 'good fresh' : 'miss'));
    big.innerHTML = `<b>${n}</b> right out of 100`;
    out.textContent = on(sw) ? `The second model learned from cases that were just closed. ${k === 'weak' ? 'On the hardest alerts it helps the most.' : 'Yellow is what it added.'}` : k === 'weak' ? 'On weak alerts, the first score is only a bit better than flipping a coin (50).' : 'This is the first model on its own.';
  }
  $$('input', root).forEach((i) => i.addEventListener('change', show)); toggle(sw, show); show();
}

/* 5. The agent on 40 practice cases */
function agent() {
  const root = $('#agent'), out = $('.say', root), rows = $$('.cases', root), J = { score: [10, 18, 'The first score alone misses half of the real cases.'], closed: [17, 14, 'Learning from closed cases finds 17 of 20. No language model needed.'], agent: [17, 13, 'The AI agent does about the same. It explains well, but it does not judge better.'] };
  rows.forEach((r) => { r.innerHTML = [...Array(20)].map((_, i) => `<i style="--d:${(i * 7) % 11}"></i>`).join(''); });
  let run = 0;
  async function show() {
    const me = ++run, [a, b, text] = J[$('input:checked', root).value];
    rows.forEach((r) => [...r.children].forEach((c) => { c.className = ''; }));
    await wait(420); if (me !== run) return;
    [a, b].forEach((n, k) => { [...rows[k].children].forEach((c, i) => { c.className = i < n ? 'ok' : 'no'; }); $('b', rows[k].previousElementSibling).textContent = `${n} of 20`; });
    out.textContent = text;
  }
  $$('input', root).forEach((i) => i.addEventListener('change', show)); show();
}

/* 6. Three smaller findings, drawn as rows of marks */
function marks() {
  $$('[data-marks]').forEach((el) => { const [n, of] = el.dataset.marks.split('/').map(Number); el.innerHTML = [...Array(of)].map((_, i) => `<i class="${i < n ? 'ok' : 'no'}"></i>`).join(''); });
}
for (const start of [sky, needle, shapes, alerts, sorting, agent, marks]) { try { start(); } catch (err) { console.error(start.name, err); } }
