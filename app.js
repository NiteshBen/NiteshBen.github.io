import { PUBLIC_PROJECTS } from "./data/projects.js";

const grid = document.getElementById("projects-grid");
const statusEl = document.getElementById("results-status");
const searchInput = document.getElementById("project-search");
const filterItems = Array.from(document.querySelectorAll(".filter-tabs li"));
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

const projectDialog = document.getElementById("project-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogSubtitle = document.getElementById("dialog-subtitle");
const dialogSummary = document.getElementById("dialog-summary");
const dialogStack = document.getElementById("dialog-stack");
const dialogHighlights = document.getElementById("dialog-highlights");
const dialogRepoLink = document.getElementById("dialog-repo-link");
const dialogDemoLink = document.getElementById("dialog-demo-link");

const motionToggle = document.getElementById("motion-toggle");
const replayTypingBtn = document.getElementById("replay-typing-btn");
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");
const typedHeadline = document.getElementById("typed-headline");
const typeCaret = document.getElementById("type-caret");
const patchbayStatus = document.getElementById("patchbay-status");

let activeCategory = "all";
let searchQuery = "";
let motionPaused = false;
let typingTimer = null;

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!element?.open) return;
  if (!supportsTopLayerExit()) {
    element.setAttribute("data-closing", "");
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((anim) => anim.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!element.hasAttribute("data-closing")) return;
    element.removeAttribute("data-closing");
  }
  element.close();
}

function wireDialog(dialog) {
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeTopLayer(dialog);
    }
  });
  dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => closeTopLayer(dialog));
  });
}

wireDialog(projectDialog);

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = `cassette-top cassette-top--${project.accent}`;

  const titleWrap = document.createElement("div");
  titleWrap.className = "cassette-title-wrap";

  const title = document.createElement("h3");
  title.className = "cassette-title";
  title.textContent = project.name;

  const cat = document.createElement("span");
  cat.className = "cassette-cat";
  cat.textContent = project.categoryLabel;

  if (project.featured) {
    const flagship = document.createElement("span");
    flagship.className = "flagship-tag mono";
    flagship.textContent = "FLAGSHIP";
    cat.append(" ", flagship);
  }

  titleWrap.append(title, cat);

  const reel = document.createElement("div");
  reel.className = "cassette-reel";
  reel.setAttribute("aria-hidden", "true");
  reel.innerHTML = '<span class="reel-hole"></span><span class="reel-hole"></span>';

  top.append(titleWrap, reel);

  const body = document.createElement("div");
  body.className = "project-body";

  const tagline = document.createElement("p");
  tagline.className = "project-tagline";
  tagline.textContent = project.tagline;

  const summary = document.createElement("p");
  summary.className = "project-summary";
  summary.textContent = project.summary;

  const stackList = document.createElement("ul");
  stackList.className = "stack-pills";
  for (const tag of project.stack) {
    const li = document.createElement("li");
    li.className = "stack-pill";
    li.textContent = tag;
    stackList.appendChild(li);
  }

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const detailsBtn = document.createElement("button");
  detailsBtn.type = "button";
  detailsBtn.className = "btn btn--sm btn--marigold";
  detailsBtn.textContent = "Inspect Details";
  detailsBtn.setAttribute("aria-label", `Inspect details for ${project.name}`);
  detailsBtn.addEventListener("click", () => openProjectModal(project));

  const repoLink = document.createElement("a");
  repoLink.className = "btn btn--sm";
  repoLink.href = project.url;
  repoLink.target = "_blank";
  repoLink.rel = "noopener noreferrer";
  repoLink.textContent = "GitHub";
  repoLink.setAttribute("aria-label", `Open ${project.name} repository on GitHub`);

  if (project.liveUrl) {
    const demoLink = document.createElement("a");
    demoLink.className = "btn btn--sm btn--emerald";
    demoLink.href = project.liveUrl;
    demoLink.target = "_blank";
    demoLink.rel = "noopener noreferrer";
    demoLink.textContent = "Live Demo \u2197";
    demoLink.setAttribute("aria-label", `Open live demo for ${project.name}`);
    actions.append(detailsBtn, demoLink, repoLink);
  } else {
    actions.append(detailsBtn, repoLink);
  }
  body.append(tagline, summary, stackList, actions);
  card.append(top, body);
  return card;
}

