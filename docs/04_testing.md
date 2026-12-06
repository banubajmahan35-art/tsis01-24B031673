# Testing, security and quality

Full test list with results: [`tests.csv`](tests.csv). Every acceptance criterion AC-01…AC-10 appears at least once.

## Automated checks

| Script | What it checks | How to run |
| --- | --- | --- |
| `scripts/check_site.py` | Submission Guide rules in a real browser (Chromium, Playwright), desktop 1366 px and mobile 375 px: `meta charset`, viewport, all 8 `data-section` blocks, `lang-kk/ru/en` buttons change `<html lang>` and title, no horizontal scroll, alt text, no `http://` assets, form validation, no JS errors, no missing files. Saves screenshots to `docs/evidence/auto/` | `python3 scripts/check_site.py <URL>` |
| `scripts/check_stories.py` | AC-04, AC-05, AC-08, AC-09, AC-10 | `python3 scripts/check_stories.py <URL>` |
| `scripts/check-content.js` | kk / ru / en have identical keys and list lengths; counts TODO placeholders | `node scripts/check-content.js` |

Results on the local build, 6 Dec 2026: `check_site.py` 46/46 passed; `check_stories.py` 4/5 passed — AC-09 **failed** because placeholder text was still on the page (see defects). `check-content.js`: structure identical in all three languages.

Results on the public HTTPS URL (https://banu24b031673.free.nf/, 6 Dec 2026). The checking environment could not reach the host with a script, so the same checks were run as JavaScript in a real browser (Claude desktop app browser pane) on the live site:

- `meta charset`, viewport, all 8 `data-section` blocks: present.
- `lang-kk` / `lang-ru` / `lang-en`: `<html lang>` = kk / ru / en, titles translated.
- 375 px viewport: horizontal overflow 0 px in all three languages; menu button visible.
- No images without `alt`, no `http://` assets; `css/style.css`, `js/content.js`, `js/main.js` → HTTP 200.
- `http://` address opens as `https://`; unknown page `/nope-xyz` → HTTP 404 with the custom three-language page.
- At that moment 7 `TODO` placeholders were still visible (T-09 / D-01); fixed later and re-tested (T-19).
- Cookies set on the hosted site: only `__test` (InfinityFree bot protection) — confirms the corrected privacy text (R-04).

## Manual user testing

- **Tester:** my neighbour (not involved in the project), 6 December 2026.
- **Device / browser:** iPhone 17 Pro Max, Safari, on the public site https://banu24b031673.free.nf/.
- **Tasks given:** open the site, switch KZ / RU / EN, find Projects and Contact, try to send a message.
- **Observations:** language switching, navigation and reading were comfortable. **Problem:** after she filled in name, email and message and pressed the button, nothing was sent and it was not clear how to send the message.
- **Cause:** the form opened a `mailto:` link automatically; on a phone without a configured mail app this does nothing visible.
- **Change:** the button now says "Prepare email" and shows two clear choices — "Open in mail app" and "Open in Gmail" (web link that works in any browser) — plus the email address as text (D-05, T-21).
- **Re-check on her phone:** she opened the updated site again (screenshot `docs/evidence/hosted-iphone-safari-en.png`, 20:26); the form fix itself was verified by the automated test T-21, a second form test on her phone was not done before the deadline.

## Defects and corrections

| ID | Found by | Defect | Correction | Status |
| --- | --- | --- | --- | --- |
| D-01 | T-09 (automated) | Placeholder (TODO) text visible in education, subjects, activities and plans | Real school and subjects added in kk / ru / en; T-19 PASS | Fixed |
| D-02 | Agentic review R-04 | Privacy text said "no cookies", but the free host may set a bot-protection cookie | Text corrected in kk / ru / en; to be confirmed on the hosted site | Fixed locally |
| D-05 | Manual test with neighbour, T-17 | On iPhone Safari the contact form seemed to do nothing: the automatic `mailto:` did not open a mail app | Form shows "Open in mail app" and "Open in Gmail" buttons instead of redirecting automatically; texts in kk / ru / en | Fixed (T-21) |
| D-07 | Hosted site after update | New texts did not appear: the browser kept the old cached `content.js`, and some files had been uploaded into an extra folder | Added version parameters (`?v=3`) to CSS/JS links and `Cache-Control: no-cache` for html/css/js in `.htaccess`; re-uploaded directly into `htdocs`; T-22 PASS | Fixed |
| D-06 | Hosted site, 6 Dec ~19:35 | Site returned 403 Forbidden: after re-downloading, the browser had saved the file as `index (1).html`, so `htdocs` had no `index.html` | Renamed the file to `index.html` in File Manager; lesson: check file names after every upload | Fixed |
| D-04 | Deployment, T-13 | First upload put `style.css`, `content.js`, `main.js` directly in `htdocs`; the page looked for `css/` and `js/`, so it was unstyled and sections were empty | Created `htdocs/css` and `htdocs/js`, moved the files; re-checked | Fixed |
| D-03 | Agentic review R-01 | Browser requested `/favicon.ico`, which would be a 404 on hosting | Inline SVG favicon added | Fixed |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the free InfinityFree subdomain is covered by the host's system-wide certificate (custom certificates are not offered for free subdomains); `src/.htaccess` redirects every http:// request to https:// (checks `X-Forwarded-Proto` because the host is behind a proxy). No `http://` assets (checked automatically). Confirmed on the public URL (T-14).
- **Security headers:** Content-Security-Policy meta tag (only own scripts and styles), `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` via `.htaccess`; directory listing disabled.
- **Input validation:** the only input is the contact form. Name required (max 80), email checked with a pattern (max 120), message 10–1000 characters; errors are shown in the current language with `aria-invalid` and `aria-live`. All text is inserted with `textContent`, never `innerHTML`, so no script injection. Nothing reaches a server.
- **Secrets:** none are needed (static site, `mailto:`). FTP/hosting passwords are not in the repository; history checked (T-18).
- **Authentication:** not implemented — no private content exists (`has_auth: false`).
- **Graceful failure:** missing translation keys fall back to English; blocked `localStorage` is caught; without JavaScript the English text and a notice are shown; custom 404 page with links home in three languages.
- **Backup:** full source in the public GitHub repository (tag `v1.0`) and a local copy; the hosted files can be re-uploaded from `src/` at any time.
