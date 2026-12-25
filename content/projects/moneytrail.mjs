// Every number comes from github.com/rahulxdagar/moneytrail:
// README.md, docs/report.md, docs/risk_model_results.md, docs/agent_development.md, results/risk_model.json
// and notebooks/01_data_exploration.ipynb. The payments per day were counted in the project's own database;
// they add up to the notebook's totals (5,078,345 payments, 5,177 laundering, 1,108 and 655 after 10 September).

export default {
  id: 'moneytrail',
  name: 'MoneyTrail',
  tone: 'sun',
  fit: 0.228, // size of the name, as a share of the page width
  when: 'Own project, December 2026',
  tags: ['machine learning', 'AI agent', 'data pipeline', 'honest tests'],

  // Used on the front screen and in the project list.
  question: 'Can AI help catch dirty money?',
  answer: 'Machine learning: yes. An AI agent: as a helper, not as the judge.',
  teaser: 'Tested on 5 million payments',

  lead: 'Banks get far more money laundering alerts than people can check. So I built an AI to help, and then tested if it really does.',
  short: [
    ['yes', 'Machine learning', 'It sorts the alerts much better.'],
    ['yes', 'An AI agent as a helper', 'It follows the money and writes a clear report.'],
    ['no', 'An AI agent as the judge', "It doesn't decide better than plain machine learning."],
  ],

  data: {
    title: 'The data had a trap in it.',
    facts: [
      ['5,078,345', 'payments, made up by an IBM simulator'],
      ['518,581', 'accounts'],
      ['1 in 981', 'payments is laundering'],
    ],
    text: [
      'After 10 September, normal payments stop but the dirty ones keep going. A rule that only looks at the date scores 48 out of 100, and it detects nothing.',
      'So my main result uses 9 and 10 September only. I also found that the order of the rows gave part of the answer away, and built new IDs that give no hint.',
    ],
    chart: {
      type: 'days', title: 'How much of each day is laundering',
      note: 'Share of all payments that day, 1 to 18 September',
      split: 10,
      labels: ['Normal days: about 0.1%', 'After 10 September: 59%'],
      // day, payments, laundering
      days: [
        [1, 1114921, 322], [2, 754449, 408], [3, 207382, 391], [4, 207430, 407], [5, 482650, 471], [6, 482089, 531],
        [7, 482751, 497], [8, 482773, 539], [9, 654467, 514], [10, 208325, 442], [11, 396, 232], [12, 281, 170],
        [13, 184, 106], [14, 121, 70], [15, 46, 28], [16, 46, 26], [17, 23, 15], [18, 11, 8],
      ],
    },
  },

  steps: [
    ['5 million payments', 'I load them into DuckDB and build clean tables with dbt. Tests fail if an answer ever leaks into the tables the models see.', 'About 1 in 1,000 is dirty. They all look the same.'],
    ['A model raises alerts', 'XGBoost looks at 60 facts per payment. 52 of them are about what both accounts did in the days before.', 'It picks the suspicious ones. About half are false alarms.'],
    ['Old cases sort them', 'A second model learns from 547 alerts of the two days before: how did similar ones turn out?', 'Real cases move up. False alarms move down.'],
    ['An agent follows the money', 'A language model on my laptop uses tools to move from account to account, and searches the warning signs of FINTRAC, Canada’s regulator.', 'One account splits the money. It meets again in another.'],
    ['Code checks the proof', 'Every finding must point to real payments. What still fails after two repairs is removed. Then a person decides.', 'No proof, no finding.'],
  ],

  stepsSet: 'money',
  results: [
    {
      type: 'bars', size: 'half', title: 'Finding dirty payments',
      big: ['3×', 'better once the model also sees what both accounts did before'],
      note: 'F1 score out of 100 on 9 and 10 September, days I used only once. The thin line is the 95% range.',
      max: 60,
      rows: [
        ['Flag one payment type', 1.4, null, 'base'],
        ['Look at the payment only', 14.8, [12.0, 17.7], 'base'],
        ['Look at both accounts too', 47.8, [41.6, 53.0], 'ours'],
      ],
      after: 'On those days, 49% of its alerts are right and it finds 47% of the dirty payments. On the full test period it scores 65, close to published results (63 to 65).',
    },
    {
      type: 'dumbbell', size: 'half', title: 'Sorting the alerts',
      big: ['0.58 → 0.80', 'on the 133 hardest alerts, after learning from closed cases'],
      note: 'AUC: how often a real case ranks above a false alarm. 0.5 is a coin flip, 1 is perfect.',
      min: 0.5,
      max: 1,
      ticks: [[0.5, 'coin flip'], [0.75, '0.75'], [1, 'perfect']],
      legend: ['First score', 'With closed cases'],
      rows: [
        ['All 318 alerts', 0.87, 0.93],
        ['133 hardest alerts', 0.58, 0.8],
      ],
      after: 'I also used that day to choose the design, so these two are probably a bit too good.',
    },
    {
      type: 'dots', size: 'full', title: 'Who judges best?',
      note: '40 practice cases: 20 real, 20 false alarms. A filled dot is a right decision.',
      heads: ['Real cases passed on', 'False alarms thrown out'],
      of: 20,
      rows: [
        ['First score', 10, 18],
        ['Closed cases', 17, 14],
        ['AI agent', 17, 13],
      ],
      after: 'The agent gets 30 of 40 right. Closed cases alone get 31. When the agent wanted to change the estimate, it was right 6 times out of 19.',
    },
  ],

  shapes: {
    title: 'Dirty money moves in shapes.',
    text: 'The first model caught 167 of the 183 schemes in the full test period. Its blind spot: on 9 and 10 September, 371 dirty payments had no known shape, and it found none of them.',
    items: [
      ['scatter_gather', 'Split and meet', 22, 22],
      ['fan_out', 'One to many', 20, 21],
      ['fan_in', 'Many to one', 18, 19],
      ['gather_scatter', 'Meet and split', 35, 37],
      ['stack', 'Layers', 22, 25],
      ['random', 'Wander', 15, 17],
      ['bipartite', 'Group to group', 17, 20],
      ['cycle', 'Circle', 18, 22],
    ],
  },

  found: {
    title: 'What I found',
    text: "Machine learning makes the difference. The AI agent is good at following the money and explaining it, but it doesn't judge better.",
    lists: [
      ["What didn't help", ['Letting the language model judge', 'Earlier alerts on the same accounts', 'Older closed cases. Recent ones teach more']],
      ['Be careful', ['The payments are made up, not from a real bank', 'The final test of the agent is still to come', 'The check proves that payments exist, not that the conclusion is right']],
      ['What comes next', ['The model decides, the agent explains', 'See how many alerts need no person', 'Try to trick the agent, like a criminal would']],
      ['Built with', ['Python, XGBoost, SHAP, MLflow', 'dbt, DuckDB, pgvector', 'LangGraph, MCP, Ollama, Qwen 3.5 9B']],
    ],
  },

  links: [
    ['Open the visual report', 'https://rahulxdagar.github.io/moneytrail/', 'solid'],
    ['See the code', 'https://github.com/rahulxdagar/moneytrail', 'line'],
  ],
};
