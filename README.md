# rahulxdagar.github.io

My portfolio: https://rahulxdagar.github.io

Break a machine and watch a small neural network notice, drive along my story, launch a rocket, throw my skills around,
and read the [interactive MoneyTrail report](https://rahulxdagar.github.io/moneytrail/).

## How it works

Plain HTML, CSS and JavaScript modules. There is no build step, framework, image library or tracker. The graphics are
drawn with CSS, SVG and canvas.

| File | What it does |
|---|---|
| `index.html`, `moneytrail/index.html` | All the text, readable without JavaScript |
| `assets/style.css` | The look, by day and at night |
| `assets/js/plant.js` | The 3D plant, built from CSS transforms |
| `assets/js/detector.js` | Simulated sensors and an autoencoder that trains in the browser in about 50 ms |
| `assets/js/story.js`, `results.js` | The road, the rocket, the race and the 100 balls |
| `assets/js/projects.js`, `money.js`, `lab.js` | Project models and measured results |
| `assets/js/pit.js` | The skills you can throw |
| `assets/js/moneytrail.js` | The MoneyTrail report |

The sensor readings, payments and shelter beds on the page are made up. The results are measured, and come from
[MoneyTrail](https://github.com/rahulxdagar/moneytrail),
[Verify Before You Link](https://github.com/rahulxdagar/verify-before-you-link),
[the DeXOR reproduction](https://github.com/rahulxdagar/DeXOR-Exp-Reproduction),
[fraud detection](https://github.com/rahulxdagar/Transaction-Fraud-Detection-ML) and
[sign language translation](https://github.com/rahulxdagar/Gesture-Recognition-for-Sign-Language-Translation).

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly won't work, because browsers block JavaScript modules
on `file://` pages.

## Fonts

[Unbounded](https://fonts.google.com/specimen/Unbounded) and [Onest](https://fonts.google.com/specimen/Onest), both
under the SIL Open Font License.
