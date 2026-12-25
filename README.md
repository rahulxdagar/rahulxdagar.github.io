# Rahul Dagar's portfolio

https://rahulxdagar.github.io/

One page about my work in software, data and AI, and a visual report about my project MoneyTrail. Plain HTML, CSS and JavaScript, built by one small Node script. No packages to install.

## Look at it on your computer

```
npm start
```

Then open http://localhost:4173.

## Where things are

| Folder | What's in it |
|---|---|
| `content/` | All the words and numbers. Change these to change the page |
| `content/projects/` | One file for each project |
| `src/` | The layout, the styles, the charts and the animations |
| `static/` | Photos, fonts and the resume. Copied as they are |

`index.html`, `404.html`, `style.css`, `moneytrail/` and the other files at the top are the built site. Don't edit them, they get replaced.

## Add a project

1. Copy a file in `content/projects/` and change the words. Every block is optional.
2. Add it to the `projects` list in `build.mjs`.

It then shows up on the front screen, in the list of questions and as its own section.

## Publish

```
npm run release
```

Then commit and push to `main`. GitHub Pages does the rest.

## Credits

Font: [Apfel Grotezk](https://github.com/collletttivo/apfel-grotezk) by Collletttivo, under the SIL Open Font License. The photo credits are at the bottom of the page.
