// Export the single public resume from the repository root.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

async function exportResume() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const source = path.resolve("assets/resume/source-resume2026.html");
    await page.goto(pathToFileURL(source).href);
    await page.pdf({
      path: "resume/christopher-barker-resume.pdf",
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
  } finally {
    await browser.close();
  }
}

exportResume().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
