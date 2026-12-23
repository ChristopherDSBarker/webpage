# Christopher Barker

[Portfolio](https://christopherdsbarker.github.io/webpage/index.html) · [Projects](https://christopherdsbarker.github.io/webpage/projects.html) · [Full résumé](https://christopherdsbarker.github.io/webpage/resume/resume2026.html) · [One-page PDF](https://christopherdsbarker.github.io/webpage/resume/christopher-barker-resume.pdf) · [Contact](https://christopherdsbarker.github.io/webpage/contact.html)

Christopher Barker is a frontend developer and designer based in Tacoma, Washington. His research at Pacific Lutheran University explored how AI models interpret lecture transcripts and protein similarity maps. He earned a BA in Web Development and Interactive Design in December 2026.

## Selected work

| Project | Christopher’s contribution | Explore |
| --- | --- | --- |
| [SpeakCraft](https://christopherdsbarker.github.io/webpage/featured/speakcraft.html) | Built the Python and PHP tools for reviewing classroom transcripts. Students at Tyee High School played an adaptation of the game at STEAMpire EXPO 2026. | [Play Human or AI?](https://renzhitech.com/dsai/index.php/club/human-or-ai) |
| [Protein visualization](https://christopherdsbarker.github.io/webpage/featured/protein-ai-pipeline.html#icibm) | Developed the visualization software and conducted the research. ICIBM 2026 selected the work for a flash talk. Dr. Renzhi Cao represented Christopher in New York. | [Poster](https://christopherdsbarker.github.io/webpage/assets/supporting/design/protein-function-icibm-2026.pdf) · [Code](https://github.com/Cao-Labs/lutesAI2025/tree/main/ChrisB) |
| [PLU Club Hub](https://christopherdsbarker.github.io/webpage/featured/plu-club-hub.html) | Built the searchable React club directory and shared API client for the team’s app. | [Sample calendar event](https://christopherdsbarker.github.io/webpage/downloads/club-hub/sample.ics) |
| [PLU Walking Map](https://christopherdsbarker.github.io/webpage/supporting/plu-walking-map.html) | Built an interactive map for exploring campus. | [Open map](https://christopherdsbarker.github.io/webpage/assets/plu-map/index.html) · [Code](https://github.com/ChristopherDSBarker/interactive_amp) |

The [project directory](https://christopherdsbarker.github.io/webpage/projects.html#project-directory) links each project to its case study and available source code. SpeakCraft and PLU Club Hub require repository access. Their case studies are public.

## About this repository

This repository publishes the portfolio through GitHub Pages. The site uses plain HTML, CSS and JavaScript. It runs without a build step.

## Local preview

Run the following from the repository root and open [localhost](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Editing the site

| Location | Purpose |
| --- | --- |
| `index.html` | Introduction and featured projects |
| `projects.html`, `archive.html` | Project reels and directory, with a separate archive view |
| `featured/`, `supporting/` | Project case studies |
| `assets/`, `images/`, `downloads/` | Public project files, media and coursework |
| `resume.html`, `resume/` | Résumé landing page, full web résumé and downloadable PDF |
| `css/`, `js/` | Shared styles, animations and reel controls |

When adding a project, update both directories. Keep the same featured projects on the home and projects pages. Link directly to public source files when available. Keep private data, original recordings, drafts and working notes outside the publishing folder.

Keep the [web résumé](resume/resume2026.html) in chronological order and list each project once. Group related demos, technical write-ups and code under that entry.

Edit the primary résumé in `assets/resume/source-resume2026.html`. The frontend, research software and IT support editions use the same template with selections in `tools/export_resumes.cjs`. Run `node tools/export_resumes.cjs` with Playwright and Chromium installed. Review all four PDFs for one-page fit, readable text and working links. The recommendation letter is a separate original document.

## Release checks

Stage the intended files and review the changes before pushing to `main`.

```sh
python3 tools/check_site.py
git diff --cached --check
git diff --cached --stat
```

Check both project reels, the film strips, the walking map and the résumé on mobile and desktop. After publishing, verify the live pages against the commit.


### Optional browser and markup checks

From the repository root, install development tools outside the published site. Use Node 22 or later.

```sh
qa=$(mktemp -d)
npm install --prefix "$qa" playwright axe-core html-validate@9 css-tree
export NODE_PATH="$qa/node_modules"
"$qa/node_modules/.bin/playwright" install chromium webkit firefox
node tools/validate.cjs
SITE_URL=http://127.0.0.1:8000/ node tools/browser.cjs "$qa/screenshots"
ENGINE=webkit SITE_URL=http://127.0.0.1:8000/ node tools/browser.cjs
ENGINE=firefox SITE_URL=http://127.0.0.1:8000/ node tools/browser.cjs
```

Start the local server in a separate terminal first. These checks use the working files. Review screenshots, keyboard navigation and screen reader announcements separately. Automated checks cover only part of accessibility testing.
