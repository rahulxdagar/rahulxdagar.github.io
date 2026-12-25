// Every number comes from github.com/rahulxdagar/verify-before-you-link:
// results/README.md and LiSSA-RATLR-V2/lissa/results-local/rq1-laptop/rq1-report.md
export default {
  id: 'verify',
  name: 'Verify Before You Link',
  lines: ['Verify Before', 'You Link'], // two lines on a phone
  tone: 'dark',
  fit: 0.116,
  fitPhone: 0.194,
  when: 'University of Ottawa, fall 2026',
  by: 'With Prabhjot Singh',
  tags: ['local language models', 'research', 'software engineering', 'honest tests'],

  question: 'Can a free AI on my laptop replace GPT-4o?',
  answer: 'Almost: 0.346 against 0.356 on the same test, with the same prompt.',
  teaser: 'With Prabhjot Singh',

  lead: 'Software starts as a list of requirements. Later, nobody remembers which code belongs to which one. GPT-4o can find the links. We asked if a free model on a laptop can do it too.',
  short: [
    ['yes', 'A free model, same prompt', 'Almost as good as GPT-4o.'],
    ['yes', 'Showing it a few examples', 'The best help for Qwen.'],
    ['no', 'Making it prove its answers', 'It lost good links together with the bad ones.'],
  ],

  data: {
    title: 'Three projects where we know the right links.',
    facts: [
      ['256', 'requirements in three projects'],
      ['20,480', 'answers from two free models'],
      ['$0', 'in API costs, because the models ran on my laptop'],
    ],
    text: [
      'For each requirement, a search picks the 20 code files that look closest. Then the model answers one question per file: does this code belong to it?',
      'The score goes from 0 to 1. It is high only if the links are right and few are missing.',
    ],
    chart: {
      type: 'bars', title: 'Same question, same prompt', note: 'Average F1 score over the three projects', max: 0.4, digits: 3,
      rows: [['GPT-4o, paid', 0.356, null, 'base'], ['Qwen2.5-Coder 14B, free', 0.346, null, 'ours'], ['Llama 3.1 8B, free', 0.265, null, 'ours']],
    },
  },

  flow: {
    title: 'How it works',
    items: [
      ['A requirement', 'One sentence about what the software must do.'],
      ['Search', 'Find the 20 code files that look closest.'],
      ['Ask the model', 'Does this file belong to it? Yes or no, and why?'],
      ['Check the proof', 'Split the “why” into small claims. Keep the link only if the code backs them up.', 'My part'],
    ],
  },

  results: [
    {
      type: 'versus', size: 'full', title: 'What helps the model?',
      note: 'F1 score on 205 requirements we kept aside for the test. The dotted line is the plain prompt.',
      min: 0.12, max: 0.36,
      panels: [
        ['Qwen2.5-Coder 14B', 0.249, [['Explain what a link is', 0.199], ['Add a summary of the code', 0.22], ['Describe the project', 0.213], ['Show a few examples', 0.322]]],
        ['Llama 3.1 8B', 0.26, [['Explain what a link is', 0.313], ['Add a summary of the code', 0.257], ['Describe the project', 0.254], ['Show a few examples', 0.158]]],
      ],
      after: 'What helps one model can hurt another. Examples made Qwen much better and Llama much worse.',
    },
    {
      type: 'dumbbell', size: 'half', title: 'Does proof help?', big: ['No.', 'Asking for proof made both models worse'],
      note: 'F1 score with the best prompt of each model, on the same 205 requirements.', min: 0.2, max: 0.36, digits: 3,
      ticks: [[0.2, '0.20'], [0.28, '0.28'], [0.36, '0.36']], legend: ['Without the check', 'With the check'],
      rows: [['Qwen2.5-Coder 14B', 0.322, 0.279], ['Llama 3.1 8B', 0.312, 0.28]],
    },
    {
      type: 'tally', size: 'half', title: 'Why were good links lost?', big: ['28 of 32', 'failed at the simplest step'],
      note: '100 mistakes, each one read twice. The two readings agreed on 95.', cols: 16,
      rows: [['Named something the file doesn’t declare', 28, 32], ['Any other reason', 4, 32]],
      after: 'The model hardly ever made names up. It just named things our check wasn’t looking for.',
    },
  ],

  found: {
    title: 'What we found',
    text: 'A free model on a laptop gets almost as far as GPT-4o. Asking it to prove every answer made it worse, not better.',
    lists: [
      ['My part', ['The check that splits an answer into small claims and tests each one against the code']],
      ['Be careful', ['Older methods without a chat model still score a bit higher here, up to 0.398', 'Some “wrong” links may be right: about 12 of 68']],
      ['On a laptop', ['About 2 minutes per requirement', 'Up to 4.5 minutes with the check']],
      ['Built with', ['Java, Python, Ollama', 'Qwen2.5-Coder, Llama 3.1, bge-m3']],
    ],
  },
  links: [['See the code', 'https://github.com/rahulxdagar/verify-before-you-link', 'solid']],
};
