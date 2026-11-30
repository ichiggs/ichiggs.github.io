# ichiggs.github.io

Personal website of Dr Ieuan Higgs, served by GitHub Pages from the `docs/` folder.

## Layout

- `docs/index.html` – homepage (D3 globe)
- `docs/about.md` – CV, rendered with `docs/_layouts/site.html`
- `docs/lorenz.html`, `docs/neuron_demo.html` – interactive demos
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
