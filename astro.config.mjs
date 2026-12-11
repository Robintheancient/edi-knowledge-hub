// @ts-check
import { defineConfig } from 'astro/config';

// Custom domain (bought 2026-12-10, Route 53). The domain itself is set in
// repo Settings > Pages; with an Actions deploy no CNAME file is needed.
// SITE_URL / BASE_PATH env vars can override for a test build.
const site = process.env.SITE_URL ?? 'https://healthcareedihub.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  compressHTML: true,
  // Flatten CSS nesting so older browsers still style imported chapters.
  vite: { build: { cssTarget: ['chrome100', 'safari15', 'firefox100', 'edge100'] } },
});
