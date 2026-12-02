# ichiggs.github.io

Personal website of Dr Ieuan Higgs, served by GitHub Pages from the `docs/` folder.

## Layout

- `docs/index.html` – homepage (D3 globe)
- `docs/_data/cv.yml` – all CV content (edit this to update the CV); `docs/about.html` lays it out
- `docs/research.html` – key papers with plain-language summaries (also rendered with `site.html`)
- `docs/lorenz.html`, `docs/neuron_demo.html`, `docs/da_demo.html`, `docs/network_demo.html`, `docs/downscaling_demo.html`, `docs/estimate_demo.html` – interactive demos
- `docs/empty.html` – template for new standalone pages
- `docs/assets/html/header.html` – shared header, loaded on every page by `docs/assets/js/header.js`
- `docs/style.css`, `docs/assets/css/header.css` – shared styles

To add a demo: copy `empty.html`, then add a link to it in the Demos menu in `header.html`.

## Run locally

```
cd docs
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
