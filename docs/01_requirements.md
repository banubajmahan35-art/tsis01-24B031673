# Requirements baseline

Full list with stable IDs: [`requirements.csv`](requirements.csv) — 13 FR, 8 NFR, 8 user stories, 10 acceptance criteria, 2 iterations.

## Target audience

1. **Course teacher / assessors** — check education, subjects and the engineering evidence.
2. **Future employers and master's admissions in China** — mostly read English, want a quick picture of my studies and plans.
3. **Classmates, friends and family** — read Kazakh or Russian.

## User goals

- Understand in under a minute who I am, where I study and what I can do.
- Read everything in their own language (kk / ru / en) and switch language at any moment.
- Find projects and a safe way to contact me, on a phone or a computer.

## Scope

One-page static personal website with nine sections (intro, education, subjects, skills, experience/activities, projects, plans, contact, privacy), a 404 page, three complete language versions, a client-side validated contact form that opens the visitor's mail app, hosting on an InfinityFree subdomain over HTTPS.

## Constraints

- Free tools only: InfinityFree hosting and subdomain, free tier of the vibe-coding platform, public GitHub repository. No purchased hosting, domain or subscription.
- InfinityFree free hosting: static files and PHP only, file-size and daily-hit limits; SSL certificate must be issued in the control panel.
- Individual work, deadline 6 December 2026 23:59 (UTC+5).
- Automated grading markers required: `data-testid="lang-kk|ru|en"`, `data-testid="menu"`, `data-section="…"`, correct `<html lang>`.
- Truthful information only; no phone, address, grades, documents or private photos.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | AI generates invented facts about me | High | High | Every sentence reviewed by me; placeholders marked TODO until real data is added; check script finds TODO |
| RK-02 | Poor machine translation into Kazakh | Medium | High | I review the Kazakh and Russian texts myself |
| RK-03 | SSL on InfinityFree not ready before deadline | Medium | High | Create account and request SSL first |
| RK-04 | Personal data leaks into public repo | Low | High | Privacy classification (T2); manual history check (T-18) |
| RK-05 | Deadline is short | High | Medium | Prioritised backlog; must-have items first |

## Exclusions

- No login / authentication (`has_auth: false`): no private content is needed, and a cosmetic login gets no credit.
- No database, no server-side storage of messages, no analytics or cookies.
- No blog, CMS or additional languages beyond kk / ru / en.

## Backlog and iterations

| Priority | Item | Covers | Iteration |
| --- | --- | --- | --- |
| 1 | Page skeleton with 8 sections and markers | FR-04…FR-09, FR-11 | 1 |
| 2 | Language switcher kk / ru / en + html lang | FR-01, FR-02 | 1 |
| 3 | Responsive layout and mobile menu | FR-12, NFR-01 | 1 |
| 4 | Real content in 3 languages | FR-05…FR-09, NFR-04 | 1 → 2 |
| 5 | Remember language, ?lang= URL | FR-03 | 2 |
| 6 | Contact form with validation | FR-10, NFR-05 | 2 |
| 7 | Accessibility pass (skip link, focus, aria) | NFR-03 | 2 |
| 8 | Content-consistency script, automated checks | NFR-07, T6 | 2 |
| 9 | Deploy to InfinityFree, HTTPS, test hosted site | NFR-05, T8 | 2 |

**Iteration 1** — structure, language switching, responsive layout, first content.
**Iteration 2** — remembered language, contact form, accessibility, automated checks, real content, deployment.

No teacher checkpoints took place (see [`08_checkpoints.md`](08_checkpoints.md)); what changed between iterations is recorded there and in `04_testing.md` (defects D-01…D-07).
