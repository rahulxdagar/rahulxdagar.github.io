// About me: the route so far, and what I can help with.
export const about = {
  title: 'Four years building. Now back to learning.',
  lead: 'At Shell I built software, data pipelines and AI for equipment that has to keep running. Now I’m at uOttawa to go deeper into AI.',
  text: 'You get someone who has shipped real software and still asks a lot of questions. I’m new to applied AI as a field, and that’s the fun part.',
  facts: [
    ['Speaks', 'English, and beginner French'],
    ['Likes', 'Systems you can rely on, tools that help other engineers, and markets and trading'],
  ],

  route: [
    { img: 'vellore', alt: 'Vellore fort and hills at dusk', years: '2018 to 2022', place: 'Vellore, India', what: 'B.Tech in Computer Science at VIT. I finished with a CGPA of 9.45 out of 10.' },
    { img: 'bangalore', alt: 'Vidhana Soudha in Bangalore', years: '2022 to 2026', place: 'Bangalore, India', what: 'Software engineer at Shell. Four years of software, data and AI, and three service awards.' },
    { img: 'tabaret', alt: 'Tabaret Hall at the University of Ottawa', years: '2026 to 2028', place: 'Ottawa, Canada', what: 'Master’s in Computer Science at uOttawa, in Applied AI, with co-op.' },
  ],
  next: { years: 'next stop', place: 'Your team?', what: 'My first co-op or internship.' },

  help: {
    title: 'What I can help you with',
    items: [
      { k: 'Software', h: 'I build the whole thing.', l: ['Web apps, from the screen to the database', 'APIs that answer fast', 'Tests, builds and releases that run by themselves'], n: '4 s → 0.2 s', t: 'to load sensor data at Shell' },
      { k: 'Data', h: 'I get data into shape.', l: ['Pipelines that clean and move data at scale', 'Checks that catch missing or wrong data', 'Reports that people really use'], n: '150,000+', t: 'sensor tags on the platform I worked on' },
      { k: 'AI', h: 'I build it, then I test it.', l: ['Agents that work with your own data and tools', 'Models that notice when something isn’t normal', 'Tests that show how often the AI is right'], n: '71% → 89%', t: 'right answers from my data agent' },
      { k: 'Learning', h: 'I’m not done yet.', l: ['Fall 2026: machine learning, data management, language models for software', 'Winter 2027: deep learning and reinforcement learning, natural language processing, AI ethics'], n: '20 courses', t: 'finished next to work and school' },
    ],
  },
  best: ['What I’m best at?', 'Making things, and then checking if they really work.'],
};