function openProjectModal(project) {
  dialogTitle.textContent = project.name;
  dialogSubtitle.textContent = `${project.categoryLabel} — ${project.tagline}`;
  dialogSummary.textContent = project.summary;

  dialogStack.replaceChildren();
  for (const tag of project.stack) {
    const li = document.createElement("li");
    li.className = "stack-pill";
    li.textContent = tag;
    dialogStack.appendChild(li);
  }

  dialogHighlights.replaceChildren();
  for (const item of project.highlights) {
    const li = document.createElement("li");
    li.textContent = item;
    dialogHighlights.appendChild(li);
  }

  dialogRepoLink.href = project.url;
  if (dialogDemoLink) {
    if (project.liveUrl) {
      dialogDemoLink.href = project.liveUrl;
      dialogDemoLink.hidden = false;
    } else {
      dialogDemoLink.hidden = true;
    }
  }
  projectDialog.showModal();
}

function renderProjects() {
  const q = searchQuery.trim().toLowerCase();
  const matches = PUBLIC_PROJECTS.filter((project) => {
    const catOk = activeCategory === "all" || project.category === activeCategory;
    if (!catOk) return false;
    if (!q) return true;
    const haystack = [
      project.name,
      project.repo,
      project.tagline,
      project.summary,
      project.categoryLabel,
      ...project.stack,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  grid.replaceChildren(...matches.map(createProjectCard));
  statusEl.textContent = `Showing ${matches.length} of ${PUBLIC_PROJECTS.length} public GitHub repositories`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category || "all";
    filterItems.forEach((item) => {
      const isMatch = item.contains(btn);
      item.classList.toggle("is-active", isMatch);
    });
    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === btn));
    });
    renderProjects();
  });
});

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderProjects();
});

// Wire interactive patchbay modules & cable highlighting in hero SVG
const cableEls = Array.from(document.querySelectorAll("[data-cable-pair]"));

function highlightPatchbayModule(repoKey) {
  if (!repoKey) {
    cableEls.forEach((el) => el.classList.remove("cable-dim", "cable-active"));
    if (patchbayStatus) {
      patchbayStatus.textContent =
        "Tip: Hover rotary knobs to spin them, or click any patchbay module to inspect its repository details.";
    }
    return;
  }
  const project = PUBLIC_PROJECTS.find((p) => p.repo === repoKey);
  cableEls.forEach((el) => {
    const pairs = (el.getAttribute("data-cable-pair") || "").split(",");
    const matched = pairs.includes(repoKey);
    el.classList.toggle("cable-active", matched);
    el.classList.toggle("cable-dim", !matched);
  });
  if (patchbayStatus && project) {
    patchbayStatus.textContent = `[PATCH ACTIVE] ${project.name}: ${project.tagline}`;
  }
}

document.querySelectorAll("[data-patch-repo]").forEach((node) => {
  const repoKey = node.getAttribute("data-patch-repo");
  const trigger = () => {
    const found = PUBLIC_PROJECTS.find((p) => p.repo === repoKey);
    if (found) openProjectModal(found);
  };
  node.addEventListener("mouseenter", () => highlightPatchbayModule(repoKey));
  node.addEventListener("mouseleave", () => highlightPatchbayModule(null));
  node.addEventListener("focus", () => highlightPatchbayModule(repoKey));
  node.addEventListener("blur", () => highlightPatchbayModule(null));
  node.addEventListener("click", trigger);
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter") trigger();
    if (event.key === " ") event.preventDefault();
  });
  node.addEventListener("keyup", (event) => {
    if (event.key === " ") trigger();
  });
});

