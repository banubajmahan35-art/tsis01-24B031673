"""Automated checks for AC-04, AC-05, AC-08, AC-09, AC-10. Usage: python3 scripts/check_stories.py URL"""
import sys
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000/"
res = []
def check(n, c, d=""):
    res.append(c); print(("PASS" if c else "FAIL") + " | " + n + (" | " + d if d else ""))
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={"width": 375, "height": 812}).new_page()
    pg.goto(URL); pg.click('[data-testid="lang-ru"]'); pg.goto(URL.split("?")[0])
    check("AC-04 language remembered after reload", pg.evaluate("document.documentElement.lang") == "ru")
    pg.click('[data-testid="menu"]'); pg.click('#site-nav a[href="#projects"]'); pg.wait_for_timeout(2000)
    top = pg.evaluate("document.getElementById('projects').getBoundingClientRect().top")
    exp = pg.get_attribute('[data-testid="menu"]', "aria-expanded")
    check("AC-05 mobile menu -> Projects, menu closes", top < 120 and exp == "false", f"top={top:.0f}, expanded={exp}")
    pg.click('[data-testid="lang-en"]')
    pg.fill("#cf-name", "Test User"); pg.fill("#cf-email", "test@example.com"); pg.fill("#cf-message", "Hello, this is a test message.")
    pg.click("#contact-form button[type=submit]"); pg.wait_for_timeout(500)
    status = pg.inner_text("#cf-status")
    errs = pg.inner_text("#cf-email-err") + pg.inner_text("#cf-name-err") + pg.inner_text("#cf-message-err")
    check("AC-08 valid form shows mail-app and Gmail buttons", status != "" and errs == "" and pg.locator("#cf-choices a").count() == 2, status)
    txt = pg.inner_text("main")
    check("AC-09 no placeholder text left on the page", "TODO" not in txt, f"TODO count={txt.count('TODO')}")
    pg.goto(URL); pg.keyboard.press("Tab")
    focused = pg.evaluate("document.activeElement.className")
    visible = pg.evaluate("document.querySelector('.skip-link').getBoundingClientRect().top >= 0")
    check("AC-10 first Tab focuses visible Skip link", focused == "skip-link" and visible, focused)
    b.close()
print(f"{sum(res)}/{len(res)} passed")
