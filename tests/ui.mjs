import {testAtlas} from "./atlas.mjs";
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
  await page.goto(server.resolvedUrls.local[0] + "#/legacy");
  const click = async (t) =>
    page.getByRole("button", { name: t, exact: true }).click();
  await page.waitForSelector("article");
  await page.screenshot({ path: "/tmp/start.png" });
  const win = [-0.5, 13, -1, 10, 8, 0.12, 2, 0.25, 2, 4];
  for (let i = 0; i < 10; i++) {
    await page.locator("nav button").nth(i).click();
    const slider = page.locator("input").first();
    assert(await slider.isDisabled());
    const correct = [0, 1, 0, 1, 0, 1, 0, 1, 0, 1][i];
    await page
      .locator(".choice")
      .nth(1 - correct)
      .click();
    assert.match(await page.innerText("[role=status]"), /Try again/);
    assert(await slider.isEnabled());
    await page.locator(".choice").nth(correct).click();
    assert.match(await page.innerText("[role=status]"), /Exactly/);
    await click("Break it");
    await click("Repair");
    await slider.fill(String(win[i]));
    await click("Code");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await click("Picture");
    assert.equal(
      await page
        .locator(".diagram span")
        .evaluate((e) => getComputedStyle(e).animationName),
      "none",
    );
    await click("Math");
    await click("Next step");
    await click("Next step");
    await page
      .locator(".mastery")
      .nth(1 - (i % 2))
      .click();
    assert.match(await page.innerText("header"), new RegExp(i + " / 11"));
    if (!i) {
      await page.reload();
      await page.waitForSelector(".mastery");
      assert.equal(await slider.inputValue(), "-0.5");
      assert.match(await page.innerText("article"), /Try again/);
    }
    await page
      .locator(".mastery")
      .nth(i % 2)
      .click();
    await page.getByText(/Solved!/).waitFor();
  }
  await click("Next session →");
  await click("Remove one key coordinate");
  assert(await page.getByText("Next step", { exact: true }).isDisabled());
  await click("Restore both coordinates");
  for (let j = 0; j < 7; j++) await click("Next step");
  await page.locator("input[type=number]").fill("9");
  await click("Check product");
  assert(await page.getByText("Choose The", { exact: true }).isDisabled());
  await page.locator("input[type=number]").fill("3");
  await click("Check product");
  await click("Choose cat");
  assert.match(await page.innerText("header"), /10 \/ 11/);
  await click("Choose The");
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
  await page.goto(new URL("../dist/demo.html", import.meta.url).href + "#/legacy");
  await page.waitForSelector("article");
  await page.locator(".choice").first().click();
  await page.locator("input").fill("-0.5");
  await click("Next step");
  await click("Next step");
  await page.locator(".mastery").first().click();
  await page.getByText(/Solved!/).waitFor();
  // The numbered Chapter 01 lives alongside the preserved legacy labs.
  await page.goto(server.resolvedUrls.local[0] + "#/chapter/01/1.1");
  await page.getByRole("heading", {name:"How many numbers fit in memory?"}).waitFor();
  assert.equal(await page.locator(".ns-sidebar nav button").count(), 9);
  assert.match(await page.innerText(".ns-roadmap"), /1\.9/);
  await page.getByRole("button", { name: "16 patterns" }).click();
  const nextFrame = page.getByRole("button", { name: "Next frame →" });
  for (let frame = 0; frame < 3; frame++) await nextFrame.click();
  await page.getByText(/1 of 9 mastered/).waitFor();
  await page.locator(".ns-sidebar nav button").nth(1).click();
  await page.getByRole("heading", {name:"How does binary count?"}).waitFor();
  const beforeBits = await page.locator(".ns-bit-grid .ns-bit b").allTextContents();
  await page.locator(".ns-bit-grid button").first().click();
  const afterBits = await page.locator(".ns-bit-grid .ns-bit b").allTextContents();
  assert.notDeepEqual(beforeBits, afterBits);
  await page.getByRole("button", { name: "Show the math" }).click();
  assert.match(await page.innerText(".ns-view-panel"), /0101₂/);
  await page.locator(".ns-sidebar nav button").nth(2).click();
  assert.match(await page.innerText(".ns-visual"), /signed/);
  await page.setViewportSize({width:375,height:800});
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "New chapter mobile overflow");
  await page.screenshot({path:"/tmp/chapter-01-mobile.png"});
  // New scope: Chapter 01 → Module 01 Number Systems → Session 01 Intuition.
  await page.goto(server.resolvedUrls.local[0] + "#/chapter/01/module/01/session/01-intuition");
  await page.getByRole("heading", {name:"What can a computer represent?"}).waitFor();
  assert.match(await page.locator(".it-aside").innerText(), /Number Systems/);
  assert.match(await page.locator(".it-aside").innerText(), /SESSION 01/);
  assert.equal(await page.locator(".it-aside nav button").count(),6);
  const video = page.locator(".it-screen");
  const transport = page.locator(".it-transport");
  const videoRect = await video.boundingBox(),transportRect=await transport.boundingBox();
  assert(videoRect && transportRect && transportRect.y >= videoRect.y+videoRect.height-3,"Controls must be below animation");
  await page.getByRole("slider", {name:"Animation frame slider"}).fill("80");
  assert.equal(await page.getByRole("slider", {name:"Animation frame slider"}).inputValue(),"80");
  await page.getByRole("slider", {name:"Animation frame slider"}).fill("20");
  assert.equal(await page.getByRole("slider", {name:"Animation frame slider"}).inputValue(),"20");
  await page.getByRole("button", {name:"Next step →"}).click();
  assert.equal(await page.getByRole("slider", {name:"Animation frame slider"}).inputValue(),"40");
  await page.locator(".it-aside nav button").nth(1).click();
  await page.getByRole("heading", {name:"Why does this matter for an LLM?"}).waitFor();
  assert.equal(await page.locator(".it-parameters input").count(),0,"Hide controls that do not affect this storyboard");
  await page.locator(".it-aside nav button").nth(2).click();
  await page.getByRole("heading", {name:"The precision versus efficiency trade-off"}).waitFor();
  assert.equal(await page.locator(".it-parameters input").count(),1);
  await page.getByRole("slider", {name:"Animation frame slider"}).fill("100");
  assert.match(await page.locator(".it-result-row").innerText(),/Error:/);
  await page.setViewportSize({width:375,height:800});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"New Intuition session mobile overflow");
  await page.screenshot({path:"/tmp/intuition-mobile.png"});
  await testAtlas(page,server.resolvedUrls.local[0]);
  assert.deepEqual(errors, []);
  console.log(
    "Ten predictions, challenges, capstone, GPT-2, saved badge and offline startup passed",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
