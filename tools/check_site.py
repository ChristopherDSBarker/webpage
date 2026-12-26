"""Check the Git index, including staged edits, before publishing the static site."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree
from urllib.parse import unquote, urlsplit
import posixpath
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
REPO = "https://github.com/ChristopherDSBarker/webpage/"


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT).decode()


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.ids = set()
        self.issues = []
        self.heading_count = 0
        self.refs = []
        self.cards = []
        self.card_images = {}
        self.card_copy = {}
        self.reading_description = False
        self.current_card = None
        self.list_items = []
        self.active_lists = []
        self.sources = {}
        self.directory_links = []
        self.team_links = []
        self.team_depth = 0
        self.awaiting_entry = False
        self.directory_entry = None
        self.feed(text)
        self.close()

    def handle_data(self, data):
        if self.reading_description:
            self.card_copy[self.current_card] += data

    def handle_endtag(self, tag):
        if tag == "p":
            self.reading_description = False
        if tag == "div" and self.team_depth:
            self.team_depth -= 1
        if tag == "li" and self.active_lists:
            self.active_lists.pop()
        if tag == "a":
            self.current_card = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "div" and (self.team_depth or data.get("id") == "team-projects"):
            self.team_depth += 1
        if tag == "li":
            self.list_items.append([])
            self.active_lists.append(self.list_items[-1])
        if tag == "a" and self.active_lists and data.get("href"):
            self.active_lists[-1].append(data["href"])
        if tag == "h1":
            self.heading_count += 1
        if data.get("id") in self.ids:
            self.issues.append(f"duplicate id {data['id']}")
        if tag == "img" and "alt" not in data:
            self.issues.append(f"missing alt text on {data.get('src')}")
        if tag == "iframe" and not data.get("title"):
            self.issues.append(f"missing frame title on {data.get('src')}")
        if tag == "div" and data.get("aria-label") and not data.get("role"):
            self.issues.append(f"label requires a role on {data.get('class')}")
        # Pair the project and source links within each directory entry.
        if "archive-item" in data.get("class", "").split():
            self.directory_entry = None
            self.awaiting_entry = True
        if tag == "a" and data.get("href"):
            href = data["href"]
            if self.team_depth:
                self.team_links.append(href)
            if self.awaiting_entry:
                self.directory_links.append(href)
                self.awaiting_entry = False
                self.directory_entry = href
            # A public preview can appear between the project title and its source.
            elif href.startswith("https://github.com/") and self.directory_entry and "GitHub" in data.get("aria-label", ""):
                self.sources[self.directory_entry] = href
        if data.get("id"):
            self.ids.add(data["id"])
        if "project-card" in data.get("class", "").split():
            self.current_card = data.get("href", "")
            self.cards.append(self.current_card)
        if tag == "p" and self.current_card:
            self.reading_description = True
            self.card_copy[self.current_card] = ""
        if tag == "img" and self.current_card:
            self.card_images[self.current_card] = data.get("src")
        for key in ("href", "src", "poster"):
            if data.get(key):
                self.refs.append(data[key])
        for item in data.get("srcset", "").split(","):
            if item.strip():
                self.refs.append(item.split()[0])


def main():
    files = set(git("ls-files", "-z").strip("\0").split("\0"))
    issues = []
    pages = {}
    refs = []
    for name in sorted(files):
        path = Path(name)
        if {"knowledge", "core_knowledge", ".recovery", "content"} & set(path.parts) or (
            path.name in {"authority.md", ".env"} or path.suffix in {".key", ".pem", ".db"}
        ):
            issues.append(f"Private file staged: {name}")
        if name.endswith(".html"):
            page = pages[name] = Page(git("show", ":" + name))
            refs.extend((name, url) for url in page.refs)
            # Exported notebooks and historical assignments keep their original markup.
            if not name.startswith("assets/") and name != "about.html":
                if page.heading_count != 1:
                    issues.append(f"{name}: expected one main heading")
                issues.extend(f"{name}: {message}" for message in page.issues)
        if name.endswith(".css") or name == "assets/plu-map/game.js":
            text = git("show", ":" + name)
            refs.extend((name, url) for url in re.findall(
                r"""(?:url|fetch)\(\s*["']?([^"')\s]+)""", text
            ))

    # Check the paths visitors follow between GitHub, the site and both résumés.
    site = "https://christopherdsbarker.github.io/webpage/"
    readme = git("show", ":README.md")
    destinations = re.findall(r"\]\(([^)]+)\)", readme)
    for link in destinations:
        if link.startswith(site):
            refs.append(("README.md", link[len(site):]))
    resumes = {"resume/resume2026.html", "resume/christopher-barker-resume.pdf"}
    for edition in ("frontend", "research", "support"):
        if f"resume/christopher-barker-{edition}.pdf" in files:
            issues.append("Keep only the one-page Selected Projects resume")
    for path in resumes | {"index.html", "projects.html", "contact.html"}:
        if site + path not in destinations:
            issues.append(f"README.md: missing public link to {path}")
    profile = REPO.rstrip("/").rsplit("/", 1)[0]
    github_links = [url.rstrip("/") for url in pages["index.html"].refs if urlsplit(url).hostname == "github.com"]
    if github_links != [profile]:
        issues.append("index.html: expected one GitHub profile link")
    for name in ("resume.html", "featured/html-resume-portfolio.html"):
        if REPO.rstrip("/") not in pages[name].refs:
            issues.append(f"{name}: missing portfolio repository link")
    for path in resumes:
        if path not in pages["resume.html"].refs:
            issues.append(f"resume.html: missing {path}")

    checked = 0
    for source, ref in refs:
        url = urlsplit(ref)
        if ref.startswith(REPO + "blob/main/"):
            target = unquote(ref.split("/blob/main/", 1)[1])
        elif ref.startswith(REPO + "tree/main/"):
            folder = unquote(ref.split("/tree/main/", 1)[1]).rstrip("/") + "/"
            if not any(f.startswith(folder) for f in files):
                issues.append(f"{source}: missing GitHub folder {folder}")
            continue
        elif url.scheme or url.netloc:
            continue
        else:
            target = posixpath.normpath(posixpath.join(
                posixpath.dirname(source), unquote(url.path)
            )) if url.path else source
        checked += 1
        if target not in files:
            issues.append(f"{source}: missing {ref}")
        elif url.fragment and target in pages and pages[target].ids.isdisjoint(
            {url.fragment, unquote(url.fragment)}
        ):
            issues.append(f"{source}: missing anchor {ref}")

    base = "https://christopherdsbarker.github.io/webpage/"
    sitemap = ElementTree.fromstring(git("show", ":sitemap.xml"))
    expected = set()
    for name in pages:
        if name.startswith("assets/") or name == "about.html":
            continue
        canonical = base if name == "index.html" else base + name
        expected.add(canonical)
        source = git("show", ":" + name)
        for token in (f'rel="canonical" href="{canonical}"', 'name="description"',
                      f'property="og:url" content="{canonical}"', 'property="og:image"',
                      'href="#main-content"'):
            if token not in source:
                issues.append(f"{name}: missing {token}")
    if Counter(loc.text for loc in sitemap.findall(".//{*}loc")) != Counter(expected):
        issues.append("Sitemap must list each public portfolio page once")

    home = pages["index.html"].cards
    cards = pages["projects.html"].cards
    if len(cards) < 49 or len(set(cards)) != len(cards) or "" in cards:
        issues.append("Expected at least 49 distinct project destinations")
    overview = "supporting/csci367-game-systems.html"
    game = "featured/pixel-progression.html"
    if game not in home or "../" + overview not in pages[game].refs:
        issues.append("Keep the CSCI 367 overview linked from featured Pixel Progression")
    if len(home) < 16 or home != [c for c in cards if c.startswith("featured/")]:
        issues.append("Featured project lists or order differ or a featured project is missing")
    priorities = ["featured/plu-club-hub.html", "featured/speakcraft.html",
                  "featured/data-collab-room-studio.html"]
    if home[:3] != priorities:
        issues.append("Check the three lead portfolio projects")
    # Shared descriptions should match even when the HTML wraps differently.
    for card in cards:
        description = pages["projects.html"].card_copy.get(card, "").split()
        if not description or re.search(r"\b(i|we|me|my|our|us)\b", " ".join(description), re.I):
            issues.append(f"{card}: missing or first-person project description")
        if card in home and pages["index.html"].card_copy.get(card, "").split() != description:
            issues.append(f"{card}: different project descriptions on the two reels")
    # Featured previews should stay in sync when an app changes its interface.
    for card in home:
        preview = pages["index.html"].card_images.get(card)
        if not preview or preview != pages["projects.html"].card_images.get(card):
            issues.append(f"{card}: missing or inconsistent featured preview")
    for name in ("projects.html", "archive.html"):
        page = pages[name]
        for project in ("featured/plu-club-hub.html", "featured/financial-reporting-risk.html",
                        game, "supporting/praxis.html"):
            if page.team_links.count(project) != 1:
                issues.append(f"{name}: expected one team project link for {project}")
        if overview in page.refs:
            issues.append(f"{name}: CSCI 367 is part of Pixel Progression, not a separate project")
        for card in cards:
            if page.directory_links.count(card) != 1:
                issues.append(f"{name}: expected one directory entry for {card}")
    for name in ("projects.html", "archive.html"):
        for ref in ("https://renzhitech.com/dsai/index.php/club/human-or-ai",
                    "images/thumbnails/club-hub-directory.png", "downloads/club-hub/sample.ics"):
            if ref not in pages[name].refs:
                issues.append(f"{name}: missing public project preview {ref}")
    sources = pages["projects.html"].sources
    if sources != pages["archive.html"].sources:
        issues.append("GitHub links differ between the project directory and archive")
    for url, count in Counter(sources.values()).items():
        if count > 1:
            issues.append(f"Multiple projects share a GitHub source: {url}")
    if len(sources) < 35 or not set(sources).issubset(cards):
        issues.append("Missing or unmatched GitHub project links")
    # Verify the source handoff across the directories and both résumé formats.
    project_sources = {
        "speakcraft": "https://github.com/Cao-Labs/SpeakCraft/tree/everyone_demo",
        "protein-ai-pipeline": "https://github.com/Cao-Labs/lutesAI2025/tree/main/ChrisB",
        "plu-club-hub": "https://github.com/Kainanigames/plu-club-hub",
    }
    resume = pages["resume/resume2026.html"]
    # The master résumé groups related technical pages under a single project.
    if not any("../" + game in links and "../" + overview in links for links in resume.list_items):
        issues.append("Keep the CSCI 367 overview in the Pixel Progression résumé entry")
    for links in resume.list_items:
        related = [card for card in cards if "../" + card in links]
        if len(related) > 1:
            issues.append(f"Multiple reel cards for one résumé project: {related}")
    for card in cards:
        entries = [links for links in resume.list_items if "../" + card in links]
        if len(entries) != 1:
            issues.append(f"{card}: expected exactly one web résumé entry")
        elif card in sources and entries[0].count(sources[card]) != 1:
            issues.append(f"{card}: expected one matching GitHub link in the résumé entry")
    for url in set(sources.values()):
        if resume.refs.count(url) > 1:
            issues.append(f"Duplicate résumé project source: {url}")
    for slug, url in project_sources.items():
        card = f"featured/{slug}.html"
        if sources.get(card) != url or url not in resume.refs or "../" + card not in resume.refs:
            issues.append(f"{slug}: check repository and web résumé links")
    # The one-page résumé features a subset of the full project history.
    selected = [
        "featured/protein-ai-pipeline.html",
        "featured/speakcraft.html",
        "featured/financial-reporting-risk.html",
        "supporting/praxis.html",
        "featured/valorant-discord-bot.html",
    ]
    print_links = pages["assets/resume/source-resume2026.html"].refs
    if [url for url in print_links if url.startswith((site + "featured/", site + "supporting/"))] != [
        site + card for card in selected
    ]:
        issues.append("Check the five selected project links and their order in the PDF source")
    for card in cards:
        if card not in pages or not card.startswith(("featured/", "supporting/")):
            continue
        links = [u for u in pages[card].refs if u.startswith("https://github.com/")]
        if (links or card in sources) and sources.get(card) not in links:
            issues.append(f"{card}: GitHub link missing or different in directory")
    print(f"{len(sources)} projects with GitHub links")
    print(f"{len(pages)} HTML files, {checked} references, {len(cards)} projects, {len(home)} featured")
    if issues:
        raise SystemExit("\n".join(issues))
    print("Site checks passed.")


if __name__ == "__main__":
    main()
