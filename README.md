# edi-knowledge-hub

Source for the book's website and knowledge hub: payer-side U.S. healthcare EDI, in plain English and X12.

Static site built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions. It moves to AWS (private S3 + CloudFront) before anything is sold on it.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:4321/edi-knowledge-hub/
npm run build && npm run check:links
```

## Where things live

| Path | What |
|---|---|
| `src/config.ts` | Site name, pen name, book title, `noindex` switch. Change names here only. |
| `src/layouts/Base.astro` | Head (SEO, canonical, CSP meta, JSON-LD), header, footer notices |
| `src/pages/` | One file per page. `b/1/NN/` = permanent chapter companion addresses used by the book's QR codes |
| `src/data/jane.ts` | Single source for Jane's claim facts (timeline, playbooks). Update from the master case file |
| `src/data/glossary.ts` + `src/components/Term.astro` | Plain-English glossary and tap-to-open definitions (HTML popover, no script) |
| `src/data/playbooks.ts` | Playbook list for the index page |
| `src/content/*.html` + `src/styles/chapters/*.css` | Imported book chapters (generated, see below) |
| `scripts/import_chapter.py` | Imports a reviewed chapter HTML and strips editorial notes, `[VERIFY]` tags and draft sections |
| `scripts/check-dist.mjs` | CI gate: one H1, title, description, canonical, no editorial tags, no third-party scripts, every internal link and #anchor resolves |
| `scripts/requirements.txt` | Python deps for the local chapter import (`pip install -r scripts/requirements.txt`) |

## Content rules (this repo is public)

1. **Never commit manuscripts, drafts, course files or lab packs.** Anything pushed stays in git history even if deleted later.
2. **No X12 implementation-guide text, element-name tables or code-value tables** until X12 licensing is settled. Plain-English explanations and transaction numbers (834, 999, 277CA) are fine.
3. **No CPT/CDT descriptors.** Code numbers only, used for illustration.
4. **Synthetic data only.** Every person, organization, ID and file is fictional.
5. No open-source licence is granted: all content is © the author, all rights reserved.

## Decisions

- **System fonts on purpose.** No web fonts ship: zero font downloads and the fastest first paint. The plan's named fonts (Space Grotesk, Inter, JetBrains Mono) are dropped.
- **No analytics in Phase 0.** The Phase 0 gate (four of five test readers find the right answer unaided) is measured in five in-person reader sessions.
- **Companion answers are plain English** (no X12 element names or code values) until the X12 licensing question is settled.

## When the custom domain is bought

1. Add `public/CNAME` containing the domain.
2. In `.github/workflows/deploy.yml`, set `SITE_URL=https://<domain>` and `BASE_PATH=/` as env vars on the build step.
3. In `src/config.ts`, set `noindex: false`.
4. In repo Settings > Pages, enter the custom domain and tick **Enforce HTTPS**.
5. Only after that, generate the book's QR codes (they must use the custom domain, never `github.io`).
