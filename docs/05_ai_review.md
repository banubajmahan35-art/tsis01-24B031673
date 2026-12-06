# AI workflow and agentic review

## Context given to the agent

The agent (Claude, model Claude Opus 5.5, in claude.ai with a code workspace) received:

- the assignment `Lesson 14 - Software Engineering - TSIS 01.pdf` and `TSIS_01_Submission_Guide.pdf`;
- the course repository template (`tsis01-template.zip`) as the repository map;
- the constraints: free InfinityFree hosting, kk / ru / en, automated-check markers, privacy rules, deadline;
- the requirements (`docs/requirements.csv`) and the current files in `src/`.

It was asked to review the code against the requirements, security, accessibility and maintainability, and to back findings with checks that can be re-run (`scripts/`).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add a favicon; otherwise every visit requests `/favicon.ico` and gets a 404 on the host | accepted | Avoids a missing-file error in the hosted environment; inline SVG adds no extra file | `src/index.html` `<link rel="icon">`; T-12 |
| R-02 | Force HTTPS and add basic security headers with `.htaccess` (InfinityFree supports it) | accepted | Guide requires every URL to work over HTTPS; headers are cheap protection | `src/.htaccess`; T-14 |
| R-03 | Add a Content-Security-Policy that only allows the site's own scripts and styles; move the inline `style` attribute in `404.html` into CSS so the policy can be strict | accepted | Limits damage from any injected script; verified no CSP console errors after the change | `src/index.html`, `src/404.html`, `src/css/style.css`; console check 6 Dec |
| R-04 | Privacy text said "this site uses no cookies"; InfinityFree's bot protection can set its own cookie, so the claim may be false. Agent rewrote it as "the host may set a technical cookie" | corrected | The agent's wording was a guess. On the deployed site the only cookie is `__test`, set by InfinityFree's bot protection; the site itself sets none, so the corrected sentence matches reality | `src/js/content.js` privacy text in kk / ru / en; DevTools screenshot in `docs/evidence/` |
| R-05 | Increase `scroll-margin-top` because the sticky header is taller on mobile (89 px vs 72 px margin) and could cover section headings | rejected | Measured: after tapping Education on a 375 px screen the heading is at 128 px from the top, below the 89 px header, because each section has 56 px top padding. Not a real defect | `scripts/check_stories.py` AC-05; measurement 6 Dec |
| R-06 | Do not ship placeholder content; the automated check must fail while `TODO` is visible | accepted | Prevents false or unfinished claims (T2 risk "false claims") | T-09 / AC-09, D-01 |
| R-07 | Final review: sections waiting for the scroll animation stay transparent when the page is printed or saved as PDF | accepted | Content must never be hidden; verified opacity 1 in print mode after the fix | `src/css/style.css` part 10; print-media check 6 Dec |
| R-08 | Final review: index.html keeps English fallback text that can silently drift from `content.js`; generate it automatically with a build step | corrected | A build step contradicts DD-02 (no build tools). Instead `scripts/check-content.js` now compares all 36 fallback texts with `content.js` (en) and fails on any difference — tested by changing one text on purpose | `scripts/check-content.js` |
| R-09 | Final review: the Russian heading «Сәлем! Я Бану.» mixes a Kazakh word into a Russian page; mark it with `lang="kk"` or translate it | rejected | The Kazakh greeting is my deliberate, approved wording; marking one word would need HTML inside `content.js`, which breaks the rule "text only through textContent" (security) | `src/js/content.js` ru.intro.title |
| R-10 | Final review: check that the security headers from `.htaccess` really reach visitors on InfinityFree | accepted | Verified on the live site: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Cache-Control: no-cache` on HTML, CSS and JS; the meta CSP blocked an injected inline script during the accessibility test | hosted check 6 Dec; `docs/04_testing.md` |

**Final review summary (6 Dec 2026, exchange 06):** automated accessibility check (axe-core, WCAG 2 A/AA + best practices) on kk 375 px, ru 1280 px and en 1280 px — 0 violations, 43 passed rules each; page weight 51.5 KB (NFR-06: < 300 KB); all requirements FR-01…FR-13 and NFR-01…NFR-08 traced to tests, with browser compatibility checked in Chrome and on iPhone Safari only (Firefox/Edge: T-16). **My verification:** I opened the live site after each change and read every finding before deciding; the decisions above are mine.
