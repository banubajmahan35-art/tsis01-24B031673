"""Automated checks of the Submission Guide website rules.
Usage: python3 scripts/check_site.py http://localhost:8000/   (or the public https URL)
Saves screenshots to docs/evidence/auto/."""
import sys, os
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000/"
OUT = os.path.join(os.path.dirname(__file__), "..", "docs", "evidence", "auto")
os.makedirs(OUT, exist_ok=True)
SECTIONS = ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"]
results = []

def check(name, cond, detail=""):
    results.append((name, bool(cond), detail))
    print(("PASS" if cond else "FAIL") + " | " + name + (" | " + detail if detail else ""))

with sync_playwright() as p:
    b = p.chromium.launch()
    errors, failed = [], []
    for label, vp in [("desktop", {"width": 1366, "height": 900}), ("mobile", {"width": 375, "height": 812})]:
        page = b.new_page(viewport=vp)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("requestfailed", lambda r: failed.append(r.url))
        page.on("response", lambda r: failed.append(r.url) if r.status >= 400 else None)
        page.goto(URL, wait_until="networkidle")
        check(f"[{label}] meta charset utf-8", page.locator('meta[charset="utf-8" i]').count() == 1)
        check(f"[{label}] viewport meta", page.locator('meta[name="viewport"]').count() == 1)
        for s in SECTIONS:
            check(f"[{label}] data-section={s}", page.locator(f'[data-section="{s}"]').count() >= 1)
        for lang in ["kk", "ru", "en"]:
            btn = page.locator(f'[data-testid="lang-{lang}"]')
            if not btn.is_visible() and page.locator('[data-testid="menu"]').is_visible():
                page.click('[data-testid="menu"]')
            btn.click()
            html_lang = page.evaluate("document.documentElement.lang")
            title = page.title()
            check(f"[{label}] lang-{lang} sets <html lang>", html_lang == lang, f"lang={html_lang}, title={title}")
            check(f"[{label}] meaningful title in {lang}", len(title) > 10)
            overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(f"[{label}] no horizontal scroll ({lang})", overflow <= 0, f"overflow={overflow}px")
            page.screenshot(path=os.path.join(OUT, f"{label}-{lang}.png"), full_page=True)
        imgs_no_alt = page.evaluate("[...document.images].filter(i => !i.hasAttribute('alt')).length")
        check(f"[{label}] every image has alt", imgs_no_alt == 0)
        insecure = page.evaluate("[...document.querySelectorAll('[src],[href]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(u=>u&&u.startsWith('http://')).length")
        check(f"[{label}] no insecure http:// assets/links", insecure == 0)
        # contact form validation
        page.click('[data-testid="lang-en"]') if page.locator('[data-testid="lang-en"]').is_visible() else None
        page.locator("#contact-form button[type=submit]").click()
        err = page.locator("#cf-email-err").inner_text()
        check(f"[{label}] empty form shows validation message", len(err) > 0, err)
        page.close()
    check("no JavaScript errors", not errors, "; ".join(errors))
    check("no failed requests / missing files", not failed, "; ".join(failed))
    b.close()

passed = sum(1 for r in results if r[1])
print(f"\n{passed}/{len(results)} checks passed")
sys.exit(0 if passed == len(results) else 1)
