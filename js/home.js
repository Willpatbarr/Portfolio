import { profile, experience, featured, earlier, skills } from './data.js';
import { renderHeader, renderFooter, visuals, caseUrl, esc, logos, titleContent } from './site.js';

renderHeader();
renderFooter();

const links = `
  <a class="pill solid" href="mailto:${profile.email}">Email me</a>
  <a class="pill" href="${profile.resume}" target="_blank" rel="noopener">Résumé (PDF)</a>
  <a class="pill" href="${profile.github}" target="_blank" rel="noopener">GitHub</a>
  <a class="pill" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`;
document.getElementById("intro-links").innerHTML = links;
document.getElementById("contact-links").innerHTML = links;

document.getElementById("experience-list").innerHTML = experience.map(e => `
  <article class="job">
    <div class="job-meta">
      <div class="role">${esc(e.role)}</div>
      <div>${esc(e.team)}</div>
      <div>${esc(e.period)}</div>
    </div>
    <div>
      <h3>${esc(e.product)}</h3>
      <p>${esc(e.summary)}</p>
      <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="stack">${e.stack.map(esc).join(" · ")}</p>
    </div>
  </article>`).join("");

document.getElementById("work-list").innerHTML = featured.map((p, i) => {
  const head = `
    <div class="work-head">
      <h3 class="titled">${logos(p)}${titleContent(p)}</h3>
      <span class="status">${esc(p.status)}</span>
    </div>
    <p class="caption">${esc(p.caption)}</p>`;
  const pics = visuals(p, { eager: i === 0 });
  // A suite of apps reads title-first; single projects lead with their picture.
  const suite = p.image && p.banner?.marks;
  return `
  <a class="work-item${suite ? " suite" : ""}" href="${caseUrl(p)}">
    ${suite ? head + pics : pics + head}
    <div class="facts">
      <span><strong>Role</strong> ${esc(p.role)}</span>
      <span><strong>Stack</strong> ${p.stack.slice(0, 4).map(esc).join(", ")}</span>
    </div>
    <span class="more">Read the case study →</span>
  </a>`;
}).join("");

document.getElementById("earlier-list").innerHTML = earlier.map(p => `
  <li>
    <span class="t">${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${esc(p.title)} ↗</a>` : esc(p.title)}</span>
    <span class="d">${esc(p.text)}</span>
    <span class="s">${esc(p.stack)}</span>
  </li>`).join("");

document.getElementById("skills-list").innerHTML = `
  <dt>Strongest in</dt>
  <dd>${skills.primary.map(s => `<span class="chip primary">${esc(s)}</span>`).join("")}</dd>
  <dt>Also used</dt>
  <dd>${skills.secondary.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</dd>`;
