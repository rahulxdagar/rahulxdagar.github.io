// Builds the site into dist/. No packages needed: node build.mjs
// To add a project: copy a file in content/projects/, then add it to the list below.
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { page } from './src/page.mjs';
import moneytrail from './content/projects/moneytrail.mjs';

const projects = [moneytrail];

// Shown in the project list, but their own sections aren't built yet.
const coming = [
  { name: 'Verify Before You Link', question: 'Can a free AI on my laptop replace GPT-4o?', answer: 'Almost: 0.346 against 0.356 on the same test, with the same prompt.', teaser: 'With Prabhjot Singh', href: 'https://github.com/rahulxdagar/verify-before-you-link' },
  { name: 'DeXOR', question: 'Does a new research paper hold up?', answer: 'The size claim: yes, 123 of 123 results match. The speed claims: not in our test.', teaser: 'With Prabhjot Singh', href: 'https://github.com/rahulxdagar/DeXOR-Exp-Reproduction' },
];

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('static', 'dist', { recursive: true });
writeFileSync('dist/style.css', readFileSync('src/style.css'));
writeFileSync('dist/main.js', readFileSync('src/main.js'));
writeFileSync('dist/index.html', page({ projects, coming }));
writeFileSync('dist/.nojekyll', '');
console.log('Built dist/index.html');
