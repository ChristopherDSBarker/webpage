// Run from the repository root. Save screenshots in an external folder.
const fs = require("node:fs"),
  path = require("node:path");
const { chromium, webkit, firefox } = require("playwright");
const engine = process.env.ENGINE || "chromium",
  out = process.argv[2];
const pages = require("child_process")
  .execFileSync("git", ["ls-files", "*.html"], { encoding: "utf8" })
  .trim()
  .split("\n")
  .filter((f) => !f.startsWith("assets/") && f !== "about.html");
const root = process.env.SITE_ROOT || process.cwd();
const widths = [320, 375, 390, 430, 645, 768, 1024, 1280, 1440, 1920, 2560];
const issues = [],
  report = { engine, pages: {}, issues };
(async () => {
  const browser = await { chromium, webkit, firefox }[engine].launch({ timeout: 30000 });
  report.version = browser.version();
  try {
    if (out) fs.mkdirSync(out, { recursive: true });
    async function inspect() {
      const page = await browser.newPage({ reducedMotion: "reduce", hasTouch: true });
      const url = process.env.SITE_URL;
      page.setDefaultTimeout(8000);
      await page.route(/^https?:/, (r) =>
        url && new URL(r.request().url()).origin === new URL(url).origin
          ? r.continue()
          : r.abort(),
      );
      let file;
      page.on("pageerror", (e) => issues.push([file, e.message]));
      while ((file = pages.shift())) {
        await page.goto(url ? new URL(file, url).href : "file://" + path.resolve(root, file));
        const record = (report.pages[file] = {});
        await page.keyboard.press(engine === "webkit" ? "Alt+Tab" : "Tab");
        if (
          !(await page.evaluate(() =>
            document.activeElement.matches(".skip-link"),
          ))
        )
          issues.push([file, "skip focus"]);
        else {
          await page.keyboard.press("Enter");
          if (
            !(await page.evaluate(
              () => document.activeElement.id === "main-content",
            ))
          )
            issues.push([file, "skip destination"]);
          await page.evaluate(() => {
            document.activeElement.blur();
            window.scrollTo(0, 0);
          });
        }
        await page.evaluate(async () => {
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode().catch(() => {});
            }),
          );
        });
        for (const width of widths) {
          await page.setViewportSize({
            width,
            height: width < 700 ? 853 : 960,
          });
          const info = await page.evaluate(() => [
            document.documentElement.scrollWidth - innerWidth,
            document.documentElement.scrollHeight,
            [...document.images]
              .filter((i) => !i.naturalWidth && i.complete)
              .map((i) => i.src),
          ]);
          record[width] = info[1];
          if (info[0] > 1 || info[2].length) issues.push([file, width, info]);
          if (out && [375, 768, 1440].includes(width))
            await page.screenshot({
              path: path.join(
                out,
                file.replaceAll("/", "_") + "-" + width + ".png",
              ),
              animations: "disabled",
              fullPage: true,
            });
        }
        await page.setViewportSize({ width: 640, height: 480 });
        const zoom = await page.addStyleTag({
          content: "html {font-size:200% !important}",
        });
        if (
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          )
        )
          issues.push([file, "200% text overflow"]);
        await zoom.evaluate((el) => el.remove());
        await page.addScriptTag({
          path: require.resolve("axe-core/axe.min.js"),
        });
        const violations = await page.evaluate(async () =>
          (
            await axe.run(document, {
              runOnly: {
                type: "tag",
                values: [
                  "wcag2a",
                  "wcag2aa",
                  "wcag21a",
                  "wcag21aa",
                  "wcag22aa",
                ],
              },
            })
          ).violations.map((v) => [v.id, v.nodes[0].target]),
        );
        if (violations.length) issues.push([file, violations]);
        for (const shell of await page.locator(".reel-shell").all()) {
          await page.setViewportSize({ width: 645, height: 853 });
          const reel = shell.locator("[data-reel]");
          await shell.locator("[data-reel-next]").tap();
          await shell
            .locator(".reel-status")
            .filter({ hasText: /of [0-9]+/ })
            .waitFor({ state: "attached", timeout: 3500 });
          await shell.locator("[data-reel-prev]").tap();
          for (const [button, key] of [
            ["next", "Enter"],
            ["prev", "Space"],
          ]) {
            await shell.locator("[data-reel-" + button + "]").press(key);
            const x = await reel.evaluate((e) => e.scrollLeft);
            if (button === "next" ? x < 1 : x > 2)
              issues.push([file, button, x]);
          }
        }
      }
    }
    await Promise.all([inspect(), inspect(), inspect()]);
    console.log(
      engine,
      report.version,
      Object.keys(report.pages).length,
      issues.length,
      JSON.stringify(issues.slice(0, 5)),
    );
    if (out)
      fs.writeFileSync(
        path.join(out, "results.json"),
        JSON.stringify(report, null, 2),
      );
    if (issues.length) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
