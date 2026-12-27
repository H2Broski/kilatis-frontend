const { chromium } = require("playwright");
const assert = require("node:assert/strict");
async function run() {
  const browser = await chromium.launch();
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({
        viewport: { width, height: 850 },
        reducedMotion: "reduce",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.setDefaultTimeout(5000);
      if (process.env.OFFLINE)
        await page.route("**/*", async (route) => {
          const p = new URL(route.request().url()).pathname;
          const path =
            p === "/"
              ? ".next/server/app/index.html"
              : p.startsWith("/_next/")
                ? ".next/" + p.slice(7)
                : "public" + p;
          if (require("fs").existsSync(path)) await route.fulfill({ path });
          else await route.fulfill({ status: 204 });
        });

      await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
      assert(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            Array.from(document.images).every((i) => i.naturalWidth > 0),
        ),
      );
      if (width === 390) {
        await page.click(".toggle");
        await page.click("#nav a[href='#work']");
      }
      for (const i of [1, 2, 0]) {
        await page.click('[data-kind="' + i + '"]');
        assert(
          (await page.innerText("#issue")).includes(
            ["Cart", "Draft", "Checkpoint"][i],
          ),
        );
        await page.click("#serviceQuote");
        await page.click("#choices button:first-child");
        assert.equal(await page.locator("#tasks li").count(), 3);
        await page.click("#back");
        await page.click("#back");
        await page.click("#choices button:last-child");
        await page.click("#choices button:last-child");
        assert.match(await page.innerText("#target"), /Other project/);
        await page.fill("#note", "Test note");
        await page.click("#copy");
        await page.waitForSelector("#status:not(:empty)");
        await page.keyboard.press("Escape");
      }
      assert.deepEqual(errors, []);
      console.log(width, "passed");
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
run();
