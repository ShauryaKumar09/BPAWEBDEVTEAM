// Entry point. Bundled by esbuild into js/site.js (a classic script, so it runs from file://).
import { initNav } from "./nav.js";
import { initSearch } from "./search.js";
import { initNewsletter } from "./newsletter.js";
import { initPlans } from "./plans.js";
import { initSignup } from "./signup.js";
import { initDirectory, initProfile, initCityLists } from "./makers.js";

const start = () => {
  initNav();
  initSearch();
  initNewsletter();
  initPlans();
  initSignup();
  initDirectory();
  initProfile();
  initCityLists();
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
