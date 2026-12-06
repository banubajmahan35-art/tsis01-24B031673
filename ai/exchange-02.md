---
id: 2
date: 2026-12-06
tool: Claude (claude.ai, code workspace)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary

Asked the AI to complete the assignment according to the lesson PDF and format everything according to the Submission Guide.

## Exact prompt

> You must complete the form provided via the MS Forms link. This is MANDATORY.
> Failure to do so will result in a score of 0.
> All assignments are graded exclusively based on this form.
> First, complete the assignment as described in "Lesson 14 - Software Engineering - TSIS 01.pdf," then format it according to the "TSIS #01 Submission Guide.pdf" for submission and grading.
>
> Read the instructions in the file "TSIS #01 Submission Guide.pdf 1" carefully.

## Complete response

First message (before working):

> Поняла. Это сообщение преподавателя, и форма в MS Forms обязательна: без неё будет 0. Начинаю собирать весь репозиторий строго по Submission Guide: сайт на трёх языках со всеми метками для автопроверки, все docs, CSV, диаграммы, README, AGENTS и LICENSES. Там, где нужны ваши личные данные, пока ставлю пометки [ЗАПОЛНИТЬ]. …

Final message (after generating and testing the files; a zip of the repository was attached):

> Я собрала репозиторий по структуре из Submission Guide. Сайт работает на трёх языках, все метки для автопроверки на месте. Проверка в браузере на локальной копии прошла 46 из 46. Ещё одна проверка падает (T-09), потому что на сайте пока остаются заглушки TODO: я не стала придумывать за вас факты. … Что внутри: сайт (src/) — одна страница из 8 разделов, кнопки KZ/RU/EN, мобильное меню, форма связи, страница 404, переадресация на HTTPS; документы для T1–T8; первый промпт и первая версия кода в docs/evidence/. … Что сделать вам: прислать личные данные; InfinityFree; GitHub (коммитить частями); ручной тест с другим человеком, скриншоты, чекпоинты, рефлексия своими словами; обмены с ИИ 03–06; в конце PDF, презентация, тег v1.0 и форма.

The generated files are part of the response and are saved in `docs/evidence/first-output/`.

## Output used

The website structure (one page, 8 sections with `data-section`, language buttons with `data-testid`), the text dictionary in `js/content.js`, the language-switching logic, the mobile menu, the mailto contact form, the check scripts and the document drafts.

## Problems found

- The AI did not know my major, school, other subjects, hobbies, plans or email, and left `TODO` placeholders instead of inventing them (correct, but the site was not publishable yet — T-09 FAIL).
- Some Kazakh and Russian wording needed my review.
- Document sections that depend on real events (manual testing, checkpoints, reflection) were left for me to fill in.

## Changes made

I supplied my real data in several messages (student ID, group, major, school, subjects, hobbies, grants, internships at BI Group, languages, skills, projects, plans, email, Telegram, Instagram links of the education centre and IQ Club); the AI put it into kk / ru / en and I checked the texts. The AI removed the placeholders and did not publish grades or document numbers visible on my screenshots.

## Verification sources

`scripts/check_site.py` (46/46 on the local build), `scripts/check_stories.py` (4/5, AC-09 failed because of placeholders), `node scripts/check-content.js`, my own reading of every text in three languages, the Submission Guide's website rules.
