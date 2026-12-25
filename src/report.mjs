// The MoneyTrail report, at /moneytrail/. Every number comes from docs/report.md, docs/risk_model_results.md
// and results/risk_model.json in github.com/rahulxdagar/moneytrail.
import { site } from '../content/site.mjs';
import { esc, mark, btn } from './parts.mjs';
import { bars } from './charts.mjs';

const REPO = 'https://github.com/rahulxdagar/moneytrail';
const li = (l) => l.map((x) => `<li>${esc(x)}</li>`).join('');
const pick = (name, legend, items) => `<fieldset class="pick toy"><legend class="sr">${legend}</legend>${items.map(([v, t], i) => `<label><input type="radio" name="${name}" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>`;
const head = (id, title, text = '') => `<h2 class="r-h rv" id="${id}-h">${title}</h2>${text ? `<p class="r-t">${text}</p>` : ''}`;
const dots = (n, name) => `<div class="hund toy"><p class="n"><b data-n="${name}"></b></p><p>${n}</p><div class="field" data-f="${name}" aria-hidden="true"></div></div>`;

const short = [
  ['yes', 'Machine learning', 'It sorts the alerts much better.'],
  ['yes', 'An AI agent as a helper', 'It follows the money and writes a clear report.'],
  ['no', 'An AI agent as the judge', "It doesn't decide better than plain machine learning."],
];
const how = [['5 million payments', 'Made up by an IBM simulator'], ['A model raises alerts', 'Machine learning'], ['Old cases sort them', 'Machine learning'], ['An agent investigates', 'Language model'], ['Code checks the proof', 'Plain code'], ['A person decides', 'Always']];
const shapes = [['scatter_gather', 'Split and meet'], ['gather_scatter', 'Meet and split'], ['fan_out', 'One to many'], ['fan_in', 'Many to one'], ['cycle', 'Circle'], ['stack', 'Layers'], ['bipartite', 'Group to group'], ['random', 'Wander']];
const found = [
  [6, 19, 'When the language model wanted to change the estimate, it was right only 6 times.'],
  [40, 40, 'It wrote a readable report for every case, in about 55 seconds each. It named the right scheme in 10 of 20 real cases.'],
  [13, 16, 'Searching the official warning signs by meaning found the right one 13 times. Searching by keyword found 8.'],
];
const lists = [
  ["Didn't help", ['Letting the language model judge', 'Earlier alerts on the same accounts', 'Older closed cases. Recent ones teach more', 'Adding loops and shapes to the first model']],
  ['Be careful', ['The data is made up', 'The estimate may be too high on the test days', 'Cases close very fast here. A real bank may need weeks', 'The proof check shows that payments exist, not that the conclusion is right']],
  ['Next', ['Let the model decide and the agent explain', 'See how many alerts need no person at all', 'Try to trick the agent, like a criminal would', 'Run the final test, once']],
];
const tech = [
  ['Gradient boosted trees (XGBoost)', 'The model that raises alerts, and the one that learns from closed cases'],
  ['Features from the payment network', '52 facts about what both accounts did in the 24 and 72 hours before a payment, on top of 8 about the payment itself'],
  ['Rare events', 'About 1 in 1,000 payments is laundering, so the model is judged by F1 and average precision, never by accuracy'],
  ['Random search', '16 settings per feature set, chosen on the validation days and tracked in MLflow'],
  ['Graph algorithms', 'Shortest loops, and several routes that start or end at the same account'],
  ['SHAP values', 'Show which facts moved a score. The agent gets them in plain words'],
  ['Splitting by time', 'Every model learns only from days before the ones it is judged on'],
  ['Bootstrap intervals', 'Show how sure a result is. Payments of one scheme are kept together'],
  ['Qwen 3.5, 9B, in Ollama', 'Chooses what to look at, follows the money with tools, names the scheme and writes the report'],
  ['bge-m3', "Lets the agent search the warning signs of FINTRAC, Canada's regulator, by meaning"],
  ['LangGraph and MCP', "The agent, and a tool server that is fixed to one alert, so it can't look at other alerts or past the time of the investigation"],
];

export const report = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MoneyTrail: can AI help catch dirty money? | Rahul Dagar</title>
<meta name="description" content="An interactive report. Can an AI agent sort money laundering alerts better than plain machine learning? Tap, switch and see the results.">
<meta name="theme-color" content="#f0c469">
<link rel="canonical" href="${site.url}moneytrail/">
<meta property="og:type" content="article">
<meta property="og:url" content="${site.url}moneytrail/">
<meta property="og:title" content="Can AI help catch dirty money?">
<meta property="og:description" content="An interactive report by Rahul Dagar.">
<meta property="og:image" content="${site.url}img/social-moneytrail.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../img/mark.svg" type="image/svg+xml">
<link rel="preload" href="../fonts/ApfelGrotezk-Fett.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../style.css">
<link rel="stylesheet" href="report.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="report">
<a class="skip" href="#main">Skip to content</a>
<header class="bar" data-tone="sun">
  <a class="logo" href="../" aria-label="Rahul Dagar, front page">${mark()}</a>
  <nav class="r-nav" aria-label="Sections"><a href="#shapes">Shapes</a><a href="#alerts">Alerts</a><a href="#agent">The agent</a><a href="#limits">Limits</a></nav>
  <a class="menu-btn" href="../#moneytrail">Back</a>
</header>
<main id="main">
<section class="sec sun r-top" aria-labelledby="top-h">
  <p class="lab">[ MoneyTrail, the visual report ]</p>
  <h1 class="huge" id="top-h">Can AI help catch dirty money?</h1>
  <div class="g p-lead">
    <div class="say-box"><p class="say">Banks get far more alerts than people can check. I built an AI to help, then tested if it really does.</p></div>
    <div class="short"><h2 class="lab">[ short answer ]</h2><dl>${short.map(([v, k, t]) => `<div class="${v}"><dt><span>${v}</span>${k}</dt><dd>${t}</dd></div>`).join('')}</dl></div>
  </div>
  <p class="note">All payments here are made up by an IBM simulator, so this doesn't show how it would do at a real bank. The final test of the agent is still to come. Last update: 24 December 2026.</p>
</section>

<section class="sec dark" id="needle" aria-labelledby="needle-h">
  ${head('needle', 'Find the dirty payment')}
  <div class="g toy">
    <div class="r-side"><p class="talk" role="status"></p><div class="acts"><button class="btn solid" type="button" data-show><span>Show me</span></button><button class="btn" type="button" data-again><span>Hide it again</span></button></div></div>
    <div class="thousand" aria-hidden="true"></div>
  </div>
  <noscript><p class="r-t">About 1 in 1,000 of the 5 million payments is laundering.</p></noscript>
</section>

<section class="sec sun p-flow r-how" id="how" aria-labelledby="how-h">
  ${head('how', 'How MoneyTrail works')}
  <ol class="g reel" tabindex="0" aria-label="How it works, step by step">${how.map(([t, d], i) => `<li><b class="no">${i + 1}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</section>

