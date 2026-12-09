import { featured } from './data.js';
import { renderHeader, renderFooter, visuals, caseUrl, esc, logos, titleContent } from './site.js';

renderHeader("work");
renderFooter();

const main = document.getElementById("main");
const id = new URLSearchParams(location.search).get("id");
const i = featured.findIndex(x => x.id === id);
const p = featured[i];

if (!p) {
  main.innerHTML = `
    <div class="wrap cs-head">
      <a class="back" href="index.html#work">← All work</a>
      <h1>Project not found</h1>
      <p class="caption">That page doesn't exist or has moved.</p>
    </div>`;
} else {
  document.title = `${p.title} · William Barr`;
  const next = featured[(i + 1) % featured.length];
  const links = p.links || [];

  main.innerHTML = `
    <div class="wrap">
      <header class="cs-head">
        <a class="back" href="index.html#work">← All work</a>
        <h1 class="titled">${logos(p)}${titleContent(p)}</h1>
        <p class="caption">${esc(p.caption)}</p>
      </header>
      ${visuals(p, { eager: true })}
      <dl class="cs-facts">
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Status</dt><dd>${esc(p.status)}</dd></div>
        <div><dt>Stack</dt><dd>${p.stack.map(esc).join(", ")}</dd></div>
      </dl>

      <section class="cs-section">
        <h2>The goal</h2>
        <p>${esc(p.goal)}</p>
      </section>

      <section class="cs-section">
        <h2>What I built</h2>
        <ul class="points">${p.built.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
      </section>

      ${p.gallery ? `
      <section class="cs-section">
        <h2>In use</h2>
        ${p.gallery.map(g => `
          <figure class="gallery-item">
            <div class="gallery-grid${g.light ? " light" : ""}" style="grid-template-columns:repeat(${g.columns || 1}, 1fr)">
              ${g.images.map(im => `<img src="${im.src}" alt="${esc(im.alt)}" loading="lazy"${g.crop ? ` style="aspect-ratio:${g.crop}"` : ""}>`).join("")}
            </div>
            <figcaption>${esc(g.caption)}</figcaption>
          </figure>`).join("")}
      </section>` : ""}

      <section class="cs-section">
        <h2>Engineering decisions</h2>
        ${p.decisions.map(d => `
          <div class="decision">
            <h3>${esc(d.title)}</h3>
            <p>${esc(d.text)}</p>
          </div>`).join("")}
      </section>

      ${links.length ? `
      <section class="cs-section">
        <h2>Code</h2>
        <div class="cs-links">${links.map(l => `<a class="pill" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>
      </section>` : ""}

      <nav class="cs-next" aria-label="Next project">
        <span>Next project</span>
        <a href="${caseUrl(next)}">${esc(next.title)} →</a>
      </nav>
    </div>`;
}
