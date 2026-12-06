# Agent instructions

## Scope

Personal website of Banu Baimakhan for KBTU Software Engineering TSIS #01. One static page (`src/index.html`) with sections intro, education, subjects, skills, activities (experience), projects, plans, contact, privacy, plus `src/404.html`. Languages: kk, ru, en. No login, no backend, no database, no external libraries or CDNs.

## Commands

- Preview: `cd src && python3 -m http.server 8000`
- Translation consistency: `node scripts/check-content.js`
- Browser checks: `python3 scripts/check_site.py <url>` and `python3 scripts/check_stories.py <url>`

Run all three before every commit that touches `src/`.

## Conventions

- All visible text lives in `src/js/content.js` under `kk`, `ru`, `en` with identical keys. Never hard-code text in `main.js`. Markup uses `data-i18n`, `data-i18n-attr`, `data-i18n-list`.
- Do not rename or remove: `data-testid="lang-kk|lang-ru|lang-en|menu"`, `data-section="…"`. Language switching must set `<html lang>`.
- Insert text with `textContent`, never `innerHTML`.
- No inline `<script>` or `style=""` (Content-Security-Policy allows only same-origin files).
- Mobile-first CSS; no horizontal scrolling at 375 px; visible focus styles; every image needs `alt`.
- Use only `https://` URLs. Never commit secrets, passwords, phone numbers, addresses, grades or documents.
- Never invent facts about the owner. Unknown information stays as `TODO` and is asked from the owner.
- Commit messages: imperative, short, one change per commit (e.g. `Add Kazakh privacy text`).

## Acceptance criteria

The acceptance criteria are AC-01…AC-10 in `docs/requirements.csv`; their tests are in `docs/tests.csv`. A change is done when all checks pass, kk/ru/en are complete, and no `TODO` remains visible on the page.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
