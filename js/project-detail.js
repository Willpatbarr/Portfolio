import { allProjects } from './data.js';
import { renderHeader, renderFooter, projectVisual, tags, esc } from './site.js';

renderHeader("projects");
renderFooter();

const main = document.getElementById("main");
const id = new URLSearchParams(location.search).get("id");
const p = allProjects.find(x => x.id === id);

if (!p) {
  main.innerHTML = `
    <header class="page-head"><div class="wrap">
      <a class="back-link" href="projects.html">← All projects</a>
      <h1>Project not found</h1>
      <p>That project doesn't exist or has moved.</p>
    </div></header>`;
} else {
  document.title = `${p.title} · William Barr`;
  const paragraphs = p.details || [p.summary];
  const links = p.links || [];

  main.innerHTML = `
    <header class="page-head">
      <div class="wrap">
        <a class="back-link" href="projects.html">← All projects</a>
        <p class="eyebrow">${esc(p.kind)}</p>
        <h1>${esc(p.title)}</h1>
        <p>${esc(p.tagline)}</p>
      </div>
    </header>
    <section class="section">
      <div class="wrap detail">
        <div>
          <div class="detail-visual${p.image ? "" : " has-cover"}">${projectVisual(p, { eager: true })}</div>
          <div class="detail-body">
            ${p.details ? `<p><strong>${esc(p.summary)}</strong></p>` : ""}
            ${paragraphs.map(t => `<p>${esc(t)}</p>`).join("")}
            ${p.highlights ? `<h2>Highlights</h2><ul>${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
          </div>
        </div>
        <aside class="detail-aside">
          <section><h3>Type</h3><p>${esc(p.kind)}</p></section>
          <section><h3>Built with</h3>${tags(p.stack)}</section>
          ${links.length ? `<section><h3>Links</h3><ul class="links">${links
            .map(l => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`)
            .join("")}</ul></section>` : ""}
        </aside>
      </div>
    </section>`;
}
