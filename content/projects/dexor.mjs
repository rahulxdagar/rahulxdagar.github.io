// Every number comes from github.com/rahulxdagar/DeXOR-Exp-Reproduction:
// README.md, results/fig7/docker-java8-1cpu/analysis/, results/verify/, results/speed_relative_to_gorilla.csv
export default {
  id: 'dexor',
  name: 'DeXOR',
  tone: 'sun',
  fit: 0.3,
  when: 'University of Ottawa, fall 2026',
  by: 'With Prabhjot Singh',
  tags: ['data compression', 'reproducing a paper', 'benchmarks', 'honest tests'],

  question: 'Does a new research paper hold up?',
  answer: 'The size claim: yes, 123 of 123 results match. The speed claims: not in our test.',
  teaser: 'With Prabhjot Singh',

  lead: 'A new paper promised a way to store numbers in much less space, and fast. We took the authors’ own code and data and ran it again, to see what is true.',
  short: [
    ['yes', 'Smaller', 'All 123 results are the same as in the paper.'],
    ['no', 'Faster', 'None of the 5 speed claims held in our test.'],
    ['no', 'Nothing gets lost', 'Some numbers came back a tiny bit different. We found out why and fixed it.'],
  ],

  data: {
    title: 'Wind, stocks, birds and bitcoin.',
    facts: [
      ['22', 'datasets, from air sensors to map points'],
      ['1.7 million', 'numbers in total'],
      ['123 of 123', 'size results match, to two decimals'],
    ],
    text: [
      'One number normally takes 64 bits. A good method uses far fewer, and still gives you the same number back.',
      'DeXOR is the new method. The others are known methods it wants to beat.',
    ],
    chart: {
      type: 'bars', title: 'Space for one number', note: 'Bits, average over all 22 datasets. Lower is better.', max: 64, digits: 1,
      rows: [['No compression', 64, null, 'base'], ['Chimp', 51.18, null, 'base'], ['Gorilla', 49.09, null, 'base'], ['Elf', 29.72, null, 'base'], ['Elf+', 27.31, null, 'base'], ['DeXOR', 17.82, null, 'ours']],
    },
  },

  results: [
    {
      type: 'dumbbell', size: 'half', title: 'Is it fast?', big: ['0 of 5', 'speed claims held in our test'],
      note: 'Speed compared with Gorilla, a well-known method. Middle result of 10 runs of the authors’ own test program.', min: 0, max: 1.5, digits: 2,
      ticks: [[0, 'stands still'], [1, 'as fast as Gorilla'], [1.5, '1.5×']], legend: ['The paper', 'Our test'],
      rows: [['Making the file small', 1.07, 0.49], ['Reading it back', 1.28, 1.06]],
      after: 'The test program also times the hard disk, and it starts and stops the clock for every single number. That alone can change who wins.',
    },
    {
      type: 'number', size: 'half', title: 'Do you get the same number back?', from: ['In', '49.4'], to: ['Out', '49.400000000000006'],
      note: 'This happened to 1 to 32% of the numbers in each dataset.',
      after: 'We changed one small step in the way it reads numbers back. After that, all 22 datasets came back exactly right, and the files grew by only 0.02%.',
    },
    {
      type: 'tally', size: 'full', title: 'Same result as the paper?', cols: 45,
      note: 'Points in the paper’s second experiment that match ours to two decimals. One dot is one point.',
      rows: [['The five known methods', 270, 270], ['DeXOR', 34, 60]],
      after: 'So the paper’s DeXOR curves probably come from another version of the code than the one the authors shared.',
    },
  ],

  found: {
    title: 'What we found',
    text: 'The files really do get that small. The speed depends on the computer, and on where you put the stopwatch.',
    lists: [
      ['A surprise', ['The test program stops at the first empty cell', 'In 4 datasets it read only 5 to 14% of the data']],
      ['Be careful', ['Our computer isn’t the authors’ computer', 'So we compare the order, not the seconds']],
      ['Anyone can check', ['One script runs everything again, in about 8 minutes on a laptop']],
      ['Built with', ['Java, Python', 'Docker']],
    ],
  },
  links: [['See the code', 'https://github.com/rahulxdagar/DeXOR-Exp-Reproduction', 'solid']],
};
