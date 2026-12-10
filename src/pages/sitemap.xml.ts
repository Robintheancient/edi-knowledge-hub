import type { APIRoute } from 'astro';
import { SITE } from '../config';

// Hand-listed for Phase 0. Swap for @astrojs/sitemap when the page count grows.
const pages = ['/', '/book/', '/book/prologue/', '/playbooks/', '/playbooks/999-accepted-member-not-loaded/', '/b/', '/b/1/06/', '/about/', '/privacy/', '/terms/'];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const urls = pages
    .map((p) => `  <url><loc>${new URL(base + p, site).href}</loc><lastmod>${SITE.lastReviewed}</lastmod></url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
