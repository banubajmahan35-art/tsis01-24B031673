---
id: 6
date: 2026-12-06
tool: Claude (claude.ai, code workspace + Claude desktop app browser pane)
model: Claude Opus 5.5
stage: review
---
## Prompt summary

Asked the AI agent for a final review of the code against the requirements, security, accessibility and maintainability.

## Exact prompt

> Сделай финальное ревью кода по требованиям, безопасности, доступности и поддерживаемости

## Complete response

(reply in Russian; translated)

**Checks run by the agent**
- Accessibility: axe-core (WCAG 2 A/AA + best practices) on kk 375 px, ru 1280 px, en 1280 px — **0 violations**, 43 rules passed each time.
- Security: the meta Content-Security-Policy really blocked an injected inline script (the test tool had to switch CSP off to run). On the live site the headers from `.htaccess` are present: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cache-Control: no-cache` (HTML, CSS, JS). All text goes through `textContent`; external links only `https` with `noopener noreferrer`; no secrets; no phone number.
- Requirements: FR-01…FR-13, NFR-01…NFR-08 mapped to tests; page weight 51.5 KB (NFR-06 limit 300 KB); 46/46 and 5/5 automated checks pass.
- Compatibility: Chromium (automated) and iPhone Safari (manual test). Firefox / WebKit engines were not available in the agent's environment, so T-16 is still open.

**Findings**
1. R-07: sections that wait for the scroll animation stay transparent when the page is printed or saved as PDF → add a print rule. *(fixed and verified: opacity 1 in print mode)*
2. R-08: English fallback text in `index.html` can drift from `content.js` → generate it with a build step.
3. R-09: Russian heading «Сәлем! Я Бану.» mixes a Kazakh word into a Russian page → mark it with `lang="kk"` or translate.
4. R-10: confirm that `.htaccess` headers reach visitors on InfinityFree. *(verified on the live site)*
5. Open item: test once in Firefox or Edge (T-16).

## Output used

Findings R-07, R-08 (in corrected form), R-10 and the open item T-16.

## Problems found

R-08 as suggested would add a build step, which contradicts my design decision DD-02 (no build tools). R-09 would require HTML inside `content.js`.

## Changes made

- R-07 accepted: print rule in `src/css/style.css` (part 10).
- R-08 corrected: instead of a build step, `scripts/check-content.js` now compares all 36 fallback texts in `index.html` with `content.js`; tested by changing one text on purpose (the script failed as expected).
- R-09 rejected: the Kazakh greeting is my approved wording; keeping text-only content is more important.
- R-10 accepted: result recorded in `docs/04_testing.md`.
- CSS/JS links bumped to `?v=5`.

## Verification sources

axe-core results, live header check, print-media check, `scripts/check-content.js`, `scripts/check_site.py`, `scripts/check_stories.py`; table in `docs/05_ai_review.md`.
