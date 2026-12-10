// @ts-check
import { defineConfig } from 'astro/config';

// Until a custom domain is attached, the site lives at
// https://robintheancient.github.io/edi-knowledge-hub/ (a GitHub "project site").
// When the domain is bought: set SITE_URL to it and BASE_PATH to "/" in the
// deploy workflow, add public/CNAME, and flip NOINDEX in src/config.ts.
const site = process.env.SITE_URL ?? 'https://robintheancient.github.io';
const base = process.env.BASE_PATH ?? '/edi-knowledge-hub';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  compressHTML: true,
  // Flatten CSS nesting so older browsers still style imported chapters.
  vite: { build: { cssTarget: ['chrome100', 'safari15', 'firefox100', 'edge100'] } },
});
