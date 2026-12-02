export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const data = () => window.MARLOWBY;
export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Path prefix to the site root ("" or "../"), read from the search dialog the shared header carries.
export const root = () => {
  const dlg = $(".search-dialog");
  return (dlg && dlg.dataset.root) || "";
};
export const cityById = (id) => data().cities.find((c) => c.id === id);
export const makerById = (id) => data().makers.find((m) => m.id === id);
export const cityLabel = (id) => {
  const c = cityById(id);
  return c ? `${c.name}, ${c.state}` : "";
};

// Responsive <picture> for a photo in assets/img (800 and 1600 wide, WebP with JPG fallback).
export const picture = (name, alt, sizes = "(min-width: 900px) 25vw, 50vw") => {
  const base = `${root()}assets/img/${name}`;
  return (
    `<picture><source type="image/webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="${sizes}">` +
    `<img src="${base}-800.jpg" srcset="${base}-800.jpg 800w, ${base}-1600.jpg 1600w" sizes="${sizes}" ` +
    `alt="${esc(alt)}" width="800" height="1000" loading="lazy" decoding="async"></picture>`
  );
};

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
