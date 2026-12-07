# Short links (ose.forwardedu.com)

Short links for OpenSciEd student tutorials shown on slides, e.g. `ose.forwardedu.com/63-l12-pressure-code`.

- `short-links.csv`: one row per link, `slug,tutorial`. `tutorial` is the path under `tutorials/` without `.md`.
- `build.js`: writes `dist/<slug>/index.html` pages that forward to the MakeCode tutorial link. It fails if a slug is malformed or duplicated, or its tutorial is missing from the repo or from `pxt.json`.

## Adding a link

1. Add the tutorial (and its `pxt.json` entry) as usual.
2. Add a row to `short-links.csv`. Slugs are lowercase: `<unit><lesson>-<words>`, e.g. `82-l11-crossover`.
3. Run `node short-links/build.js` to check it, then push. The site redeploys from `main`.

Never rename or remove a slug once it is in lesson materials: the slides are printed.

## Hosting

DigitalOcean App Platform static site, connected to this repo:

- Source directory: `short-links`
- Build command: `npm run build` (the `package.json` is what lets App Platform detect the site)
- Output directory: `dist`
- Error document: `404.html` (unknown links and the bare domain return 404)
- Domain: `ose.forwardedu.com` (CNAME to the app)

`dist/` is build output and is not committed.
