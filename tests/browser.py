from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(Path("index.html").resolve().as_uri())
    page.click("#play")
    page.wait_for_selector(".lit", timeout=40000)
    page.click("#play")
    page.click("#prev")
    page.locator("#slider").press("End")
    assert "$18" in page.inner_text("article")
    page.reload()
    assert page.input_value("#slider") == "6"
    for i in range(12):
        page.click("#menu")
        page.locator("nav button").nth(i).click()
        for j in range(6):
            page.locator("#track button").nth(j).click()
            assert f"STEP 0{j+1}" in page.inner_text("article")
        page.locator(".answer").nth((2-i)%3).click()
        assert "Correct!" in page.inner_text("#feedback")
    page.reload()
    assert "12 / 12" in page.inner_text("#progress")
    page.set_viewport_size({"width":375,"height":800})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    browser.close()
