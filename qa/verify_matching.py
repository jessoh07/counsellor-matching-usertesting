#!/usr/bin/env python3
"""Functional matching smoke tests. Needs: pip install playwright, CHROME optional.
Run with server: BASE_URL=http://127.0.0.1:8091/index.html python3 qa/verify_matching.py"""
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = os.environ.get("BASE_URL") or (ROOT / "index.html").as_uri()

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("SKIP matching tests: playwright not installed")
    sys.exit(0)

failures = 0


def check(name, ok, detail=""):
    global failures
    if not ok:
        failures += 1
        print("FAIL", name, detail)
    else:
        print("PASS", name)


def launch(p):
    kw = {}
    if os.environ.get("CHROME"):
        kw["executable_path"] = os.environ["CHROME"]
    return p.chromium.launch(**kw)


def card_names(page):
    return page.eval_on_selector_all(".card .card__name", "els => els.map(e => e.textContent)")


def open_specialty_anxiety(page):
    page.click("#personalize")
    page.wait_for_selector("#acc-btn-specialty")
    page.click("#acc-btn-specialty")
    page.click('label:has-text("Anxiety")')


def with_playwright():
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page(viewport={"width": 390, "height": 844})
        page.goto(BASE)
        page.wait_for_selector(".card")

        check("toolbar label", "Update preferences" in page.inner_text("#personalize"))
        check("no Personalize my matches on directory", "Personalize my matches" not in page.inner_text("#main"))

        before = card_names(page)
        open_specialty_anxiety(page)
        page.click('[data-act="submit"]')
        page.wait_for_selector(".card", timeout=8000)
        after = card_names(page)
        check("specialty save changes order (best fit)", after != before, (before[:3], after[:3]))
        check("badge count after specialty", page.locator(".pbtn__n").inner_text() == "1")

        badge_text = page.eval_on_selector(".card .badge", "el => el && el.textContent") or ""
        check("meets indicator present", "Meets" in badge_text and "preference" in badge_text)

        open_specialty_anxiety(page)
        page.click('[data-act="cancel"]')
        page.wait_for_timeout(200)
        if page.locator(".confirm").count():
            page.click('[data-act="discard"]')
        names_cancel = card_names(page)
        check("cancel did not change list", names_cancel == after)

        page.click("#personalize")
        page.click("#acc-btn-language")
        page.click('label:has-text("French")')
        page.click('label:has-text("English")')  # toggle off; French remains
        page.click('[data-act="submit"]')
        page.wait_for_selector(".card", timeout=8000)
        names_fr = card_names(page)
        check("french-only filters english-only counsellors", "Jules Verrault" in names_fr)
        check("french-only drops some english-only", len(names_fr) < 9)

        browser.close()


if __name__ == "__main__":
    with_playwright()
    sys.exit(1 if failures else 0)