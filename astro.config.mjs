// @ts-check
import { defineConfig } from 'astro/config';

// Demo: pe GitHub Pages primește SITE_URL și SITE_BASE din CI. Linkurile interne trec prin u() din src/data/site.ts.
const site = process.env.SITE_URL || 'https://demo.mrwebsites.ro';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
