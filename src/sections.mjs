// About, Shell, apps, experience, school, skills and certificates.
import { esc, words, arrow, btn } from './parts.mjs';
import { figure } from './charts.mjs';
import { head, stage, facts } from './project.mjs';

const li = (l) => l.map((x) => `<li>${esc(x)}</li>`).join('');

export const about = (a) => `
<section class="sec dark about" id="about" aria-labelledby="about-h">
  <p class="lab">[ about me ]</p>
  <h2 class="huge rv" id="about-h">${esc(a.title)}</h2>
  <div class="g a-say">
    <p class="say">${words(a.lead)}</p>
    <div><p>${words(a.text)}</p><dl>${a.facts.map(([k, v]) => `<div><dt>[ ${k.toLowerCase()} ]</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
  </div>
  <ol class="route g reel" tabindex="0" aria-label="My route so far">
    ${a.route.map((r) => `<li><img src="img/${r.img}.webp" width="780" height="520" alt="${esc(r.alt)}" loading="lazy"><p class="lab">[ ${r.years} ]</p><h3>${esc(r.place)}</h3><p>${words(r.what)}</p></li>`).join('')}
    <li class="next"><a href="#contact"><span class="empty"><span class="stamp"><span>Free from</span><b>May 2027</b></span></span><span class="lab">[ ${a.next.years} ]</span><b class="h3">${esc(a.next.place)}</b><span>${words(a.next.what)}</span></a></li>
  </ol>
  <div class="help">
    <h3 class="h rv">${esc(a.help.title)}</h3>
    <ul class="g reel" tabindex="0" aria-label="${esc(a.help.title)}">${a.help.items.map((x) => `<li><p class="lab">[ ${x.k.toLowerCase()} ]</p><h4>${esc(x.h)}</h4><ul>${li(x.l)}</ul><p class="proof"><b>${esc(x.n)}</b>${esc(x.t)}</p></li>`).join('')}</ul>
  </div>
  <div class="best"><p class="lab">[ ${esc(a.best[0].toLowerCase())} ]</p><p class="say rv">${esc(a.best[1])}</p></div>
</section>`;

// Little drawings for the four ways the alarm models were tested.
const W = (f) => Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${(i * 4).toFixed(0)} ${f(i).toFixed(1)}`).join(' ');
const wave = (i) => 34 + Math.sin(i * 0.8) * 9;
const draw = {
  past: `<path class="thin" d="${W(wave)}"/><path d="${W((i) => (i > 23 && i < 30 ? 34 - Math.sin((i - 23) * 0.45) * 26 : wave(i)))}"/><path class="dash" d="M106 3v58"/><circle cx="106" cy="8" r="4"/>`,
  drift: `<path class="thin" d="${W(wave)}"/><path d="${W((i) => wave(i) - (i > 14 ? (i - 14) * 0.95 : 0))}"/>`,
  pilot: Array.from({ length: 18 }, (_, i) => `<circle class="${[1, 8, 12].includes(i) ? '' : 'o'}" cx="${10 + (i % 6) * 28}" cy="${12 + Math.floor(i / 6) * 20}" r="7"/>`).join(''),
  people: `<circle class="o" cx="26" cy="32" r="20"/><path d="M17 33l7 7 12-15"/><circle class="o" cx="82" cy="32" r="20"/><path d="M74 24l16 16M90 24 74 40"/><path class="dash" d="M108 32h40M141 26l7 6-7 6"/>`,
};

const chapter = (c) => `<div class="ch">
    <div class="ch-head g"><h3>${c.k}</h3><div><p class="h">${esc(c.h)}</p><p>${esc(c.t)}</p></div></div>
    <ol class="stories reel" tabindex="0" aria-label="${c.k} at Shell">${c.stories.map(([p, d, w, n, t], i) => `<li><div><span class="lab${i ? ' sr' : ''}">[ the problem ]</span><p>${esc(p)}</p></div><div><span class="lab${i ? ' sr' : ''}">[ what I did ]</span><p>${esc(d)}</p><p class="with">${esc(w)}</p></div><div class="out"><span class="lab${i ? ' sr' : ''}">[ the result ]</span><p><b>${esc(n)}</b>${esc(t)}</p></div></li>`).join('')}</ol>
    ${c.tests ? `<div class="tests"><h4 class="h rv">${esc(c.tests.title)}</h4><ul class="g reel" tabindex="0" aria-label="${esc(c.tests.title)}">${c.tests.items.map(([k, h, t]) => `<li><svg viewBox="-3 0 166 64" aria-hidden="true">${draw[k]}</svg><h5>${esc(h)}</h5><p>${esc(t)}</p></li>`).join('')}</ul></div>` : ''}
    ${c.chart ? figure(c.chart) : ''}
  </div>`;

