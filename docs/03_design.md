# Design

## Sitemap and wireframes

- Sitemap: [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd)
- Desktop and mobile wireframes: [`diagrams/wireframes.md`](diagrams/wireframes.md)

## UML diagrams

- Sequence diagram (language switching): [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd)
- Component / class diagram: [`diagrams/component.mmd`](diagrams/component.mmd)
- Use cases (extra): [`diagrams/use-case.mmd`](diagrams/use-case.mmd)

All diagrams are editable Mermaid sources; they render on GitHub and at https://mermaid.live.

## Architecture and page structure

Static front-end, no build step, no framework, no server code:

```
src/
  index.html      semantic markup, 9 <section data-section="…"> (8 required + skills), data-i18n keys
  404.html        not-found page with links home in kk / ru / en
  css/style.css   mobile-first styles, two breakpoints (640 px, 1000 px)
  js/content.js   ALL texts: SITE_CONTENT.kk / .ru / .en (content separated from presentation)
  js/main.js      language switching, list renderers (stats, tags, timeline, cards), menu, form, scroll reveal
```

`index.html` contains English fallback text so the page is still readable without JavaScript.

## Navigation

Sticky header with name, language buttons and section links. On screens narrower than 1000 px the links collapse behind a menu button (`data-testid="menu"`, `aria-expanded`); the language buttons stay visible outside the menu so a visitor can always switch language. Every section is one click/tap away; "Back to top" in the footer; skip link for keyboard users.

## Language switching

1. On load, the language is taken from `?lang=` → saved choice in `localStorage` → browser language (kk/ru) → English.
2. `applyLanguage(lang)` sets `<html lang>`, replaces every `[data-i18n]` text, `[data-i18n-attr]` attribute (aria-labels, meta description), renders lists, updates `<title>` and `aria-pressed` on the buttons, saves the choice and updates the URL.
3. Missing keys fall back to English, so a missing translation never shows an empty element.

See the sequence diagram.

## Storage

Only the language choice (`site-lang`) is stored in the visitor's `localStorage`; storage errors are caught (private mode). No cookies, no database, no server-side storage. Contact messages are not stored: the form builds a `mailto:` link.

## Design decisions and trade-offs

**DD-01. One page + JavaScript dictionary instead of three separate HTML copies (`/kk/`, `/ru/`, `/en/`).**
- Pros: one structure to maintain, identical layout in all languages (checked by script), instant switching without reload, the visitor never loses their place.
- Cons: without JavaScript only English is shown; search engines index mainly the English text.
- Decision: accepted — the audience uses modern browsers and maintainability matters more for this project.

**DD-02. Plain HTML/CSS/JS without a CSS framework or build tools.**
- Pros: tiny page size, no dependencies to audit or license, works on InfinityFree by simple upload, I can explain every line.
- Cons: more CSS written by hand; no ready-made components.
- Decision: accepted.

**DD-03. `mailto:` form instead of a PHP mail form.**
- Pros: no visitor data stored or sent through my server, no spam handling, no secrets (SMTP passwords) needed; InfinityFree restricts PHP `mail()`.
- Cons: requires a mail app on the visitor's device.
- Decision: accepted; the email address is also shown as plain text.

## Reused components

None. No third-party code, fonts, icons or images are used (system font stack; menu icon drawn in CSS). See `LICENSES.md`.
