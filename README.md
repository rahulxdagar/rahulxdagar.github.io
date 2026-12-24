# rahulxdagar.github.io

My portfolio: https://rahulxdagar.github.io

One page with what I do, my latest projects and their results, where I've worked and how to reach me. There is also an
[interactive MoneyTrail report](https://rahulxdagar.github.io/moneytrail/).

## How it works

Plain HTML, CSS and JavaScript modules. There is no build step, framework or tracker. The pictures are drawn with CSS,
SVG and canvas, except the app screenshots.

| File | What it does |
|---|---|
| `index.html`, `moneytrail/index.html` | All the text and numbers, readable without JavaScript |
| `assets/style.css` | The look, by day and at night |
| `assets/report.css` | Extra styles for the MoneyTrail report |
| `assets/js/main.js` | Top bar, day and night switch, charts and the copy button |
| `assets/js/plant.js`, `sky.js` | The small Shell-inspired plant and the background |
| `assets/js/money.js` | The moving money, on the page and in the report |
| `assets/js/moneytrail.js`, `charts.js` | The MoneyTrail report |

Every chart is an HTML table with bars in its cells, so the numbers in the page are the numbers in the chart.

## Where the results come from

[MoneyTrail](https://github.com/rahulxdagar/moneytrail),
[Verify Before You Link](https://github.com/rahulxdagar/verify-before-you-link) and
[the DeXOR reproduction](https://github.com/rahulxdagar/DeXOR-Exp-Reproduction). The last two were made together with
Prabhjot Singh. The readings on the small plant are made up.

## Add a project

Copy one `<article>` in the Projects section of `index.html` and change its text. A comment there shows where. Bar
lengths are the `--v` values, from 0 to 1.

## Add a photo

Save it as `assets/img/rahul.jpg` and follow the comment next to `class="portrait"` in `index.html`.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly won't work, because browsers block JavaScript modules
on `file://` pages.

## Fonts

[Unbounded](https://fonts.google.com/specimen/Unbounded) and [Onest](https://fonts.google.com/specimen/Onest), both
under the SIL Open Font License.
