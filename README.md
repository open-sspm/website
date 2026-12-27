# Open-SSPM Website

Static website for [Open-SSPM](https://github.com/open-sspm/open-sspm), served at https://opensspm.com.

The site is a single `index.html` with inline CSS and no build-time dependencies. Images live in `assets/`; product screenshots in `assets/screenshots/` are taken from the public demo at https://demo.opensspm.com.

## Development

Open `index.html` in a browser, or serve the folder with any static server.

## Build

```bash
npm install
npm run build
```

This copies `index.html` and `assets/` into `site/`.

## Deployment

### Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `site`

To deploy from your machine or CI with Wrangler, set `CLOUDFLARE_API_TOKEN` and run `npm run deploy`.
