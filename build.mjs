// Builds the site into dist/. No packages needed: node build.mjs
// To add a project: copy a file in content/projects/, then add it to the list below.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { page } from './src/page.mjs';
import { report } from './src/report.mjs';
import { lost } from './src/lost.mjs';
import { about } from './content/about.mjs';
import { shell } from './content/shell.mjs';
import { apps } from './content/apps.mjs';
import { work, school, skills, learn } from './content/background.mjs';
import moneytrail from './content/projects/moneytrail.mjs';
import verify from './content/projects/verify.mjs';
import dexor from './content/projects/dexor.mjs';

const projects = [moneytrail, verify, dexor];

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('static', 'dist', { recursive: true });
for (const f of ['style.css', 'main.js', 'stage.js']) cpSync(`src/${f}`, `dist/${f}`);
writeFileSync('dist/index.html', page({ projects, about, shell, apps, work, school, skills, learn }));
mkdirSync('dist/moneytrail', { recursive: true });
for (const f of ['report.css', 'report.js']) cpSync(`src/${f}`, `dist/moneytrail/${f}`);
writeFileSync('dist/moneytrail/index.html', report());
writeFileSync('dist/404.html', lost());
writeFileSync('dist/.nojekyll', '');
console.log('Built dist/index.html');
