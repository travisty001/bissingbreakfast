// Run against a local production build. Block all external requests.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 830 },
    });
    page.setDefaultTimeout(5000);
    const errors = [],
      posts = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const origin = "http://127.0.0.1:5177";
    let saved = null,
      fail = true;
    await page.route("**/*", async (r) => {
      const url = new URL(r.request().url());
      if (url.origin === origin) return r.continue();
      if (url.hostname !== "api-peaufx4prq-uc.a.run.app") return r.abort();
      if (url.pathname.endsWith("/ordering-window"))
        return r.fulfill({
          json: {
            serverNow: "2026-12-16T17:00:00Z",
            open: true,
            overrideUntil: "2026-12-17T02:00:00Z",
          },
        });
      if (url.pathname.endsWith("/current"))
        return r.fulfill({ json: { order: saved } });
      if (url.pathname.endsWith("/orders") && r.request().method() === "POST") {
        const body = r.request().postDataJSON();
        posts.push(body);
        if (fail) {
          fail = false;
          return r.fulfill({ status: 503, json: { success: false } });
        }
        saved = {
          ...body,
          order_id: "testorder12345",
          items: body.order_items.map((item) => ({
            item_name: item.customization_note,
          })),
        };
        return r.fulfill({ json: { success: true, order_id: saved.order_id } });
      }
      return r.abort();
    });
    const button = (name) =>
      page.getByRole("button", { name, exact: typeof name === "string" });
    const click = (name) => button(name).click();
    const visible = (name) => page.getByRole("heading", { name }).waitFor();
    const fit = async () => {
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      );
    };
    await page.goto(origin);
    for (const width of [320, 390, 768, 900, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      await fit();
    }
    await page.setViewportSize({ width: 320, height: 780 });
    for (const route of [
      "/",
      "/?room=unknown",
      "/Basgall?room=Bissing",
      "/?room=Bissing&room=TeaRose",
      "/Bissing/Basgall",
    ]) {
      await page.goto(origin + route);
      await visible("Scan your room");
      assert.equal(
        await page
          .locator("main a, main button, main select, main input")
          .count(),
        0,
      );
    }
    await page.goto(origin + "/TeaRose");
    await visible("Your table");
    assert.equal(await page.getByText("Change suite").count(), 0);
    assert.equal(await page.locator('a[href*="room="]').count(), 0);
    await visible("Your table");
    assert.equal(
      await page.getByText(/Hays lore|An inn remembered/).count(),
      0,
    );
    await click("9:15");
    await click("Welcome guide");
    await visible("Make yourself at home");
    assert.equal(page.url(), origin + "/guide/?room=TeaRose");
    await fit();
    const printButton = button(/Enlarge historic photograph/);
    await printButton.locator("img").evaluate((image) => image.decode());
    await printButton.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    await click("Around Hays");
    await visible("A walk on The Bricks");
    await click("House stories");
    await visible("An inn remembered");
    await click(/Next story/);
    await visible("Keeping time");
    const titles = new Set();
    let editionCount = 0;
    for (let i = 0; i < 19; i++) {
      const title = await page.locator("#storyTitle").innerText();
      titles.add(title);
      const source = await page.locator(".reader .source").getAttribute("href");
      assert.ok(source.startsWith("https://"));
      if (
        /Basgall edition/i.test(
          await page.locator(".reader .caps").textContent(),
        )
      ) {
        editionCount++;
        assert.match(source, /basgaljb|The_Marian|H.C.C._Journal/);
      }
      assert.ok(
        await page
          .locator(".reader")
          .evaluate((d) => d.scrollWidth <= d.clientWidth),
      );
      await click(/Next story/);
    }
    assert.equal(titles.size, 19);
    assert.equal(editionCount, 12);
    await visible("Keeping time");
    await click(/Breakfast · Tea Rose Suite/);
    await visible("Your table");
    assert.equal(await button("9:15").getAttribute("aria-pressed"), "true");
    await page.goto(origin + "/guide/");
    await visible("Make yourself at home");
    assert.equal(await button(/Breakfast ·/).count(), 0);
    await page.goto(origin + "/guide/?room=Basgall&room=Bissing");
    await visible("Make yourself at home");
    assert.equal(await button(/Breakfast ·/).count(), 0);
    await page.goto(origin + "/Basgall");
    await visible("Your table");
    await fit();
    await click("2 guests");
    await click(/Choose breakfast/);
    await page.getByRole("alert").waitFor();
    await click("9:15");
    await click(/Choose breakfast/);
    await click(/Guest 2 →/);
    await page.getByRole("alert").waitFor();
    assert.equal(posts.length, 0);
    await click("Eggs");
    await click("Over Easy");
    await click("Bacon");
    await click("White Toast");
    await click("Whole Wheat Toast");
    await click("Coffee");
    const notes = "No butter [please]\nThanks";
    await page.locator("textarea").fill(notes);
    await fit();
    await click(/Guest 2 →/);
    await click(/Copy guest/);
    assert.equal(await page.locator("textarea").inputValue(), "");
    assert.equal(
      await button("Over Easy").getAttribute("aria-pressed"),
      "true",
    );
    await click("Pancakes");
    await click("Bacon");
    await click("Whole Wheat Toast");
    await click(/Review breakfast/);
    await page.getByText("Plain Pancakes").waitFor();
    await click("Edit guest 2");
    await click("Strawberries");
    await click("Hazelnut Spread");
    await click(/Review breakfast/);
    await fit();
    assert.equal(posts.length, 0);
    await click("Send to kitchen");
    await page.getByRole("alert").waitFor();
    await click("Send to kitchen");
    await visible("Breakfast confirmed");
    assert.deepEqual(posts[0], posts[1]);
    assert.equal(posts[1].room_id, 2);
    assert.equal(posts[1].guest_count, 2);
    assert.equal(posts[1].requested_time, "09:15 AM");
    assert.equal(
      posts[1].order_items[0].customization_note,
      "Egg Breakfast (Over Easy) - Sides: Bacon, Whole Wheat Toast | Drinks: Coffee [Special Request: " +
        notes +
        "]",
    );
    assert.equal(
      posts[1].order_items[1].customization_note,
      "Hazelnut Spread Pancakes with Strawberries - Sides: No sides | Drinks: Coffee",
    );
    await page.reload();
    await visible("Breakfast confirmed");
    await click("Edit my breakfast");
    assert.equal(await button("2 guests").getAttribute("aria-pressed"), "true");
    await click(/Choose breakfast/);
    assert.equal(await page.locator("textarea").inputValue(), notes);
    await click(/Guest 2 →/);
    await click(/Review breakfast/);
    await click("Update breakfast order");
    await visible("Breakfast confirmed");
    assert.deepEqual(posts[2], posts[1]);
    await click("Edit my breakfast");
    await click(/Continental/);
    await click(/Review breakfast/);
    await click("Update breakfast order");
    await visible("Breakfast confirmed");
    assert.equal(posts[3].guest_count, 1);
    assert.equal(posts[3].order_items.length, 1);
    assert.equal(posts[3].requested_time, "Continental");
    await page.goto(origin + "/?room=Tea%20Rose");
    await click("10:30");
    await click(/Choose breakfast/);
    await page.locator("summary").click();
    await click("Use these choices for my plate");
    assert.equal(await button("Crêpes").getAttribute("aria-pressed"), "true");
    await click("Banana");
    await click(/Review breakfast/);
    await click("Send to kitchen");
    await visible("Breakfast confirmed");
    assert.equal(posts[4].room_id, 3);
    assert.match(
      posts[4].order_items[0].customization_note,
      /Crepes with Strawberries & Banana - Sides: No sides .* Drinks: Black Tea/,
    );
    assert.deepEqual(errors, []);
    console.log(
      "PASS: suite routing, house stories, mobile layout, override, two guests, validation, notes, copy, toast, review, retry, saved edits, continental and kitchen payloads",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
