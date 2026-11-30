# tradetechexperts.com

The website for **Trade Technology Experts, Inc.** It's a static [Astro](https://astro.build) site hosted on Netlify.

## Day-to-day

- Every change comes in as a **pull request**. Netlify builds a preview link for each one. Check the preview, then approve and merge.
- Merging into `main` publishes the site.

## Where things live

| What | Where |
|---|---|
| Pages (one file per URL) | `src/pages/` |
| Shared header, footer, analytics, chat widget, popup | `src/layouts/Base.astro` |
| Phone, email, address, GA4 ID, booking links | `src/site.ts` |
| Styles (fonts and colors) | `src/styles/global.css` |
| Images | `public/images/` |
| Growth Calculator (self-contained HTML/JS) | `public/tools/growth-calculator.html` |
| Netlify build settings and redirects | `netlify.toml` |
| Content decisions and open questions | `docs/CONTENT-NOTES.md` |

## Run it locally (optional)

Requires Node 22.12 or newer.

```bash
npm install
npm run dev     # local preview at http://localhost:4321
npm run build   # production build into dist/
```

## Netlify setup (one time)

1. In Netlify: **Add new site → Import from Git → GitHub →** `trade-technology-experts/tradetechexperts-website`.
2. Netlify reads the build settings from `netlify.toml` (`npm run build`, publish `dist`).
3. Add the custom domain only once the team has approved go-live (see the migration plan).
