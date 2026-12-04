// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site for tradetechexperts.com, hosted on Netlify.
export default defineConfig({
  site: 'https://www.tradetechexperts.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      // Post-booking survey pages are not useful search landing pages.
      filter: (page) =>
        !page.includes('/commission-process-assessment') &&
        !page.endsWith('/coaching') &&
        !page.includes('/business-growth-assessment'),
    }),
  ],
});
