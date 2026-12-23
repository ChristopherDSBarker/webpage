document.documentElement.classList.add("js-enabled");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupReel(shell) {
  const reel = shell.querySelector("[data-reel]");
  const prev = shell.querySelector("[data-reel-prev]");
  const next = shell.querySelector("[data-reel-next]");

  if (!reel || !prev || !next) return;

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
