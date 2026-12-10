import type { APIRoute } from 'astro';
import { SITE } from '../config';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = new URL(`${base}/sitemap.xml`, site).href;
  // While noindex is on, pages carry a robots noindex meta tag. Crawling stays
  // allowed so search engines can see that tag (a Disallow would hide it).
  const body = SITE.noindex
    ? `User-agent: *\nAllow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