<section class="sec dark" id="shapes" aria-labelledby="shapes-h">
  ${head('shapes', 'Dirty money moves in shapes', 'The model found 167 of the 183 schemes in the test. Pick one and watch it move.')}
  <div class="g">
    <div class="r-side">${pick('shape', 'Shape', shapes)}</div>
    <div class="view toy"><canvas role="img" aria-label="Money moving between accounts in the chosen shape"></canvas><p class="tiny">A drawing, not real data</p></div>
    <div class="r-end"><div class="toy"><p class="n"><b data-found></b></p><p class="meter" aria-hidden="true"><i></i></p><p class="talk" role="status"></p></div>
      <p class="blind">There is a blind spot. On the two main test days, 371 dirty payments had no known shape, and the model found none of them.</p></div>
  </div>
</section>

<section class="sec sun" id="alerts" aria-labelledby="alerts-h">
  ${head('alerts', 'Step 1: raise the alarm', 'One payment tells you little. Its history tells you a lot.')}
  <div class="g">
    <div class="r-side toy">${pick('look', 'What the model looks at', [['one', 'Only the payment'], ['both', 'Both accounts too']])}<p class="talk" role="status"></p></div>
    ${dots('of 100 alerts are right', 'right')}
    ${dots('of 100 dirty payments are found', 'found')}
    <div class="r-bars fig"><h3>Both questions in one score</h3>${bars({ max: 60, rows: [['Only the payment', 14.8, [12.0, 17.7], 'base'], ['Both accounts too', 47.8, [41.6, 53.0], 'ours']] })}<p class="note">F1 score out of 100. The thin line is the 95% range.</p></div>
  </div>
  <ul class="g exact">${li(['9 and 10 September were used once for testing: 14.8 (12.0 to 17.7) and 47.8 (41.6 to 53.0).', 'On the full test period it is 23.4 and 65.3. That looks better mostly because of a flaw in the data: after 10 September almost only laundering is left.', '65.3 is close to published results on this data (63 to 65), though the setup is not identical.'])}</ul>
