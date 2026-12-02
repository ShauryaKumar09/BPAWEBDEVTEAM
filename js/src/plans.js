import { $$ } from "./util.js";

export const PLANS = {
  postcard: { name: "The Postcard", monthly: 34, annual: 29 },
  weekender: { name: "The Weekender", monthly: 55, annual: 47 },
  local: { name: "The Local", monthly: 85, annual: 72 },
};

// Billing toggle: swaps prices and keeps every Select link carrying ?plan=&billing=.
export function initPlans() {
  $$("[data-billing-toggle]").forEach((group) => {
    const scope = group.closest("[data-plans-scope]") || document;

    const set = (billing) => {
      group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.billing === billing)));
      scope.querySelectorAll("[data-price]").forEach((el) => {
        el.textContent = "$" + PLANS[el.dataset.price][billing];
      });
      scope.querySelectorAll("[data-per]").forEach((el) => {
        el.textContent = billing === "annual" ? "/ month, billed yearly" : "/ month";
      });
      scope.querySelectorAll("[data-plan-link]").forEach((a) => {
        const path = a.getAttribute("href").split("?")[0];
        a.setAttribute("href", `${path}?plan=${a.dataset.planLink}&billing=${billing}`);
      });
    };

    group.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => set(b.dataset.billing)));
    const pressed = group.querySelector('[aria-pressed="true"]');
    set(pressed ? pressed.dataset.billing : "monthly");
  });
}
