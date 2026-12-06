# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan, free subdomain) | Website hosting | https://banu24b031673.free.nf/ | Yes — free InfinityFree subdomains are covered automatically by the host's system-wide certificate (custom certificates are not available for them) |
| GitHub | Source repository | https://github.com/banubajmahan35-art/tsis01-24B031673 | Yes |
| Claude (claude.ai) | Vibe-coding / AI coding assistant | https://claude.ai/share/34790cbd-7ec6-4ffc-8b6e-728c7be0245f | Yes |

## Public URL

https://banu24b031673.free.nf/

## Release tag

`v1.0` — the full 40-character commit SHA (`git rev-parse v1.0`) is given in the submission form; a commit cannot contain its own SHA.

## Launch date

2026-12-06 (first upload ~18:00 UTC+5)

## Screenshots

- `docs/evidence/hosted-desktop-chrome-kk.png` — live site on a laptop, Chrome, Kazakh.
- `docs/evidence/hosted-iphone-safari-en.png` — live site on my neighbour's iPhone, Safari, English (6 Dec, 20:26).
- Automated screenshots of the local build: `docs/evidence/auto/`.

## Checks on hosted site

| Check | Result |
| --- | --- |
| Guide website rules (same checks as `check_site.py`, run in a browser on the live site) | PASS (first run still showed placeholder text, fixed later — T-19, T-22) |
| All three languages, Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly | PASS — see the Kazakh desktop screenshot («Сәлем! Мен Банумын.», «Ақпараттық жүйелер») |
| 404 page | PASS — custom page, HTTP 404 |
| Phone check on a real device | Done by my neighbour on iPhone 17 Pro Max, Safari (T-17): languages and navigation OK; contact-form problem found and fixed (D-05) |
| http:// redirects to https:// | PASS |

## Upload procedure

1. InfinityFree client area → create account → choose a free subdomain.
2. SSL: InfinityFree no longer issues custom certificates for free subdomains; the subdomain is protected automatically by a system-wide certificate (message shown in SSL Certificates → New SSL Certificate, 6 Dec 2026).
3. Online File Manager (or FTP, e.g. FileZilla) → open `htdocs` → delete the default `index2.html` → upload **the contents** of `src/` (including `.htaccess`).
4. Open `https://<subdomain>/` and run the checks above.

## Release updates

The site was updated several times on 6 Dec 2026 (real content, skills section, Instagram and Telegram links, contact-form fix D-05, design v2 with stats, tags, timeline and icons). Each update was uploaded through the File Manager; once the browser renamed a download to `index (1).html`, which caused a 403 error (D-06).

## Hosting limitations

- Free InfinityFree accounts have daily hit and CPU limits, and the first visit can show a short browser check (bot protection).
- A custom SSL certificate cannot be installed on a free subdomain; HTTPS relies on the host's system-wide certificate. New subdomains can take time to become reachable.
- No server-side email (`mail()` is disabled), which is why the contact form uses `mailto:`.
