import { site, contact, front, menu, credits } from '../content/site.mjs';
import { esc, words, arrow, mark, btn } from './parts.mjs';
import { project } from './project.mjs';
import { about, shell, small, background, skills, certificates } from './sections.mjs';

const actions = `${btn(['Resume', contact.resume, 'solid'], ' target="_blank"')}${btn(['Email', `mailto:${contact.email}`])}${btn(['LinkedIn', contact.linkedin])}${btn(['GitHub', contact.github])}`;

const head = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.title)}</title>
<meta name="description" content="${esc(site.description)}">
<meta name="theme-color" content="#f0c469">
<link rel="canonical" href="${site.url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site.url}">
<meta property="og:title" content="${esc(site.title)}">
<meta property="og:description" content="${esc(site.description)}">
<meta property="og:image" content="${site.url}img/social.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/mark.svg" type="image/svg+xml">
<link rel="preload" href="fonts/ApfelGrotezk-Fett.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/ApfelGrotezk-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script>(function(d){d.classList.add('js');try{if(!sessionStorage.seen&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!location.hash&&!document.hidden)d.classList.add('intro')}catch(e){}})(document.documentElement)</script>
</head>`;

const top = `
<a class="skip" href="#main">Skip to content</a>
<header class="bar" data-tone="sun">
  <a class="logo" href="#top" aria-label="Rahul Dagar, back to the top">${mark()}</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
</header>
<nav class="menu" id="menu" aria-label="Main" hidden>
  <ul>${menu.map((m) => `<li><a href="${m.href}">${m.name}</a><p>${esc(m.note)}</p></li>`).join('')}</ul>
  <button class="shut" type="button" aria-label="Close the menu"><svg viewBox="0 0 30 20" aria-hidden="true"><path d="M2 1l26 18M28 2 1 18"/></svg></button>
  <p class="who">Rahul<br>Dagar</p>
  <p class="reach"><a href="tel:${contact.phone.replace(/[^+\d]/g, '')}">${contact.phone}</a><a href="mailto:${contact.email}">${contact.email}</a></p>
</nav>
<div class="veil" aria-hidden="true"></div>`;

const intro = `
<div class="opening" aria-hidden="true"><div class="o-box">
  <span class="yr y1">2018 <i>VIT</i></span><span class="yr y2">2022 <i>Shell</i></span><span class="yr y3">2026 <i>uOttawa</i></span>
  <span class="o-line"></span>${mark('ghost')}${mark('full')}
</div><b class="o-count">2018</b></div>`;

const hero = ({ projects }) => `
<section class="sec sun hero" id="top" aria-label="Front">
  <div class="h-name"><h1><span>${esc(front.hello).replace('Rahul Dagar', 'Rahul&nbsp;Dagar')}</span> <span>${esc(front.what)}</span></h1><div class="acts">${actions}</div></div>
  <div class="h-top">
    <div class="h-intro"><p class="lede">${words(front.intro)}</p><p>${words(front.more)}</p></div>
    <figure class="photo"><img class="card" src="img/ottawa.webp" width="900" height="600" alt="Parliament Hill in Ottawa, seen from the river"><img class="me" src="img/rahul.webp" width="800" height="1000" alt="Rahul Dagar" fetchpriority="high"><figcaption class="stamp"><span>${front.stamp[0]}</span><b>${front.stamp[1]}</b></figcaption></figure>
    <dl class="h-facts">${front.facts.map(([k, a, b]) => `<div><dt>[ ${k.toLowerCase()} ]</dt><dd><b>${words(a)}</b>${words(b)}</dd></div>`).join('')}</dl>
    <div class="h-work"><h2 class="lab">[ top projects ]</h2><ol>${projects.slice(0, 4).map((p) => `<li><a href="#${p.id}"><b>${esc(p.name)}</b><span>${words(p.question)}</span>${arrow}</a></li>`).join('')}</ol></div>
  </div>
  <dl class="h-nums">${front.numbers.map(([k, n, t]) => `<div><dt><span>${k}</span><b>${esc(n)}</b></dt><dd>${esc(t)}</dd></div>`).join('')}</dl>
</section>`;

const opener = ({ projects }) => `
<section class="sec dark open" id="projects" aria-labelledby="projects-h">
  <p class="lab">[ projects ]</p>
  <h2 class="huge rv" id="projects-h">I pick a question. Then I test it.</h2>
  <ol class="qa">${projects.map((p, i) => `<li><a href="#${p.id}"><span class="lab">${String(i + 1).padStart(2, '0')}</span><h3>${words(p.question)}</h3><p>${words(p.answer)}</p><p class="nm">${esc(p.name)}<i>${esc(p.teaser)}</i></p>${arrow}</a></li>`).join('')}</ol>
</section>`;

const end = `
<footer class="sec dark fin" id="contact" aria-labelledby="contact-h">
  <p class="lab">[ contact ]</p>
  <h2 class="huge" id="contact-h">Your team, May&nbsp;2027?</h2>
  <div class="acts">${actions}</div>
  <p class="cred">Photos, recoloured and cropped: ${credits.map((c) => `<a href="${c.href}">${c.what}</a> by ${c.who}, <a href="${c.terms}">${c.licence}</a>`).join('. ')}. Font: <a href="fonts/OFL.txt">Apfel Grotezk</a> by Collletttivo.</p>
</footer>`;

export const page = (d) => `${head}
<body>
${intro}${top}
<main id="main">
${hero(d)}
${about(d.about)}
${shell(d.shell)}
${opener(d)}
${d.projects.map(project).join('\n')}
${small(d.small)}
${background(d.work, d.school)}
${skills(d.skills)}
${certificates(d.learn)}
</main>
${end}
<script src="main.js" defer></script>
<script src="stage.js" defer></script>
</body>
</html>
`;
