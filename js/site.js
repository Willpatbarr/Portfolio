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

export function banner(p) {
  const b = p.banner;
  return `<div class="placeholder brand-banner${b.marks ? " marks" : ""}${b.wordmarkSize === "wide" ? " wide" : ""}" style="background:${b.bg}" role="img" aria-label="${esc(b.alt || p.title)}">
    ${b.icon ? `<img class="banner-icon" src="${b.icon}" alt="">` : ""}
    ${b.wordmark ? `<img class="banner-wordmark" src="${b.wordmark}" alt="">` : ""}
    ${(b.marks || []).map(m => `<img class="banner-mark" src="${m.src}" alt="">`).join("")}
  </div>`;
}

// A project's main picture: screenshot, else its brand banner, else a plain title panel.
export function visual(p, { eager = false } = {}) {
  if (p.image) {
    return `<img src="${p.image}" alt="${esc(p.imageAlt || `Screenshot of ${p.title}`)}"${eager ? "" : ' loading="lazy"'}>`;
  }
  if (p.banner) return banner(p);
  return `<div class="placeholder" role="img" aria-label="${esc(p.title)}">${esc(p.title)}</div>`;
}

// Everything shown above a project's text: a brand banner above the screenshot when it has both.
export const visuals = (p, opts) => {
  // One column per app: its logo above its third of the screenshot.
  if (p.image && p.banner?.marks) {
    const n = p.banner.marks.length;
    return `<div class="app-columns" role="img" aria-label="${esc(p.imageAlt || p.title)}">${p.banner.marks.map((m, i) => `
      <div class="app-col">
        <div class="app-col-mark"><img src="${m.src}" alt=""></div>
        ${m.wordmark ? `<div class="app-col-wordmark">${themed(m.wordmark, m.wordmarkDark, m.alt)}</div>` : ""}
        <div class="app-col-shot" style="background-image:url('${p.image}');background-position:${n > 1 ? (i / (n - 1)) * 100 : 50}% 0"></div>
      </div>`).join("")}</div>`;
  }
  return (p.image && p.banner ? `<div class="work-banner">${banner(p)}</div>` : "") +
    `<div class="work-visual${p.imageFit === "natural" ? " natural" : ""}">${visual(p, opts)}</div>`;
};

// Logos shown beside a project's title.
export const logos = p =>
  p.logos
    ? `<span class="logos">${p.logos.map(l => l.srcDark
        ? `<picture${l.mark ? ' class="mark"' : ""}><source media="(prefers-color-scheme: dark)" srcset="${l.srcDark}"><img src="${l.src}" alt="${esc(l.alt)}"></picture>`
        : `<img${l.mark ? ' class="mark"' : ""} src="${l.src}" alt="${esc(l.alt)}">`).join("")}</span>`
    : "";

export const caseUrl = p => `project-detail.html?id=${encodeURIComponent(p.id)}`;

// An image with an optional dark-mode version.
export const themed = (src, srcDark, alt = "") =>
  srcDark
    ? `<picture><source media="(prefers-color-scheme: dark)" srcset="${srcDark}"><img src="${src}" alt="${esc(alt)}"></picture>`
    : `<img src="${src}" alt="${esc(alt)}">`;

// A project's title: its wordmark when it has one, otherwise the text.
export const titleContent = p =>
  p.wordmark ? `<span class="title-wordmark">${themed(p.wordmark.src, p.wordmark.srcDark, p.title)}</span>` : `<span>${esc(p.title)}</span>`;
