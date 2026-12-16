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
  const click = async (t) =>
    page.getByRole("button", { name: t, exact: true }).click();
  await page.waitForSelector("article");
  await page.screenshot({ path: "/tmp/start.png" });
  const win = [-0.5, 13, -1, 10, 8, 0.12, 2, 0.25, 2, 4];
  for (let i = 0; i < 10; i++) {
    await page.locator("nav button").nth(i).click();
    const slider = page.locator("input").first();
    assert(await slider.isDisabled());
    await page.locator(".choice").first().click();
    await click("Break it");
    await click("Repair");
    await slider.fill(String(win[i]));
    await click("Code");
    await click("Picture");
    await click("Math");
    await click("Next step");
    await click("Next step");
    await page.getByText("Solved!").waitFor();
  }
  await click("Next session →");
  await click("Remove one key coordinate");
  assert(await page.getByText("Next step", { exact: true }).isDisabled());
  await click("Restore both coordinates");
  for (let j = 0; j < 7; j++) await click("Next step");
  await click("cat");
  await page.getByText(/70.43%/).waitFor();
  await page.reload();
  await page.getByText(/Number systems explorer/).waitFor();
  await page.setViewportSize({ width: 375, height: 800 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.goto(new URL("../dist/demo.html", import.meta.url).href);
  await page.waitForSelector("article");
  assert.deepEqual(errors, []);
  console.log(
    "Ten predictions, challenges, capstone, GPT-2, saved badge and offline startup passed",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
