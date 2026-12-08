// Shared header, footer and rendering helpers.
import { profile } from './data.js';

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export { esc };

export function renderHeader(active = "") {
  const link = (href, label, key) =>
    `<li><a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="index.html"><span class="brand-mark">WB</span><span class="brand-name">${esc(profile.name)}</span></a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
          <span></span><span></span>
        </button>
        <nav id="site-nav" class="site-nav" aria-label="Main">
          <ul>
            ${link("index.html#experience", "Experience", "experience")}
            ${link("projects.html", "Projects", "projects")}
            ${link("index.html#about", "About", "about")}
            ${link("resume.html", "Résumé", "resume")}
            <li><a class="nav-cta" href="index.html#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>`);

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", e => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

export function renderFooter() {
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <p>© ${new Date().getFullYear()} ${esc(profile.name)}</p>
        <ul class="footer-links">
          <li><a href="mailto:${profile.email}">Email</a></li>
          <li><a href="${profile.github}" target="_blank" rel="noopener">GitHub</a></li>
          <li><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
        </ul>
      </div>
    </footer>`);
}

// A project's picture: the real image if there is one, otherwise a styled cover.
export function projectVisual(p, { eager = false } = {}) {
  if (p.image) {
    return `<img src="${p.image}" alt="${esc(p.imageAlt || `Screenshot of ${p.title}`)}" ${eager ? "" : 'loading="lazy"'} />`;
  }
  const c = p.cover || { bg: "#334139", fg: "#fcfcee", mark: p.title };
  return `
    <div class="cover" style="--cover-bg:${c.bg};--cover-fg:${c.fg}" role="img" aria-label="${esc(p.title)}">
      ${c.icon ? `<img class="cover-icon" src="${c.icon}" alt="" />` : ""}
      <span class="cover-mark">${esc(c.mark)}</span>
      <span class="cover-sub">${esc(p.tagline)}</span>
    </div>`;
}

export const tags = items =>
  `<ul class="tags">${items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;

export const projectUrl = p => `project-detail.html?id=${encodeURIComponent(p.id)}`;

export function card(p) {
  return `
  <a class="card" href="${projectUrl(p)}">
    <div class="card-visual">${projectVisual(p)}</div>
    <div class="card-body">
      <p class="card-kind">${esc(p.kind)}</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.tagline)}</p>
      ${tags(p.stack.slice(0, 3))}
    </div>
  </a>`;
}
