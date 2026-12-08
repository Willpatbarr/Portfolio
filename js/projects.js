import { allProjects } from './data.js';
import { renderHeader, renderFooter, card } from './site.js';

renderHeader("projects");
renderFooter();

// Filter by the first word of each project's kind ("iOS · Team" -> "iOS").
const category = p => p.kind.split("·")[0].trim();
const categories = ["All", ...new Set(allProjects.map(category))];

const filters = document.getElementById("filters");
const grid = document.getElementById("project-grid");

function show(cat) {
  grid.innerHTML = allProjects.filter(p => cat === "All" || category(p) === cat).map(card).join("");
  filters.querySelectorAll(".filter").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
}

filters.innerHTML = categories
  .map(c => `<button class="filter" type="button" data-cat="${c}" aria-pressed="false">${c}</button>`)
  .join("");
filters.addEventListener("click", e => {
  const b = e.target.closest(".filter");
  if (b) show(b.dataset.cat);
});

show("All");
