# rahulxdagar.github.io

My portfolio, built as a working control room: https://rahulxdagar.github.io

Break a sensor and watch an autoencoder catch it, trace money through a switchboard, race two people for the last
shelter bed, and shred some photos.

## How it works

Plain HTML, CSS and JavaScript modules. There is no build step, framework or tracker.

| File | What it does |
|---|---|
| `index.html` | All the content, readable without JavaScript |
| `assets/style.css` | The look, with a lights-off mode |
| `assets/js/detector.js` | Simulated sensors and a small autoencoder that trains in the browser in about 50 ms |
| `assets/js/recorder.js` | The paper chart recorder and its alarms |
| `assets/js/machines.js` | The four project machines |
| `assets/js/main.js` | Gauges, skills board, switches and the operator's permit |

The sensor readings, accounts and shelter beds are made up. The F1 dial shows measured results from
[Verify Before You Link](https://github.com/rahulxdagar/verify-before-you-link).

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly won't work, because browsers block JavaScript modules
on `file://` pages.

## Fonts

[National Park](https://fonts.google.com/specimen/National+Park) and [B612](https://fonts.google.com/specimen/B612),
both under the SIL Open Font License.
