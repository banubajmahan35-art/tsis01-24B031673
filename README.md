# TSIS #01 personal website

## Student

- Name: Banu Baimakhan
- Student ID: 24B031673
- Group: Thu, 14 - 17
- Course: Software Engineering, KBTU

## Links

- Website: https://banu24b031673.free.nf/
- Repository: https://github.com/banubajmahan35-art/tsis01-24B031673
- Vibe-coding platform: Claude (claude.ai) — https://claude.ai/share/34790cbd-7ec6-4ffc-8b6e-728c7be0245f

## Scope

A one-page personal website in Kazakh, Russian and English: introduction, education, completed subjects, activities and achievements, projects, future plans, contact and privacy statement. Static HTML/CSS/JS, no framework, no login, hosted on an InfinityFree subdomain over HTTPS. Requirements: `docs/requirements.csv`; design: `docs/03_design.md`.

## How to run

```bash
# local preview
cd src
python3 -m http.server 8000      # open http://localhost:8000/

# checks (from the repository root)
node scripts/check-content.js                              # kk/ru/en have the same keys; counts TODO
pip install playwright && python3 -m playwright install chromium
python3 scripts/check_site.py http://localhost:8000/       # Submission Guide rules, screenshots
python3 scripts/check_stories.py http://localhost:8000/    # acceptance criteria AC-04..AC-10
```

Deploy: upload the **contents** of `src/` (including `.htaccess`) into `htdocs` on InfinityFree — see `docs/06_deployment.md`.

## Repository map

```
README.md, AGENTS.md, LICENSES.md, submission.json
src/                 website exactly as uploaded to htdocs
  index.html, 404.html, .htaccess, css/style.css, js/content.js (all texts), js/main.js
scripts/             automated checks (Playwright, Node)
docs/                01–08 reports, requirements.csv, tests.csv
  diagrams/          Mermaid sources: sitemap, sequence, component, use case; wireframes
  evidence/          initial prompt, first AI output, screenshots
ai/                  exchange-01.md … exchange-06.md
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
