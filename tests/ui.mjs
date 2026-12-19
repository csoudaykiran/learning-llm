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
  await page.setViewportSize({width:1672,height:941});
  await page.goto(server.resolvedUrls.local[0]);
  await page.locator(".sceneTitle button").click();
  assert.equal(await page.locator(".result output").innerText(),"65,536");
  await page.getByRole("slider").fill("4");
  assert.equal(await page.locator(".result output").innerText(),"16");
  for (const [index,correct] of [1,2,0,1,0,2].entries()) {
    await page.locator(".rail button").nth(index).click();
    for (let frame=0;frame<5;frame++) {
      await page.locator(".steps button").nth(frame).click();
      assert(await page.locator(".figure").isVisible());
    }
    await page.getByRole("button",{name:"Notebook"}).click();
    await page.getByRole("slider").press("Home");
    const before=await page.locator(".result output").innerText();
    await page.getByRole("slider").press("End");
    assert.notEqual(await page.locator(".result output").innerText(),before);
    await page.setViewportSize({width:375,height:800});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Notebook overflow "+index);
    await page.locator(".views button").first().click();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Lesson overflow "+index);
    await page.locator(".steps button").last().click();
    await page.locator(".quiz button").nth((correct+1)%3).click();
    assert.match(await page.locator(".quiz p").innerText(),/Try again/);
    await page.locator(".quiz button").nth(correct).click();
    assert.match(await page.locator(".quiz p").innerText(),/Correct!/);
    await page.setViewportSize({width:1340,height:900});
  }
  assert.match(await page.locator(".journey").innerText(),/6 of 6/);
  assert.deepEqual(errors, []);
  console.log("Legacy course, offline demo and six Intuition lessons passed");
} finally {
  await browser.close();
  server.httpServer.close();
}
