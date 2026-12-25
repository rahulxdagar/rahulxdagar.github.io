// The words and numbers of the front screen, the menu and the contact details.
// Every number comes from my resume notes.

export const site = {
  url: 'https://rahulxdagar.github.io/',
  title: 'Rahul Dagar | Software, data and AI',
  description:
    "I used to be a software engineer at Shell. Now I'm a Master's student in Applied AI at uOttawa, looking for my first co-op from May 2027.",
};

export const contact = {
  email: 'rrahu095@uottawa.ca',
  phone: '+1 343-336-3029',
  linkedin: 'https://www.linkedin.com/in/rahulxdagar',
  github: 'https://github.com/rahulxdagar',
  resume: 'Rahul_Dagar_Resume.pdf',
};

export const front = {
  hello: "Hey, I'm Rahul Dagar.",
  what: 'Software, data and AI.',
  intro: "I used to be a software engineer at Shell. Now I'm a student at uOttawa, looking for my first co-op.",
  more: "I know how to build and ship. Applied AI is my next step, and I'm here to learn.",
  stamp: ['Free from', 'May 2027'],
  facts: [
    ['Now', "Master's in Computer Science, Applied AI", 'University of Ottawa, with co-op'],
    ['Before', 'Software engineer at Shell', '4 years, 2022 to 2026'],
    ['Next', 'My first co-op or internship', 'From May 2027'],
  ],
  numbers: [
    ['Scale', '150,000+', "sensor tags on Shell's equipment-monitoring platform, across 40+ sites"],
    ['Software', '4 s → 0.2 s', 'to load sensor data, after I reworked the queries and the payload'],
    ['Data', '~35% fewer', 'false alarms with the models I trained, compared with fixed limits'],
    ['AI', '71% → 89%', 'right answers from the agent I built to query sensor data in plain English'],
  ],
};

// ready: false shows the item in the menu, but not as a link yet.
export const menu = [
  { name: 'Shell', href: '#shell', note: 'Four years of software, data and AI.', ready: false },
  { name: 'Projects', href: '#projects', note: 'A question first. Then the numbers.', ready: true },
  { name: 'Experience', href: '#experience', note: "Where I've worked and studied.", ready: false },
  { name: 'Contact', href: '#contact', note: 'The shortest section. My favourite.', ready: true },
];

// Photos by other people. The licence asks for a credit and a note that the photo was changed.
export const credits = [
  { what: 'Ottawa', who: 'Andrevruas', licence: 'CC BY-SA 3.0', href: 'https://commons.wikimedia.org/wiki/File:Ottawa_vista_canada.JPG', terms: 'https://creativecommons.org/licenses/by-sa/3.0/' },
];
