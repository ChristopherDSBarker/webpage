# Christopher Barker

[Portfolio](https://christopherdsbarker.github.io/webpage/) · [Projects](https://christopherdsbarker.github.io/webpage/projects.html) · [Résumé](https://christopherdsbarker.github.io/webpage/resume.html)

This repository publishes my portfolio through GitHub Pages. The site uses plain HTML, CSS and JavaScript. It runs without a build step.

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

The full résumé lives in `resume/resume2026.html`. Print `assets/resume/source-resume2026.html` to Letter PDF with browser headers and footers disabled. Check that the PDF fits on one page before replacing `resume/christopher-barker-resume.pdf`.

## Release checks

Stage the intended files and review the changes before pushing to `main`.

```sh
python3 tools/check_site.py
git diff --cached --check
git diff --cached --stat
```

Check both project reels, the film strips, the walking map and the résumé on mobile and desktop. After publishing, verify the live pages against the commit.
