# sandprint.github.io

The website and docs for [Sandprint](https://github.com/sandprint/sandprint), at https://sandprint.github.io.

- `public/index.html` is the home page.
- `src/content/docs/docs/` holds the docs pages, built with [Starlight](https://starlight.astro.build).

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # writes dist/
```

Every push to `main` builds the site and publishes it with GitHub Actions.
