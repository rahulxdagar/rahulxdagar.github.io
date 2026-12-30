// Builds the site into dist/. No packages needed: node build.mjs
// To add a project: copy a file in content/projects/, then add it to the list below.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { page } from './src/page.mjs';
import { report } from './src/report.mjs';
import { lost } from './src/lost.mjs';
import { about } from './content/about.mjs';
import { shell } from './content/shell.mjs';
import { small } from './content/small.mjs';
import { work, school, skills, learn } from './content/background.mjs';
import coop from './content/projects/coop.mjs';
import moneytrail from './content/projects/moneytrail.mjs';
import sheltermesh from './content/projects/sheltermesh.mjs';
import snapshred from './content/projects/snapshred.mjs';
import verify from './content/projects/verify.mjs';
import dexor from './content/projects/dexor.mjs';

// A project with `draft: true` shows on this computer, but is left out of the published site.
const live = process.argv.includes('--live');
const projects = [moneytrail, coop, snapshred, sheltermesh, verify, dexor].filter((p) => !(live && p.draft));

// A project can bring its own skills, so they are only on the page when the project is.
for (const [group, list] of projects.flatMap((p) => p.skills ?? [])) skills.groups.find(([name]) => name === group)[2].push(...list);

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('static', 'dist', { recursive: true });
for (const f of ['style.css', 'main.js', 'stage.js']) cpSync(`src/${f}`, `dist/${f}`);
writeFileSync('dist/index.html', page({ projects, about, shell, small, work, school, skills, learn }));
mkdirSync('dist/moneytrail', { recursive: true });
for (const f of ['report.css', 'report.js']) cpSync(`src/${f}`, `dist/moneytrail/${f}`);
writeFileSync('dist/moneytrail/index.html', report());
writeFileSync('dist/404.html', lost());
writeFileSync('dist/.nojekyll', '');
console.log('Built dist/index.html');