</section>

<section class="sec dark" id="sorting" aria-labelledby="sorting-h">
  ${head('sorting', 'Step 2: sort the alerts', 'Take one real case and one false alarm. Does the model rank the real one higher?')}
  <div class="g">
    <div class="r-side toy">${pick('sort', 'Which model', [['first', 'First score'], ['closed', 'With closed cases']])}<p class="talk" role="status"></p></div>
    ${dots('of 100 right, all 318 alerts', 'all')}
    ${dots('of 100 right, the 133 hardest alerts', 'hard')}
    <div class="r-exact"><ul>${li(['This measure is called AUC. All alerts: 0.87 to 0.93, a gain of 0.06 (0.03 to 0.09).', 'Hardest alerts: 0.58 to 0.80, a gain of 0.22 (0.12 to 0.32).', 'Measured on 8 September, after learning from the 547 alerts of the two days before.', 'That day was also used to choose the design, so these results are probably a bit too good.'])}</ul></div>
  </div>
</section>

<section class="sec sun" id="agent" aria-labelledby="agent-h">
  ${head('agent', 'Step 3: send in the agent', '40 practice cases: 20 real, 20 false alarms. Who judges best?')}
  <div class="g toy">
    <div class="r-side">${pick('judge', 'Judge', [['score', 'First score'], ['closed', 'Closed cases'], ['agent', 'AI agent']])}<p class="talk" role="status"></p></div>
    <div class="r-cases"><div><p>Real cases caught <b></b></p><div class="cases" aria-hidden="true"></div></div><div><p>False alarms cleared <b></b></p><div class="cases" aria-hidden="true"></div></div></div>
  </div>
  <noscript><p class="r-t">Real cases caught and false alarms cleared, out of 20 each. First score: 10 and 18. Closed cases: 17 and 14. AI agent: 17 and 13.</p></noscript>
  <div class="g three">${found.map(([n, of, t]) => `<article><h3><b>${n}</b> of ${of}</h3><span class="pips" style="--cols:20" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<i${i < n ? ' class="on"' : ''}></i>`).join('')}</span><p>${esc(t)}</p></article>`).join('')}</div>
</section>

<section class="sec dark" id="limits" aria-labelledby="limits-h">
  ${head('limits', "What didn't work, and what's next")}
  <div class="g lists r-lists">${lists.map(([t, l]) => `<div><h3>${t}</h3><ul>${li(l)}</ul></div>`).join('')}</div>
  <h3 class="lab r-lab">[ for the technical reader ]</h3>
  <dl class="g tech">${tech.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
  <div class="acts">${btn(['Read the written report', `${REPO}/blob/main/docs/report.md`, 'solid'])}${btn(['See the code', REPO])}${btn(['Talk to me about it', '../#contact'])}</div>
  <p class="cred">Rahul Dagar, Ottawa, Canada. Data: IBM Transactions for Anti Money Laundering (synthetic).</p>
</section>
</main>
<script src="../main.js" defer></script>
<script src="report.js" defer></script>
</body>
</html>
`;
