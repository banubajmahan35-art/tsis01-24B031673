# Content, privacy and ethics

## Content inventory (kk, ru, en)

All texts live in `src/js/content.js`; each item exists in all three languages (checked by `scripts/check-content.js`).

| Section | Item | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| intro | Name, short introduction | ✓ | ✓ | ✓ | Written by me |
| education | KBTU, Information Systems (School of IT and Engineering), 3rd year, study on a grant | ✓ | ✓ | ✓ | Me |
| education | IQanat High School of Burabay, graduated 2024 | ✓ | ✓ | ✓ | Me |
| subjects | Software Engineering; Principles of Programming I–II; Algorithms and Data Structures; Computer Systems Architecture | ✓ | ✓ | ✓ | Me, from my KBTU study plan (grades omitted) |
| activities | Internships at BI Group, Almaty (Feb 2026, Aug 2026); swimming, films; state grant and akimat grant for KBTU; volunteer curator at IQanat (admission tests to IQanat High School of Burabay) | ✓ | ✓ | ✓ | Me |
| projects | Own business: online invitation websites and AI videos; online education centre (NIS prep for grades 6–7, ~300 students); IQ Club (organisational and internal affairs manager); this website | ✓ | ✓ | ✓ | Me; partners described only as "a Harvard University alumna", without names |
| skills | Python, C++, SQL, Excel, Power BI; Kazakh, Russian, English, Turkish, learning French | ✓ | ✓ | ✓ | Me |
| plans | Bachelor's degree at KBTU, IELTS, master's degree abroad (e.g. China), grow my own business | ✓ | ✓ | ✓ | Me |
| contact | Public email address | ✓ | ✓ | ✓ | Me |
| privacy | Privacy statement | ✓ | ✓ | ✓ | Me |
| UI | Navigation, buttons, form labels, validation messages, page title and description | ✓ | ✓ | ✓ | Me, drafted with AI and reviewed by me |
| Images / icons | None. Menu icon is drawn with CSS | — | — | — | Me |
| Fonts | System fonts only (no download) | — | — | — | Operating system |

## Public / private / omitted

| Personal detail | Classification | Reason |
| --- | --- | --- |
| Full name | Public | Needed for a personal site |
| University, major, study years | Public | Required content |
| High school name and city | Public | Required content; no class, no address |
| Completed subjects | Public | Required; **grades omitted** |
| Grants won (akimat grant, state grant) | Public | Achievement; no grant documents, amounts or certificates |
| Hobbies (swimming, films) | Public | Required content |
| Email (separate study/public address) | Public | Contact method |
| Student ID | Omitted from site | Appears only in repo name and form, as required by the course |
| Phone number, home address, WhatsApp | Omitted | Privacy; WhatsApp links expose the phone number |
| Telegram username | Public | Contact without a phone number |
| Grades, GPA, transcript, school certificate number and score, ID documents | Omitted | Course rule and privacy; used only privately to list subject names and the school |
| Personal photos, photos of other people | Omitted | No photo is needed; avoids permission issues |
| Names of the two project partners (Harvard alumnae), students, parents | Omitted | Publishing them needs their permission; the site says only "a Harvard University alumna" |
| Public Instagram pages of the education centre (dana.education_kz) and IQ Club (iqclub.kz) | Public (link only) | Public business pages; tracking parameters removed from the URLs; partners' personal names still not published |

## Permissions

No names or photos of other people are published. My two project partners are mentioned only as "a Harvard University alumna", which does not identify them by name; if names are added later, written permission from each person will be obtained first.

## Risk assessment: oversharing, copyright, false claims, bias, account security

- **Oversharing.** Risk: AI drafts tend to add details (age, city district, employer names). Control: classification table above; no names of other people; no phone/address/grades; grants mentioned without documents or amounts.
- **Copyright.** Risk: copying another site's design or using stock photos without a license. Control: own design, no images, system fonts, no third-party libraries; reused items (none so far) must be listed in `LICENSES.md`.
- **False claims.** Risk: generated text invents achievements or skills. Control: placeholders marked `TODO` instead of invented facts; I review every sentence; T-09 fails while any placeholder remains.
- **Bias in generated text.** Risk: AI makes the text overly promotional or uses stereotyped wording; machine Kazakh can sound unnatural. Control: neutral factual tone; I rewrite Kazakh and Russian myself.
- **Account security.** Risk: hosting/GitHub accounts or FTP passwords leak. Control: strong unique passwords and 2FA on GitHub; FTP password never committed; no secrets in `submission/04_Demo.txt`; repository history checked (T-18).

## Contact method

A public email address (banubajmahan35@gmail.com) and a Telegram username link (https://t.me/b_banuuu), which does not show a phone number. WhatsApp was deliberately not added because a WhatsApp link always contains the phone number and a form that only opens the visitor's own mail app (`mailto:`). Nothing is sent to or stored on the server, so no personal data of visitors is collected.
