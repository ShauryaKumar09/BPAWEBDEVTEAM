// Entry point. Bundled by esbuild into js/site.js (a classic script, so it runs from file://).
import { initDates } from "./calendar.js";
import { initNav } from "./nav.js";
import { initSearch } from "./search.js";
import { initPlans } from "./plans.js";
import { initSignup } from "./signup.js";
import { initDirectory, initProfile, initCityLists } from "./makers.js";
import { initDashboard } from "./dashboard.js";

const start = () => {
  initDates();
  initNav();
  initSearch();
  initPlans();
  initSignup();
  initDirectory();
  initProfile();
  initCityLists();
  initDashboard();
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
