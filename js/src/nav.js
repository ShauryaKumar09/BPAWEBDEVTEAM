import { $ } from "./util.js";

// Full-screen mobile menu: aria-expanded on the toggle, Escape closes, focus returns to the toggle.
export function initNav() {
  const toggle = $(".menu-toggle");
  const menu = $("#mobile-menu");
  const close = $(".menu-close");
  if (!toggle || !menu || !close) return;

  const open = () => {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    close.focus();
  };
  const shut = () => {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    toggle.focus();
  };

  toggle.addEventListener("click", open);
  close.addEventListener("click", shut);
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") shut();
  });
  window.addEventListener("resize", () => {
    if (!menu.hidden && window.innerWidth >= 900) shut();
  });
}
