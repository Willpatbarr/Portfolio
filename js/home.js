import { profile, experience, featured, earlier, skills } from './data.js';
import { renderHeader, renderFooter, projectVisual, tags, projectUrl, esc, card } from './site.js';

renderHeader();
renderFooter();

document.getElementById("experience-list").innerHTML = experience.map(e => `
  <article class="experience-card">
    <div class="exp-side">
      <p class="exp-role">${esc(e.role)}</p>
      <p class="exp-org">${esc(e.org)}</p>
      <p class="exp-period">${esc(e.period)}</p>
      <span class="exp-badge">Production Android</span>
    </div>
    <div class="exp-body">
      <h3>${esc(e.product)}</h3>
      <p>${esc(e.summary)}</p>
      <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      ${tags(e.stack)}
    </div>
  </article>`).join("");

document.getElementById("featured-list").innerHTML = featured.map((p, i) => `
  <a class="feature" href="${projectUrl(p)}">
    <div class="feature-visual">${projectVisual(p, { eager: i === 0 })}</div>
    <div class="feature-body">
      <p class="eyebrow">${esc(p.kind)}</p>
      <h3>${esc(p.title)}</h3>
      <p class="feature-tagline">${esc(p.tagline)}</p>
      <p class="summary">${esc(p.summary)}</p>
      ${tags(p.stack)}
      <span class="read-more">Read the case study →</span>
    </div>
  </a>`).join("");

document.getElementById("earlier-grid").innerHTML = earlier.map(card).join("");

document.getElementById("skills-grid").innerHTML = skills.map(s => `
  <div class="skill-group">
    <h3>${esc(s.group)}</h3>
    ${tags(s.items)}
  </div>`).join("");

document.getElementById("contact-actions").innerHTML = `
  <a class="btn btn-primary" href="mailto:${profile.email}">${esc(profile.email)}</a>
  <a class="btn btn-ghost" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
  <a class="btn btn-ghost" href="${profile.github}" target="_blank" rel="noopener">GitHub</a>`;
