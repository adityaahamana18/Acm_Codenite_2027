# ACM CodeNite 2027

Static event website for ACM CodeNite 2027 at MITS Gwalior. The site has no application server, database, accounts, or on-site registration forms. Registration links go directly to Unstop.

## Local preview

Serve the `static` directory with any static file server. For example:

```bash
python -m http.server 5000 --directory static
```

Then open `http://127.0.0.1:5000`.

## Deployment

`render.yaml` configures this repository as a Render Static Site. The build check runs with:

```bash
npm --prefix frontend run build
```

The published directory is `static/`. Legacy `/register` and `/team-registration` URLs redirect directly to Unstop.

## Website files

- `static/index.html` — homepage, using the existing CodeNite layout
- `static/events/`, `static/gallery/`, `static/prizes/`, `static/about/`, `static/faq/` — public information pages
- `static/css/` and `static/js/` — original site styling and navigation, with the developer card
- `static/images/` — website imagery
