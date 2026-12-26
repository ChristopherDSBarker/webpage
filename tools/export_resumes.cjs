// Run from the repository root with Playwright and its Chromium browser installed.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

const editions = {
  resume: null,
  frontend: {
    title: "Frontend Developer",
    summary:
      "Builds responsive React apps and connects them to REST APIs.",
    projects: [
      "plu-club-hub",
      "speakcraft",
      "data-collab-room-studio",
      "pixel-progression",
      "plu-walking-map",
    ],
  },
  research: {
    title: "Research Software Developer",
    summary:
      "Builds Python and PHP tools to review AI output against source material and study model errors.",
    projects: [
      "speakcraft",
      "protein-ai-pipeline",
      "financial-reporting-risk",
      "praxis",
      "tree-validation",
    ],
  },
  support: {
    title: "IT and Technical Support",
    summary:
      "Campus IT experience diagnosing hardware and software issues, assisting users, and training student technicians.",
    projects: ["plu-club-hub", "valorant-discord-bot", "speakcraft"],
  },
};

const extra = {
  "plu-club-hub": [
    "PLU Club Hub",
    "Built a searchable club directory in React and connected it to FastAPI. Fixed an error that showed a missing club when a club had no events. Tested the interface in Chromium and Safari.",
  ],
  "data-collab-room-studio": [
    "RoomStudio Design Consultation",
    "Proposed three logo directions and recommended clearer toolbar labels, ruler snapping, and undo history.",
  ],
  "pixel-progression": [
    "Pixel Progression",
    "Worked on a team platformer that combines JavaScript gameplay with PHP accounts, saved games, and a leaderboard.",
  ],
  "plu-walking-map": [
    "PLU Walking Map",
    "Built a JavaScript campus map with touch and keyboard controls. Added collision checks for buildings and water.",
    "supporting",
  ],
  "tree-validation": [
    "Decision Tree Validation",
    "Compared tree settings with five-fold cross-validation and evaluated the selected model on data reserved for testing.",
    "supporting",
  ],
};

async function exportAll() {
  const browser = await chromium.launch();
  try {
    for (const [key, edition] of Object.entries(editions)) {
      const page = await browser.newPage();
      await page.goto(
        pathToFileURL(path.resolve("assets/resume/source-resume2026.html"))
          .href,
      );
      if (edition)
        await page.evaluate(
          ({ edition, extra, key }) => {
            const block = (tag, text) => {
              const el = document.createElement(tag);
              el.textContent = text;
              return el;
            };
            const heading = (name) =>
              [...document.querySelectorAll("h2")].find(
                (h) => h.textContent === name,
              );
            const experience = heading("Experience");
            const projects = heading("Selected projects");
            const skills = heading("Technical skills");
            document.title = "Christopher Barker | " + edition.title;
            document
              .querySelector(".contact")
              .after(block("h2", edition.title), block("p", edition.summary));
            if (key === "research")
              skills.after(skills.nextElementSibling.nextElementSibling);
            if (key === "support") {
              const tech =
                experience.nextElementSibling.nextElementSibling
                  .nextElementSibling;
              experience.after(tech, tech.nextElementSibling);
              skills.after(
                block(
                  "p",
                  "Support · Hardware and software troubleshooting, incident documentation, user assistance",
                ),
              );
              projects.before(
                block(
                  "h3",
                  "Computer Sales Consultant · Best Buy · June 2016 – June 2017",
                ),
                block(
                  "p",
                  "Helped customers compare computer models and completed product knowledge assessments.",
                ),
              );
            }
            const entries = new Map();
            while (projects.nextElementSibling.tagName === "H3") {
              const title = projects.nextElementSibling;
              const description = title.nextElementSibling;
              const slug = title
                .querySelector("a")
                .pathname.split("/")
                .pop()
                .replace(".html", "");
              entries.set(slug, [title, description]);
              title.remove();
              description.remove();
            }
            const education = heading("Education and training");
            for (const slug of edition.projects) {
              if (entries.has(slug)) education.before(...entries.get(slug));
              else {
                const [name, text, dir = "featured"] = extra[slug];
                const a = block("a", name);
                a.href =
                  "https://christopherdsbarker.github.io/webpage/" +
                  dir +
                  "/" +
                  slug +
                  ".html";
                const h = document.createElement("h3");
                h.append(a);
                education.before(h, block("p", text));
              }
            }
            if (key === "frontend") {
              // Lead with the work that demonstrates React and API integration.
              const work = document.createRange();
              work.setStartBefore(projects);
              work.setEndBefore(education);
              experience.before(work.extractContents());
            }
            document
              .querySelector("style")
              .append(
                "h2 {margin-top:8pt} h3 {margin-top:5pt} body {line-height:1.25}",
              );
          },
          { edition, extra, key },
        );
      await page.pdf({
        path: "resume/christopher-barker-" + key + ".pdf",
        preferCSSPageSize: true,
        printBackground: true,
        tagged: true,
      });
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
exportAll().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
