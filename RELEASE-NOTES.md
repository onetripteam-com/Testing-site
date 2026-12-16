# MAHA release candidate

Static GitHub Pages package; no build step. Original content directory is byte-identical to the uploaded baseline. No changes to unlock evaluator or content. No files removed.

## Verification
- Node suite: 152 passed, zero failures.
- All 10 content JSON files validated; JavaScript syntax checked.
- Full Node Playwright smoke suite blocked by missing Playwright npm package. Isolated Python Chromium rerun did not complete within the execution window; previous pass reported successful requested viewport checks. Do not treat this as full-site verification.

## Changes
- Network-first content and versioned cache-first assets; avoid install-time art downloads; cache lookup respects query strings.
- Reader controls, saved P.S. choice and page progress, reading comfort.
- Exclusive recorded-media and radio atmosphere ownership, stale release protection, ambient suppression while focused media plays, persistent captions, stalled video fallback.
- Room image dimensions, on-demand alternate room images.
- Backup validation for reading and audio preferences, studio validation, CI JSON checks.

## Before publishing
Run `npm test`, `node scripts/check-content.mjs`, then `npm install --no-save playwright@1.56.1` and `npx playwright install --with-deps chromium webkit`. Run the smoke scripts in `.github/workflows/quality.yml` and inspect overlap screenshots at 360x800 and 390x844. Review media transitions on iOS; native media fade-out and all synthesized sound sources are not fully unified. CSS cascade retained deliberately pending visual comparison. Existing cross-world keepsakes retained; full integration verification pending. Studio is publicly reachable by URL; robots/noindex are not authentication. Deploy via a review branch and merge only after QA. No live deployment performed.
