// What is true today. The AWS part is written and tested, and not deployed yet.
// When a part goes live, change its words here, take `planned` off its lane, and put in the real cost.
//
// Numbers come from github.com/rahulxdagar/coop-copilot, measured on 29 December 2026: docs/boards.md (sums of the table),
// docs/reading-postings.md, docs/costs.md, README.md, and `coop jobs` with my own profile (44 software jobs: 7 conflicts, 5 to check).
// Tests counted on 30 December 2026: 250 in backend, 70 in web, 10 in infra.
export default {
  id: 'coop',
  name: 'Co-op Copilot',
  lines: ['Co-op', 'Copilot'], // two lines on a phone
  fit: 0.178,
  fitPhone: 0.3,
  when: 'Own project, since December 2026',
  tags: ['full-stack app', 'AWS, serverless', 'proof for every answer', 'made for students'],

  question: 'Which co-ops can I really apply to?',
  answer: '7 of 44 rule me out in writing. It finds them, and shows me the sentence.',
  teaser: 'Full-stack app, built for AWS',

  lead: 'As an international student, I read long job postings to find the one line that rules me out. So I built an app that finds the jobs, and that line, for me.',
  short: [
    ['yes', 'Finds the jobs', 'It checks 40 company job boards and shows me what’s new.'],
    ['yes', 'Reads the small print', 'Every answer comes with the exact words of the posting.'],
    ['next', 'Runs by itself', 'The AWS part is written and tested. Deploying it is my next step.'],
    ['no', 'Applies for me', 'It never does. That part is mine.'],
  ],

  shots: [
    ['coop-wall', 'The front screen: my profile as one sentence with blanks, and a wall of tiles where each tile is a job', 1900, 994, 'Change an answer, and every job is checked again on the spot. The companies in the pictures are made up.'],
    ['coop-phone', 'A posting on a phone, stamped “ruled out”, with the sentence that asks for bachelor’s students', 640, 1385, 'One tap shows the line that rules me out.'],
  ],

  data: {
    title: 'Thousands of postings. A handful for me.',
    facts: [
      ['40', 'company job boards, each one tested'],
      ['2,999', 'open postings in one check'],
      ['39 s', 'to check them all'],
    ],
    text: [
      'It only uses the public job feeds of Greenhouse, Lever and Ashby. No scraping, and nothing behind a login.',
      'If a board hasn’t changed, nothing is downloaded again.',
    ],
    chart: {
      type: 'bars', title: 'What is left for a student in Canada', note: 'Open postings on 29 December 2026', max: 2999, digits: 0,
      rows: [['All postings', 2999, null, 'base'], ['In Canada', 621, null, 'base'], ['Internships and co-ops', 70, null, 'base'], ['In software', 44, null, 'ours']],
    },
  },

  stepsSet: 'jobs',
  steps: [
    ['It checks 40 boards', 'Each job service gets one request at a time, so nobody is flooded. If one board is down, the others still get checked.', 'Forty companies, thousands of postings.'],
    ['It keeps the student jobs', 'Only internships and co-ops in Canada stay. A job counts as closed only when it’s missing twice in a row.', 'Most of it isn’t for me.'],
    ['It reads the small print', 'Rules look for nine things, like the degree, the start date and the work permit. No clear words in the posting? Then it says “unknown”.', 'One line can rule you out.'],
    ['It compares them with me', 'Each job is clear, ruled out, or needs a check. A ruled-out job is never hidden. I see the sentence and decide.', 'Struck out: the posting says no.'],
    ['I apply and keep track', 'It writes one email with the new jobs, and never repeats one. The app remembers deadlines, follow-ups and which resume I used.', 'From saved to offer.'],
  ],

  // The map: each lane is [icon, what it does, the service that does it]. Icons are in src/cloud.mjs.
  cloud: {
    title: 'Built for AWS. It will run by itself.',
    text: 'No server to look after: small functions wake up, do one job and go back to sleep. The job alerts are written as code and tested. Deploying them is my next step.',
    facts: [
      ['0', 'servers to look after'],
      ['9', 'AWS services, set up in code'],
      ['~20¢', 'a month, calculated from AWS prices'],
      ['330', 'tests on every change'],
    ],
    key: ['Written and tested', 'Planned'],
    lanes: [
      {
        when: 'Every hour', what: 'It checks the job boards.',
        stops: [['clock', 'A timer goes off', 'EventBridge'], ['fn', 'Makes the list', 'Lambda'], ['queue', 'One message per company', 'SQS'], ['fn', 'Checks that board', 'Lambda'], ['bucket', 'Saves what changed', 'S3']],
        side: ['Failed three times? It’s put aside, and I get an email.', 'Dead-letter queue, CloudWatch, SNS'],
      },
      {
        when: '20 minutes later', what: 'It writes to me.',
        stops: [['clock', 'A second timer', 'EventBridge'], ['fn', 'Compares jobs with me', 'Lambda'], ['table', 'Marks each job as sent', 'DynamoDB'], ['mail', 'One email, new jobs only', 'SES']],
      },
      {
        when: 'When I change the code', what: 'It ships after I say yes.',
        stops: [['branch', 'I push a change', 'GitHub'], ['check', 'All tests run', 'GitHub Actions'], ['ok', 'I approve it', 'GitHub Actions'], ['key', 'Signs in, no stored key', 'IAM, OIDC'], ['blocks', 'Builds it all from code', 'AWS CDK']],
      },
      {
        planned: true, when: 'When I open it', what: 'It knows it’s me.',
        stops: [['globe', 'The app loads fast', 'CloudFront, S3'], ['lock', 'I log in', 'Cognito'], ['door', 'One way in', 'API Gateway'], ['fn', 'Gets only my data', 'Lambda'], ['table', 'My jobs and notes', 'DynamoDB']],
      },
      {
        planned: true, when: 'When I ask it', what: 'It answers from real text only.',
        stops: [['page', 'My resume, or a question', 'S3'], ['dots', 'Turns it into numbers', 'Bedrock, Titan'], ['find', 'Finds the closest text', 'S3 Vectors'], ['spark', 'Writes the answer', 'Bedrock, Nova'], ['check', 'Checks every quote', 'Lambda']],
      },
    ],
    choices: [
      ['How do I know it works?', 'I ran the functions in Amazon’s own Lambda container, with a stand-in for AWS. Two runs, 40 of 40 boards each time, one email, no repeats.'],
      ['What if a board is down?', 'Each company has its own message in the queue. One bad board can’t stop the check, and an alarm tells me about it.'],
      ['Can I get a job twice?', 'No. The job is marked as sent first, and only then the email goes out. Even a crash in between can’t send it again.'],
      ['Who can get in?', 'No AWS key is stored anywhere. Each function may do only what it needs, and the files are private.'],
    ],
  },

  app: {
    question: 'Then it keeps track.',
    text: 'Every job I save goes on a board, from saved to offer. The page starts with what I have to do today.',
    l: [
      ['Drag it, or press a button', 'Every move works both ways, so a phone or a keyboard is enough.'],
      ['Nothing gets lost', 'It keeps a copy of each posting, because companies often take them down before the interview.'],
      ['Every step can be undone', 'So it never has to ask “are you sure?”'],
      ['Made for everyone', 'An automatic accessibility check found no problems.'],
    ],
    built: 'React, TypeScript, Vite',
    shots: [['coop-tracker', 'The tracker: two things to do today, a calendar, and a board with the stages saved, applied, interview, offer and closed', 1500, 1103]],
  },

  results: [
    {
      type: 'tally', size: 'half', title: 'What rules me out?', big: ['7 of 44', 'software jobs say no to me in writing'], cols: 7,
      note: 'The main reason for each of the 7 jobs. One dot is one job.',
      rows: [['They want another degree', 4, 7], ['Only for one university', 2, 7], ['I have too much experience', 1, 7]],
      after: '5 more need a check first, because US export rules can exclude some nationalities.',
    },
    {
      type: 'tally', size: 'half', title: 'Are the quotes real?', big: ['11,264', 'quotes, all word for word in their posting'], cols: 20,
      note: 'Tested on 8,059 postings of all kinds. One dot is 1% of the quotes.',
      rows: [['Found word for word', 100, 100]],
      after: 'The check is written twice, in Python for the email and in TypeScript for the browser. On the same postings, with 5 profiles, they never disagreed.',
    },
    {
      type: 'bars', size: 'half', title: 'What will it cost?', big: ['~20¢', 'a month to run the job alerts'], max: 17, digits: 0, unit: '¢',
      note: 'US cents a month at most, calculated from AWS’s public prices for Canada. Not a bill.',
      rows: [['Saving the jobs, S3', 17, null, 'ours'], ['Reading them, S3', 3, null, 'ours'], ['Sending the emails, SES', 1, null, 'ours'], ['Functions, queue, database and alarms', 0, null, 'ours']],
      after: 'The first thing I deploy is a budget. It emails me at $1, $3 and $5.',
    },
    {
      type: 'bars', size: 'half', title: 'How is it tested?', big: ['330', 'tests, run on every change'], max: 250, digits: 0,
      note: 'Number of tests in each part.',
      rows: [['Python', 250, null, 'ours'], ['Web app', 70, null, 'ours'], ['AWS setup', 10, null, 'ours']],
      after: 'Some of them guard my money. If I add a new kind of AWS service and haven’t looked up its price, the tests fail.',
    },
  ],

  found: {
    title: 'What I built',
    text: 'One app that finds the co-ops, reads the small print and proves every answer.',
    lists: [
      ['The screen', ['React, TypeScript, Vite', 'Fits a phone, and works with only a keyboard']],
      ['Behind it', ['Python', 'Lambda, SQS, DynamoDB, S3, SES, EventBridge', 'AWS CDK, GitHub Actions']],
      ['What’s next', ['Deploy it on AWS', 'A login, so other students can use it', 'Match my resume to a job, with proof', 'Answer newcomer questions from official pages']],
      ['Be careful', ['It only sees companies on these three job boards', 'It can miss unusual wording', 'It isn’t legal or immigration advice']],
    ],
  },
  // To add when it's online: ['Try the demo', 'https://...', 'solid'], and make the code link 'line'
  links: [['See the code', 'https://github.com/rahulxdagar/coop-copilot', 'solid']],
};
