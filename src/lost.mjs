// The page for wrong addresses. GitHub Pages shows it anywhere on the site, so every path starts at the top.
import { mark, btn } from './parts.mjs';

export const lost = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | Rahul Dagar</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f0c469">
<link rel="icon" href="/img/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header class="bar" data-tone="sun"><a class="logo" href="/" aria-label="Rahul Dagar, front page">${mark()}</a></header>
<main class="sec sun lost">
  <p class="lab">[ page not found ]</p>
  <h1 class="huge">No proof this page exists.</h1>
  <div class="acts">${btn(['Go to the front page', '/', 'solid'])}</div>
</main>
</body>
</html>
`;
