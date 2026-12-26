document.documentElement.classList.add("js-enabled");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupReel(shell) {
  const reel = shell.querySelector("[data-reel]");
  const prev = shell.querySelector("[data-reel-prev]");
  const next = shell.querySelector("[data-reel-next]");

  if (!reel || !prev || !next) return;

  const cards = Array.from(reel.querySelectorAll(".project-card"));
  const status = document.createElement("span");
  status.className = "reel-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-atomic", "true");
  shell.append(status);
  const rangeLabel = document.createElement("span");
  rangeLabel.className = "reel-range";
  rangeLabel.setAttribute("aria-hidden", "true");
  prev.before(rangeLabel);

  // Announce the visible range after scrolling settles, including touch swipes.
  let timer;
  function announce() {
    const bounds = reel.getBoundingClientRect();
    if (!bounds.width) return;
    prev.setAttribute("aria-disabled", String(reel.scrollLeft <= 1));
    next.setAttribute("aria-disabled", String(reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 1));
    const visible = cards.filter((card) => {
      const rect = card.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      return center >= bounds.left && center <= bounds.right;
    });
    if (!visible.length) return;
    const start = cards.indexOf(visible[0]) + 1;
    const end = start + visible.length - 1;
    const names = visible.map((card) => card.querySelector("h3").textContent.trim());
    const range = start === end ? start : start + " to " + end;
    rangeLabel.textContent = (start === end ? start : start + "–" + end) + " of " + cards.length;
    status.textContent = reel.getAttribute("aria-label") + ", " + range + " of " + cards.length + ". " + names.join(", ");
  }
  announce();
  if ("ResizeObserver" in window) new ResizeObserver(announce).observe(reel);
  reel.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(announce, 180);
  }, { passive: true });

  const move = (direction) => {
    const card = reel.querySelector(".project-card");
    const styles = window.getComputedStyle(reel);
    const gap = parseFloat(styles.columnGap);
    const distance = card
      ? card.getBoundingClientRect().width + (Number.isNaN(gap) ? 0 : gap)
      : reel.clientWidth * 0.8;
    reel.scrollBy({ left: direction * distance, behavior: reducedMotion.matches ? "instant" : "smooth" });
  };

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
}

document.querySelectorAll(".reel-shell").forEach(setupReel);

// Match whole words so HTML and email never receive the ML or AI badge color.
const badgeRules = [
  ["featured", /\bfeatured\b/i],
  ["complete", /\bcomplete\b/i],
  ["archived", /\barchived\b/i],
  ["experimental", /\b(experimental|in progress)\b/i],
  ["research", /\bresearch\b/i],
  ["data", /\b(ai|ml|notebook|data|machine learning)\b/i],
  ["code", /\b(java|javascript|html|php|python|processing|code|algorithms?)\b/i],
  ["design", /\b(design|pdf|typography|editorial|packaging)\b/i],
  ["media", /\b(documentary|video|animation|campaign|sticker)\b/i],
];

function badgeTone(label) {
  const rule = badgeRules.find(([, pattern]) => pattern.test(label));
  return rule ? rule[0] : "neutral";
}

function renderBadges(metadata) {
  const labels = metadata.textContent
    .split(/\s+\/\s+/)
    .map((label) => label.trim())
    .filter(Boolean)
    .filter((label, index) => !(index === 0 && label.toLowerCase() === "supporting"));

  if (labels.length < 2) return;

  const badges = document.createElement("span");
  badges.className = "meta-badges";

  labels.forEach((label) => {
    const badge = document.createElement("span");
    badge.className = `meta-badge meta-${badgeTone(label)}`;
    badge.textContent = label;
    badges.appendChild(badge);
  });

  metadata.replaceWith(badges);
}

document.querySelectorAll(".archive-item > span").forEach(renderBadges);

// Use the gallery for descriptions and the directory for the project and source links.
function setupProjectSearch(panel) {
  const field = panel.querySelector("input");
  const clear = panel.querySelector("button");
  const status = panel.querySelector('[role="status"]');
  const directory = document.querySelector("#project-directory");
  const gallery = new Map(Array.from(document.querySelectorAll(".project-card"), card => [card.href, card]));
  const groups = Array.from(directory.querySelectorAll(".archive-group"));
  // Match complete skill names so Java does not match JavaScript or React match “reacts”.
  const words = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const skills = new Set(Array.from(document.querySelectorAll(".project-card li"),
    tag => tag.textContent.trim().toLowerCase()));
  const entries = Array.from(directory.querySelectorAll(".archive-item"), item => {
    const link = item.matches("a") ? item : item.querySelector("a");
    const card = gallery.get(link.href);
    if (!card) return { item };
    const summary = document.createElement("p");
    summary.textContent = card.querySelector("p").textContent.trim();
    summary.hidden = true;
    item.querySelector("strong").after(summary);
    const labels = item.querySelectorAll("strong, .meta-badge, :scope > span:not(.meta-badges)");
    const text = [summary, ...labels, ...card.querySelectorAll("li")].map(el => el.textContent).join(" ");
    return { item, summary, tokens: words(text) };
  });
  const browseOnly = document.querySelectorAll(".jump-nav, #featured-reel, #supporting-reel, #project-directory > .section-head");
  function update() {
    const terms = words(field.value);
    const active = terms.length > 0;
    let count = 0;
    clear.hidden = !active;
    directory.classList.toggle("search-results", active);
    browseOnly.forEach(el => { el.hidden = active; });
    for (const { item, summary, tokens } of entries) {
      item.hidden = active && (!tokens || !terms.every(term =>
        skills.has(term) ? tokens.includes(term) : tokens.some(token => token.startsWith(term))
      ));
      if (summary) summary.hidden = !active || item.hidden;
      if (active && !item.hidden) count++;
    }
    groups.forEach(group => {
      group.hidden = active && !group.querySelector(".archive-item:not([hidden])");
    });
    status.textContent = !active ? "" : count
      ? count + (count === 1 ? " project found" : " projects found")
      : "No projects found. Try a different skill or clear the search.";
  }
  function reset() {
    field.value = "";
    update();
    field.focus();
  }
  clear.addEventListener("click", reset);
  field.addEventListener("input", update);
  field.addEventListener("keydown", event => {
    if (event.key === "Escape") reset();
  });
  window.addEventListener("pageshow", update);
  panel.hidden = false;
  update();
}

const searchPanel = document.querySelector(".project-search");
if (searchPanel) setupProjectSearch(searchPanel);
