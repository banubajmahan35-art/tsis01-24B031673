---
id: 1
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

Asked the AI to read the assignment, the Submission Guide and the repository template and explain exactly what has to be done for the 8 assessed tasks.

## Exact prompt

Attached: `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`, `TSIS_01_Submission_Guide_1.pdf`, `tsis01-template_1.zip`.

> корокче этот тсис на 8 пойнтов , и мне надо все четко и детально и правильно сделать, что мне нужно сделать

## Complete response

(original language: Russian; the deliverables table is condensed into one paragraph here)

Дедлайн **сегодня, 6 декабря, 23:59**, осталось примерно 7 часов. «8 пойнтов» — это 8 оцениваемых заданий (T1–T8). Сдаёте две вещи: **публичный репозиторий на GitHub** и **ответ в Microsoft Forms**. Если репозиторий или файлы оформлены не по формату, работу отклонят без права пересдачи. Поэтому структуру папок и имена файлов из шаблона менять нельзя.

## Что нужно сдать

**1. Сайт-визитка о себе на трёх языках (kk / ru / en)**, размещённый на InfinityFree и открывающийся по HTTPS.
- Обязательные разделы: приветствие, образование (KBTU, специальность, школа), пройденные предметы, хобби и достижения, проекты, планы, контакты, заявление о приватности.
- Нельзя публиковать телефон, адрес, оценки, документы и личные фото.
- Сайт проверяет скрипт, поэтому в коде обязательны:
  - кнопки `data-testid="lang-kk"`, `"lang-ru"` и `"lang-en"` на каждой странице;
  - при переключении языка меняется `<html lang>`;
  - у блоков стоят `data-section` = intro, education, subjects, activities, projects, plans, contact, privacy;
  - на ширине 375 px нет горизонтальной прокрутки, у всех картинок есть alt.

**2. Документы в репозитории** (шаблон, который вы прислали): таблица T1–T8 — `01_requirements.md` + `requirements.csv` (не меньше 8 FR, 6 NFR, 6 user stories с Given/When/Then, 2 итерации); `02_content_privacy.md`; `03_design.md` + `diagrams/`; `src/`, `README.md`, `AGENTS.md`, `LICENSES.md`, первый промпт и первый результат в `evidence/`; полный перевод на 3 языка; `04_testing.md` + `tests.csv` (не меньше 12 тестов, тестирование хотя бы с одним другим человеком); `ai/exchange-01…06.md` + `05_ai_review.md` (3 принятых, 1 исправленный, 1 отклонённый совет); `06_deployment.md`, `07_reflection.md` (400–600 слов).

**3. Папка `submission/`:** `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`.

**4. Финал:** создать тег `v1.0` и запушить его; заполнить форму в Teams: ID, ФИО, группа, URL сайта, URL репозитория, полный SHA коммита из 40 символов, название вайб-платформы.

## Что делать прямо сейчас (по порядку)

1. Сначала InfinityFree: зарегистрируйтесь, создайте бесплатный поддомен и включите бесплатный SSL.
2. GitHub: создайте публичный репозиторий `tsis01-<ваш ID>` и загрузите в него шаблон. Коммитьте часто.
3. Сайт: сгенерируйте первую версию на вайб-платформе; точный промпт и первый результат сохраните в `docs/evidence/`.
4. Документы и CSV.
5. Загрузка и проверка: загрузите сайт на хостинг, проверьте на телефоне и ПК, покажите другому человеку, сделайте скриншоты.
6. Сдача: PDF, презентация, тег, форма.

**Про честность.** В правилах прямо сказано: указывать только реальные тесты, реальные диалоги с ИИ и реальные чекпоинты. Если чекпоинтов с преподавателем не было, в `08_checkpoints.md` так и пишем.

## Что я могу сделать за вас

Готовый код сайта со всеми нужными метками, все `.md` и `.csv`, диаграммы Mermaid, затем PDF-отчёт и презентацию. Для этого пришлите: Student ID, группу, имя; специальность и курс, школу; 4–6 пройденных предметов; хобби, достижения, внеучебные дела; проекты; планы; контакт для сайта (email, без телефона).

## Output used

The task table and the ordered plan; I started with the InfinityFree account and SSL because certificate issuing can take time.

## Problems found

The AI first misread my earlier short message as being about a school math test and asked a clarifying question; after the files were attached the answer matched the assignment.

## Changes made

None to code — this exchange produced the plan and backlog order used in `docs/01_requirements.md`.

## Verification sources

Checked the plan against `Lesson 14 … TSIS 01.pdf` (slides 17–53) and `TSIS_01_Submission_Guide.pdf` (repository structure, file formats, website rules, final checklist).
