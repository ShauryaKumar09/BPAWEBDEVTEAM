import { $, data, esc, root, picture, cityLabel, cityById, makerById } from "./util.js";

const card = (m) =>
  `<li><a class="card" href="${root()}maker.html?id=${m.id}">` +
  `<div class="media media--45">${picture(m.photo, m.photoAlt)}</div>` +
  `<div><p class="card__meta">${esc(m.category)} · ${esc(cityLabel(m.city))}</p><h3>${esc(m.name)}</h3>` +
  `<p class="card__line">${esc(m.line)}</p></div></a></li>`;

// Makers directory: text + city + category filters, live count, empty state.
export function initDirectory() {
  const list = $("#maker-list");
  if (!list || !data()) return;
  const q = $("#maker-q"), city = $("#maker-city"), cat = $("#maker-cat"), count = $("#maker-count");
  const empty = $("#maker-empty");
  const d = data();

  city.innerHTML = `<option value="">All cities</option>` + d.cities.map((c) => `<option value="${c.id}">${esc(c.name)}, ${c.state}</option>`).join("");
  const params = new URLSearchParams(location.search);
  if (params.get("city")) city.value = params.get("city");

  const productsOf = (id) => d.products.filter((p) => p.maker === id).map((p) => p.name).join(" ");

  function draw() {
    const text = q.value.trim().toLowerCase();
    const shown = d.makers.filter((m) => {
      if (city.value && m.city !== city.value) return false;
      if (cat.value && m.category !== cat.value) return false;
      if (!text) return true;
      return [m.name, m.category, m.line, cityLabel(m.city), productsOf(m.id)].join(" ").toLowerCase().includes(text);
    });
    list.innerHTML = shown.map(card).join("");
    count.textContent = `${shown.length} ${shown.length === 1 ? "maker" : "makers"}`;
    empty.hidden = shown.length > 0;
    list.hidden = shown.length === 0;
  }

  $("#maker-clear").addEventListener("click", () => {
    q.value = "";
    city.value = "";
    cat.value = "";
    draw();
    q.focus();
  });
  [q, city, cat].forEach((el) => el.addEventListener("input", draw));
  $("#maker-filters").addEventListener("submit", (e) => e.preventDefault());
  draw();
}

// Maker profile from ?id=, with a not-found state for unknown ids.
export function initProfile() {
  const host = $("#maker-profile");
  if (!host || !data()) return;
  const m = makerById(new URLSearchParams(location.search).get("id") || "");
  if (!m) {
    document.title = "Maker not found · Marlowby";
    $("#maker-missing").hidden = false;
    return;
  }
  const c = cityById(m.city);
  const products = data().products.filter((p) => p.maker === m.id);
  document.title = `${m.name} · Makers · Marlowby`;
  host.innerHTML =
    `<div class="split split--5-6">` +
    `<div class="media media--45">${picture(m.photo, m.photoAlt, "(min-width: 900px) 45vw, 100vw")}</div>` +
    `<div class="stack"><p class="tag">${esc(m.category)} · ${esc(m.neighborhood)}, ${esc(c.name)}</p>` +
    `<h1>${esc(m.name)}</h1><p class="lede">${esc(m.line)}</p><p>${esc(m.story)}</p>` +
    `<div><h2 class="h-small">In the ${esc(c.name)} box</h2><ul class="plain-list">${products.map((p) => `<li>${esc(p.name)}</li>`).join("")}</ul></div>` +
    `<div class="btn-row"><a class="btn btn--dark" href="${root()}${c.url}">Back to the ${esc(c.name)} box</a>` +
    `<a class="btn btn--line" href="${root()}makers.html">All makers</a></div></div></div>`;
  host.hidden = false;
}

// City pages: list that city's makers and products from the data, so they never drift.
export function initCityLists() {
  const products = $("[data-city-products]");
  const makers = $("[data-city-makers]");
  if (!data()) return;
  if (products) {
    const id = products.dataset.cityProducts;
    products.innerHTML = data()
      .products.filter((p) => p.city === id)
      .map((p) => {
        const m = makerById(p.maker);
        return `<li><a class="card" href="${root()}maker.html?id=${m.id}"><div class="media media--45">${picture(m.photo, m.photoAlt)}</div>` +
          `<div><p class="card__meta">${esc(m.name)} · ${esc(m.category)}</p><h3>${esc(p.name)}</h3></div></a></li>`;
      })
      .join("");
  }
  if (makers) {
    const id = makers.dataset.cityMakers;
    makers.innerHTML = data().makers.filter((m) => m.city === id).map(card).join("");
  }
}
