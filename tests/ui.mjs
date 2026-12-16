import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4180 } });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1340, height: 900 },
  });
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  await page.goto(server.resolvedUrls.local[0]);
  const click = async (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.waitForSelector("article");
  if (process.env.CAPTURE) await page.screenshot({ path: "/tmp/review.png" });
  await click("Playback speed");
  await click("Playback speed");
  await click("Play");
  await page.waitForSelector(".line:nth-child(3).lit");
  await click("Ⅱ Pause");
  await page.locator(".line").last().click();
  await page
    .getByRole("button", { name: "↺ Replay" })
    .waitFor({ timeout: 15000 });
  assert.match(await page.innerText("article"), /STEP 01/);
  await click("Next →");
  await click("← Prev");
  await page.locator("nav button").nth(4).click();
  await page.locator("input").press("End");
  assert.match(await page.innerText("article"), /\$18/);
  await page.reload();
  await page.waitForSelector("input");
  assert.equal(await page.inputValue("input"), "6");
  for (let i = 0; i < 12; i++) {
    await page.locator("header button").first().click();
    await page.locator("dialog .answer").nth(i).click();
    for (let j = 0; j < 6; j++) {
      await page.locator(".track button").nth(j).click();
      assert.match(
        await page.innerText("article"),
        new RegExp("STEP 0" + (j + 1)),
      );
      if (j === 3) await page.waitForSelector(".katex");
    }
    await page
      .locator("article .answer")
      .nth((2 - i) % 3)
      .click();
    assert.match(await page.innerText("article"), /Correct!/);
  }
  await page.reload();
  await page.getByText("12 / 12 passed").waitFor();
  await page.setViewportSize({ width: 375, height: 800 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.goto(new URL("../dist/demo.html", import.meta.url).href);
  await page.waitForSelector("article");
  await page.locator("nav button").nth(3).click();
  await page.waitForSelector(".katex");
  await page.locator("nav button").first().click();
  await page.locator("header button").first().click();
  await page.locator("select").selectOption("MCP");
  assert.equal(await page.locator("dialog .answer").count(), 1);
  await page.locator("dialog .answer").click();
  await page.addInitScript(() => {
    window.lines = [];
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        speak(u) {
          window.lines.push(u.text);
        },
        cancel() {
          window.stops = (window.stops || 0) + 1;
        },
      },
    });
    Object.defineProperty(window, "SpeechSynthesisUtterance", {
      configurable: true,
      value: class {
        constructor(text) {
          this.text = text;
        }
      },
    });
  });
  await page.reload();
  await page.locator("nav button").first().click();
  {
    await click("Voice off");
    await click("Play");
    await page.waitForFunction(() => window.lines?.length === 1);
    await click("Ⅱ Pause");
    assert(await page.evaluate(() => window.stops > 0));
    await click("Voice on");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Playback, navigation, formulas, all quizzes, resume and mobile width passed",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