// Wire interactive milestones in Career Timeline SVG
document.querySelectorAll("[data-exp-target]").forEach((node) => {
  const jumpToMilestone = () => {
    const targetId = node.getAttribute("data-exp-target");
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    if (targetEl.classList.contains("exp-card")) {
      document.querySelectorAll(".exp-card.is-highlighted").forEach((c) => {
        c.classList.remove("is-highlighted");
      });
      targetEl.classList.add("is-highlighted");
      setTimeout(() => targetEl.classList.remove("is-highlighted"), 2200);
    }
  };
  node.addEventListener("click", jumpToMilestone);
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter") jumpToMilestone();
    if (event.key === " ") event.preventDefault();
  });
  node.addEventListener("keyup", (event) => {
    if (event.key === " ") jumpToMilestone();
  });
});

// Press '/' to focus project search quickly
document.addEventListener("keydown", (event) => {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || projectDialog.open) return;
  event.preventDefault();
  setTimeout(() => {
    searchInput.focus();
    searchInput.select();
  }, 0);
});

// Typing animation for hero headline on page load
const HEADLINE_SEGMENTS = [
  { text: "Nitesh Beniwal \u2014 Designing ", className: "" },
  { text: "Intelligent Systems", className: "ink-cobalt" },
  { text: " & ", className: "" },
  { text: "Visual Craft", className: "ink-tangerine" },
];

function renderFullHeadline() {
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
  if (!typedHeadline) return;
  const nodes = HEADLINE_SEGMENTS.map((seg) => {
    if (!seg.className) return document.createTextNode(seg.text);
    const span = document.createElement("span");
    span.className = seg.className;
    span.textContent = seg.text;
    return span;
  });
  typedHeadline.replaceChildren(...nodes);
  typeCaret?.classList.add("is-done");
}

function startTypingAnimation() {
  if (!typedHeadline) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || motionPaused) {
    renderFullHeadline();
    return;
  }

  typedHeadline.replaceChildren();
  typeCaret?.classList.remove("is-done");

  let segIdx = 0;
  let charIdx = 0;
  let currentEl = null;

  const step = () => {
    if (motionPaused) {
      renderFullHeadline();
      return;
    }
    if (segIdx >= HEADLINE_SEGMENTS.length) {
      typingTimer = setTimeout(() => typeCaret?.classList.add("is-done"), 1100);
      return;
    }

    const seg = HEADLINE_SEGMENTS[segIdx];
    if (charIdx === 0) {
      if (seg.className) {
        currentEl = document.createElement("span");
        currentEl.className = seg.className;
        typedHeadline.appendChild(currentEl);
      } else {
        currentEl = document.createTextNode("");
        typedHeadline.appendChild(currentEl);
      }
    }

    charIdx += 1;
    currentEl.textContent = seg.text.slice(0, charIdx);

    if (charIdx >= seg.text.length) {
      segIdx += 1;
      charIdx = 0;
    }

    typingTimer = setTimeout(step, 34);
  };

  typingTimer = setTimeout(step, 120);
}

// Global motion pause toggle (WCAG 2.2.2)
motionToggle.addEventListener("click", () => {
  motionPaused = !motionPaused;
  document.body.classList.toggle("is-paused", motionPaused);
  if (motionPaused) {
    renderFullHeadline();
  }
  document.querySelectorAll("svg").forEach((svg) => {
    if (typeof svg.pauseAnimations === "function") {
      motionPaused ? svg.pauseAnimations() : svg.unpauseAnimations();
    }
  });
  motionToggle.textContent = motionPaused ? "Play Motion" : "Pause Motion";
});

replayTypingBtn?.addEventListener("click", () => {
  if (motionPaused) {
    motionPaused = false;
    document.body.classList.remove("is-paused");
    document.querySelectorAll("svg").forEach((svg) => {
      if (typeof svg.unpauseAnimations === "function") svg.unpauseAnimations();
    });
    motionToggle.textContent = "Pause Motion";
  }
  startTypingAnimation();
});

// Copy email utility
copyEmailBtn.addEventListener("click", async () => {
  const email = "niteshben01@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = `Copied ${email} to clipboard.`;
  } catch {
    copyStatus.textContent = `Email: ${email}`;
  }
});

startTypingAnimation();
renderProjects();
