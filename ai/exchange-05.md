---
id: 5
date: 2026-12-06
tool: Claude (claude.ai, code workspace)
model: Claude Opus 5.5
stage: refactoring
---
## Prompt summary

Asked the AI to simplify `main.js` and `style.css` without changing behaviour or appearance.

## Exact prompt

> Сделай рефакторинг кода сайта: упрости main.js и style.css, ничего не ломая

## Complete response

(reply in Russian; translated)

Before changing anything the AI took 12 reference screenshots of the local site (375 / 768 / 1280 px × kk / ru / en, the form with errors, the form after a valid submit, the open mobile menu).

**style.css** (213 → 202 lines). After several design iterations the file had rules appended at the end that overrode earlier ones (`.hero`, `.lead`, `.meta`, `.card-link`), three separate `@media (min-width: 640px)` blocks, two `prefers-reduced-motion` blocks and an unused class `.plain-list`. The AI:
- reorganised the file into 9 numbered parts (tokens, base, header, layout, components, contact, footer, breakpoints, motion);
- merged each overridden rule into one place;
- grouped the common "panel" look of `.card`, `.stat`, `.tag-group`, `.plans-list li` into one rule;
- merged the media queries and reduced-motion rules into one block each;
- removed the unused `.plain-list`.

**main.js**. The AI:
- replaced the long `if / else if` chain in `renderList` with a table of small renderer functions (`RENDER.list / stats / tags / timeline / cards`), so a new list type is one new function;
- added helpers `$`, `each`, `externalLink`, `setMessage`, `validate` and removed repeated code (three separate re-translation loops became one `[data-key]` loop; the two Gmail / Instagram link builders now share `externalLink`);
- split the form handler into `validate` and `showSendChoices`;
- simplified `initialLanguage` (one ordered list of candidates: URL → saved choice → browser language → English).

Behaviour kept: same markers, same texts, same security rules (only `textContent`, only `https` external links with `noopener noreferrer`).

Verification by the AI: `check_site.py` 46/46, `check_stories.py` 5/5, `check-content.js` OK, all 12 screenshots compared pixel by pixel with the reference — **identical**; extra check: switching language after a validation error and after a valid submit re-translates the messages and buttons; no JavaScript errors. CSS/JS links bumped to `?v=4` so browsers load the new files.

## Output used

All of it: the new `src/css/style.css` and `src/js/main.js`, `?v=4` in `index.html` and `404.html`.

## Problems found

No visual or behaviour differences were found. `main.js` grew slightly (282 → 292 lines) because of comments and named helpers — accepted, because each function now does one thing and is easier to explain.

## Changes made

Uploaded the new files; commit "Refactor main.js and style.css without visual changes".

## Verification sources

Pixel comparison of 12 screenshots before/after, `scripts/check_site.py`, `scripts/check_stories.py`, `scripts/check-content.js`.