export const shell = (s) => `
<section class="sec sun proj shell" id="shell" aria-labelledby="shell-h">
  ${head({ ...s, id: 'shell' }, '2022 to 2026')}
  <div class="g p-lead">
    <div class="say-box"><p class="say rv">${esc(s.lead)}</p></div>
    <div class="short"><h3 class="lab">[ my roles ]</h3><dl>${s.roles.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl></div>
  </div>
  ${facts(s.facts)}
  ${stage('sensor', s.stepsTitle, s.steps)}
  ${s.chapters.map(chapter).join('\n')}
  <div class="p-found"><h3 class="lab">[ ${esc(s.end[0].toLowerCase())} ]</h3><p class="say rv">${esc(s.end[1])}</p><p class="more">${esc(s.extra)}</p></div>
</section>`;

export const apps = (a) => `
<section class="sec dark apps" id="apps" aria-labelledby="apps-h">
  <p class="lab">[ apps ]</p>
  <h2 class="huge rv" id="apps-h">${esc(a.title)}</h2>
  ${a.items.map((x) => `<article class="app g ${x.shots.length > 1 ? 'tall' : 'wide'}">
    <div class="shots reel"${x.shots.length > 1 ? ` tabindex="0" role="group" aria-label="${x.name} screens"` : ''}>${x.shots.map(([f, alt, w, h]) => `<img src="img/shots/${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy">`).join('')}</div>
    <div class="a-text"><p class="lab">[ ${esc(x.tag.toLowerCase())} ]</p><h3>${x.name}</h3><p class="q">${esc(x.question)}</p><p>${esc(x.text)}</p>
      <dl>${x.l.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
      <p class="with">${esc(x.built)}</p>${x.credit ? `<p class="with">${esc(x.credit)}</p>` : ''}
      <div class="acts">${btn(['See the code', x.link])}</div></div>
  </article>`).join('')}
  <div class="small"><h3 class="lab">[ small projects ]</h3><ul>${a.small.map(([n, t, h]) => `<li><a href="${h}" target="_blank" rel="noopener"><b>${n}</b><span>${esc(t)}</span>${arrow}</a></li>`).join('')}</ul></div>
</section>`;

export const background = (w, s) => `
<section class="sec sun back" id="experience" aria-labelledby="experience-h">
  <p class="lab">[ experience ]</p>
  <h2 class="huge rv" id="experience-h">${esc(w.title)}</h2>
  <ol class="jobs">${w.items.map(([d, t, o, l, tag, href]) => `<li><p class="when">${d}${tag ? `<span class="chip">${tag}</span>` : ''}</p><div><h3>${esc(t)}</h3><p>${esc(o)}</p></div><ul>${li(l)}${href ? `<li><a href="${href}">See what I did there</a></li>` : ''}</ul></li>`).join('')}</ol>
  <div class="school" id="education"><h2 class="huge rv">${esc(s.title)}</h2>
    <div class="g">${s.items.map((x) => `<article><p class="mark-n"><b>${x.big}</b><span>${x.cap}</span></p><h3>${esc(x.name)}</h3><p>${words(x.what)}</p><p class="when">${x.years}</p><dl>${x.l.map(([k, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl></article>`).join('')}</div></div>
</section>`;

export const skills = (k) => `
<section class="sec dark skills" id="skills" aria-labelledby="skills-h">
  <div class="k-top"><div><p class="lab">[ skills ]</p><h2 class="huge rv" id="skills-h">${esc(k.title)}</h2></div><p class="key"><span class="sk">${k.key[0]}</span><span class="sk own">${k.key[1]}</span></p></div>
  <dl>${k.groups.map(([n, a, b]) => `<div><dt>${esc(n)}</dt><dd><ul>${a.map((x) => `<li class="sk">${esc(x)}</li>`).join('')}${b.map((x) => `<li class="sk own">${esc(x)}<span class="sr"> (own projects or studies)</span></li>`).join('')}</ul></dd></div>`).join('')}</dl>
</section>`;

const row = ([n, by, d]) => `<li><b>${esc(n)}</b><span>${esc(by)}</span><i>${d}</i></li>`;
export const certificates = (c) => `
<section class="sec sun certs" id="certificates" aria-labelledby="certificates-h">
  <p class="lab">[ certificates and awards ]</p>
  <h2 class="huge rv" id="certificates-h">${esc(c.title)}</h2>
  <div class="g c-top">
    <div class="award"><p class="lab">[ award ]</p><p class="n">${c.award.n}</p><h3>${esc(c.award.name)}</h3><p>${esc(c.award.by)}</p><p>${esc(c.award.t)}</p></div>
    <div class="main"><h3 class="lab">[ certifications ]</h3><ul>${c.certs.map(row).join('')}</ul></div>
  </div>
  <div class="g c-more">${c.courses.map(([k, l]) => `<div><h3 class="lab">[ ${l.length} courses: ${k === 'AI' ? k : k.toLowerCase()} ]</h3><ul tabindex="0" aria-label="Courses: ${k}">${l.map(row).join('')}</ul></div>`).join('')}</div>
</section>`;
