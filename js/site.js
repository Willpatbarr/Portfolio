// Shared header, footer and helpers.
import { profile } from './data.js';

export const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function renderHeader(active = "") {
  const link = (href, label, key) =>
    `<li><a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="index.html">${esc(profile.name)}</a>
        <nav aria-label="Main" class="site-nav">
          <ul>
            ${link("index.html#work", "Work", "work")}
            ${link("index.html#experience", "Experience", "experience")}
            ${link("index.html#about", "About", "about")}
            ${link("resume.html", "Résumé", "resume")}
            ${link("index.html#contact", "Contact", "contact")}
          </ul>
        </nav>
      </div>
    </header>`);
}

export function renderFooter() {
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <span>© ${new Date().getFullYear()} ${esc(profile.name)}</span>
        <ul>
          <li><a href="mailto:${profile.email}">Email</a></li>
          <li><a href="${profile.github}" target="_blank" rel="noopener">GitHub</a></li>
          <li><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
        </ul>
      </div>
    </footer>`);
}

export function visual(p, { eager = false } = {}) {
  return p.image
    ? `<img src="${p.image}" alt="${esc(p.imageAlt || `Screenshot of ${p.title}`)}"${eager ? "" : ' loading="lazy"'}>`
    : `<div class="placeholder" role="img" aria-label="${esc(p.title)}">${esc(p.title)}</div>`;
}

export const caseUrl = p => `project-detail.html?id=${encodeURIComponent(p.id)}`;
