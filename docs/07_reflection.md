# Reflection (400-600 words)

## From first prompt to launch

My first prompt was short and vague: I attached the assignment, the submission guide and the repository template and asked the AI to tell me exactly what to do. The first answer gave me a plan and a list of deliverables. When I asked it to complete the work, the first usable output was a one-page website with three languages, the markers required for automated checking, the documents and test scripts. It did not know anything about me, so it left placeholders instead of inventing facts.

After that the site changed step by step. I gave my real education, subjects, grants, internships at BI Group, languages, skills, projects and plans, and the content grew from a short card into a real profile. I added a skills section, Instagram links for the education centre and IQ Club, and Telegram as a contact. I decided not to add WhatsApp, because its link shows my phone number, and I did not publish my grades or document numbers although they were visible on the screenshots I used.

## What I verified

I did not trust "it works" without checking. The scripts checked the Submission Guide rules in a real browser on desktop and on a 375 px phone screen. On the hosted site I checked that the http address opens as https, that the language buttons change the page language and that the custom 404 page works. The checks found real problems: placeholder text was still visible (D-01), and after my first upload the site had no styles because I put the CSS and JavaScript files in the wrong folder (D-04). Later the site returned 403 because the browser had saved my upload as `index (1).html` (D-06), and once new texts did not appear because the browser kept old cached files (D-07); I learned to check file names and to add version numbers to CSS and JavaScript links. The most useful test was with my neighbour on her iPhone in Safari: switching languages was easy, but she could not understand how to send a message through the form, because the automatic mailto link did nothing on her phone (D-05). After the fix the form shows two clear buttons, "Open in mail app" and "Open in Gmail". I also checked the AI's suggestions instead of accepting all of them: I rejected the suggestion to change the scroll margin after measuring that the headings were not hidden, and I corrected the privacy text after seeing that the host sets its own `__test` cookie. Before submitting I asked for a refactoring, which I accepted only after 12 screenshots before and after were pixel-identical, and a final review, which found 0 accessibility violations and one real problem with printing.

## Remaining limitations

Without JavaScript only English text is shown. The contact form does not send messages from the server; the visitor sends the prepared email from their own mail app or Gmail. Free hosting has daily limits and shows a short browser check on the first visit. No teacher checkpoints took place, so the feedback came from tests, the AI review and the manual test.

## Next improvement

The next step is separate pages for each language so that search engines can index the Kazakh and Russian versions, and a projects page with screenshots of my invitation websites and AI videos, published only with my clients' permission.
