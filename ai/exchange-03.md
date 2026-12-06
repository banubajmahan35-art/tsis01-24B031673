---
id: 3
date: 2026-12-06
tool: Claude (claude.ai, with the Claude desktop app browser pane)
model: Claude Opus 5.5
stage: testing
---
## Prompt summary

I sent a screenshot of the fixed live site; the AI tested the deployed site against the Submission Guide website rules in a real browser.

## Exact prompt

(no text — screenshot of https://banu24b031673.free.nf/?i=1&lang=ru showing the styled Russian version)

## Complete response

The AI opened `http://banu24b031673.free.nf/` in the browser pane and ran checks as JavaScript on the live page. Results it returned:

- page opened as `https://` (http → https works);
- `meta charset` and viewport present; all 8 `data-section` blocks present;
- `lang-kk` → `<html lang="kk">`, title «Бану Баймахан — жеке сайт»; `lang-ru` → `ru`, «Бану Баймахан — личный сайт»; `lang-en` → `en`, «Banu Baimakhan — personal website»;
- first run reported 169 px horizontal overflow, but the viewport width was 0 because the browser pane was hidden — not a real defect; re-run with a 375 × 812 mobile viewport: overflow 0 px in kk / ru / en, menu button visible;
- no images without alt, no `http://` assets; `css/style.css`, `js/content.js`, `js/main.js`, `404.html` → 200; unknown page → 404 with the custom three-language page;
- only cookie: `__test` (InfinityFree bot protection);
- 7 `TODO` placeholders still visible.

## Output used

The hosted test results for T-13, T-14, T-15 and the cookie check for R-04.

## Problems found

The first overflow result (169 px) was a false alarm caused by a hidden browser pane (width 0); the AI noticed and re-tested at 375 px. Placeholders still on the page.

## Changes made

Recorded results in `docs/tests.csv`, `docs/04_testing.md`, `docs/06_deployment.md`; privacy wording confirmed.

## Verification sources

My neighbour's test on an iPhone (T-17), my own check on the laptop, `docs/tests.csv`.
