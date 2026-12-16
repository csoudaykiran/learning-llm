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
  await page.waitForSelector("video");
  console.log(
    await page.evaluate(() =>
      document
        .querySelector("video")
        .canPlayType('video/mp4; codecs="avc1.42E01E"'),
    ),
  );
  await page.screenshot({ path: "/tmp/app.png" });
  for (let i = 0; i < 6; i++) {
    await page.locator("nav button").nth(i).click();
    await page.waitForFunction(
      () => document.querySelector("video").readyState >= 2,
    );
    await page.locator("video").evaluate((v) => v.play());
    await page.waitForFunction(
      () => document.querySelector("video").currentTime > 0.1,
    );
    await page.locator("summary").click();
    await page.locator("details button").last().click();
    await page.getByText("SCENE 04 / 04").waitFor();
    await page.locator(".tabs button").nth(1).click();
    const before = await page.innerText("output");
    await page.locator("input").press("End");
    assert.notEqual(before, await page.innerText("output"));
    await page.locator(".tabs button").nth(2).click();
    for (let j = 0; j < 2; j++)
      await page
        .locator(".quiz")
        .nth(j)
        .locator("button")
        .nth((i + j) % 2)
        .click();
  }
  await page.reload();
  await page.getByText("12 / 12 solved").waitFor();
  await page.setViewportSize({ width: 375, height: 800 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.goto(new URL("../dist/demo.html", import.meta.url).href);
  await page.waitForFunction(
    () => document.querySelector("video")?.readyState >= 2,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Six films, seeking, examples, exercises, resume and mobile passed",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
