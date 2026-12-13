import { cityMonth } from "./calendar.js";
import { $, data, esc, root, cityLabel, makerById } from "./util.js";

// Site search in a <dialog>: grouped results, arrow keys and Enter, Escape returns focus to the opener.
export function initSearch() {
  const dlg = $(".search-dialog");
  const opener = $(".search-open");
  if (!dlg || !opener || !data()) return;
  const input = $("#site-search", dlg);
  const out = $("#search-results", dlg);
  const close = $(".search-close", dlg);
  let active = -1;

  opener.addEventListener("click", () => {
    dlg.showModal();
    input.focus();
  });
  close.addEventListener("click", () => dlg.close());
  dlg.addEventListener("close", () => opener.focus());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  const r = root();
  const has = (q, ...fields) => fields.some((f) => f && f.toLowerCase().includes(q));

  function results(q) {
    const d = data();
    const cities = d.cities
      .filter((c) => has(q, c.name, c.state, c.blurb, cityMonth(c)))
      .map((c) => ({ href: r + c.url, title: `${c.name}, ${c.state}`, sub: cityMonth(c) + (c.current ? " · this month's box" : "") }));
    const makers = d.makers
      .filter((m) => has(q, m.name, m.category, m.line, cityLabel(m.city)))
      .map((m) => ({ href: `${r}maker.html?id=${m.id}`, title: m.name, sub: `${m.category} · ${cityLabel(m.city)}` }));
    const products = d.products
      .filter((p) => has(q, p.name, cityLabel(p.city)))
      .map((p) => ({ href: `${r}maker.html?id=${p.maker}`, title: p.name, sub: makerById(p.maker).name }));
    return [["Cities", cities], ["Makers", makers], ["Products", products]].filter(([, list]) => list.length);
  }

  function draw() {
    const raw = input.value.trim();
    const q = raw.toLowerCase();
    active = -1;
    input.removeAttribute("aria-activedescendant");
    if (q.length < 2) {
      out.innerHTML = "";
      input.setAttribute("aria-expanded", "false");
      return;
    }
    const groups = results(q);
    input.setAttribute("aria-expanded", "true");
    if (!groups.length) {
      out.innerHTML =
        `<p class="search-dialog__empty" role="status">No results for “${esc(raw)}”. ` +
        `Try browsing <a href="${r}cities.html">Cities</a> or <a href="${r}makers.html">Makers</a>.</p>`;
      return;
    }
    let i = 0;
    out.innerHTML = groups
      .map(
        ([label, list]) =>
          `<h3>${label}</h3><ul role="group" aria-label="${label}">` +
          list
            .map((x) => `<li><a role="option" id="sr-${i++}" aria-selected="false" href="${esc(x.href)}">${esc(x.title)}<span>${esc(x.sub)}</span></a></li>`)
            .join("") +
          "</ul>"
      )
      .join("");
  }

  input.addEventListener("input", draw);
  input.addEventListener("keydown", (e) => {
    const opts = [...out.querySelectorAll("[role=option]")];
    if (!opts.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o, n) => o.setAttribute("aria-selected", String(n === active)));
      input.setAttribute("aria-activedescendant", opts[active].id);
      opts[active].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      (opts[active] || opts[0]).click();
    }
  });
}
