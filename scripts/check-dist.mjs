// Post-build gate: fail CI if the built site breaks a content or SEO rule.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(root);

const banned = [
  /\[VERIFY/i, /\[CASE FILE/i, /Draft notes/i, /remove before publication/i,
];
// Extra private terms come from the BANNED_TERMS repository variable
// (comma-separated), so they never appear in this public repo.
for (const t of (process.env.BANNED_TERMS ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
  banned.push(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
}
const errors = [];
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const re of banned) if (re.test(html)) errors.push(`${f}: contains ${re}`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${f}: expected exactly one <h1>, found ${h1}`);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${f}: missing <title>`);
  if (!/<meta name="description" content="[^"]{50,}"/.test(html)) errors.push(`${f}: missing or short meta description`);
  if (!f.endsWith('404.html') && !/<link rel="canonical"/.test(html)) errors.push(`${f}: missing canonical`);
  if (/<script(?![^>]*type="application\/ld\+json")[^>]*src="https?:/i.test(html)) errors.push(`${f}: third-party script`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) errors.push(`${f}: <img> without alt`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`check-dist: ${files.length} pages OK`);
