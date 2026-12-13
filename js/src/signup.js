import { currentBox } from "./calendar.js";
import { $, $$, data, esc, cityById } from "./util.js";
import { PLANS } from "./plans.js";
import { loadAccount, saveAccount, accountLink } from "./account-store.js";
import { isState } from "./places.js";

// Four-step sign-up: plan, delivery, gift or self, review. Validates each step, then saves the account in this browser.
export function initSignup() {
  const form = $("#signup-form");
  if (!form) return;
  const steps = $$(".step", form);
  const marks = $$(".progress li");
  const back = $("#step-back"), next = $("#step-next"), submit = $("#step-submit");
  let at = 0;

  // Preselect from ?plan=&billing= (unknown plan: nothing selected).
  const params = new URLSearchParams(location.search);
  const plan = params.get("plan");
  if (plan && PLANS[plan]) form.querySelector(`input[name=plan][value="${plan}"]`).checked = true;
  if (params.get("who") === "gift") form.querySelector('input[name=who][value="gift"]').checked = true;
  if (params.get("billing") === "annual") form.querySelector('input[name=billing][value="annual"]').checked = true;

  const val = (name) => (form.elements[name] && form.elements[name].value ? form.elements[name].value.trim() : "");
  const picked = (name) => { const el = form.querySelector(`input[name=${name}]:checked`); return el ? el.value : ""; };

  function summary() {
    const p = PLANS[picked("plan")];
    const billing = picked("billing") || "monthly";
    $("#sum-plan").textContent = p ? p.name : "Not chosen";
    $("#sum-billing").textContent = billing === "annual" ? "Prepay 12 months" : "Monthly";
    $("#sum-price").textContent = p ? `$${p[billing]} / month` : "–";
    $("#sum-city").textContent = cityById(data().currentCity).name;
  }

  const rules = {
    plan: () => (picked("plan") ? "" : "Choose a plan to continue."),
    name: () => (val("name") ? "" : "Enter a full name."),
    street: () => (val("street") ? "" : "Enter a street address."),
    town: () => (val("town") ? "" : "Enter a city or town."),
    state: () => (isState(val("state").toUpperCase()) ? "" : "Enter a two-letter state code, like GA."),
    zip: () => (/^\d{5}$/.test(val("zip")) ? "" : val("zip") ? "ZIP codes are 5 digits." : "Enter a ZIP code."),
    email: () => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("email")) ? "" : "Enter an email address like name@example.com."),
    giftname: () => (picked("who") !== "gift" || val("giftname") ? "" : "Enter who the gift is from."),
  };

  function showError(name, msg) {
    const err = $(`#err-${name}`);
    const fields = form.querySelectorAll(`[name=${name}]`);
    fields.forEach((f) => (msg ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid")));
    if (err) { err.textContent = msg; err.hidden = !msg; }
  }

  function validStep(i) {
    let first = null;
    $$("[data-rule]", steps[i]).forEach((el) => {
      const name = el.dataset.rule;
      const msg = rules[name]();
      showError(name, msg);
      if (msg && !first) first = form.querySelector(`[name=${name}]`);
    });
    if (first) first.focus();
    return !first;
  }

  function review() {
    const who = picked("who") === "gift" ? `Gift from ${esc(val("giftname"))}` : "For me";
    $("#review").innerHTML =
      `<dt>Plan</dt><dd>${esc($("#sum-plan").textContent)}, ${esc($("#sum-billing").textContent.toLowerCase())}</dd>` +
      `<dt>Ships to</dt><dd>${esc(val("name"))}<br>${esc(val("street"))}<br>${esc(val("town"))}, ${esc(val("state").toUpperCase())} ${esc(val("zip"))}</dd>` +
      `<dt>Email</dt><dd>${esc(val("email"))}</dd><dt>Who it's for</dt><dd>${who}</dd>`;
  }

  function show(i) {
    at = i;
    steps.forEach((s, n) => (s.hidden = n !== i));
    marks.forEach((m, n) => {
      m.classList.toggle("is-done", n < i);
      if (n === i) m.setAttribute("aria-current", "step"); else m.removeAttribute("aria-current");
    });
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    submit.hidden = i !== steps.length - 1;
    if (i === steps.length - 1) review();
    $("#step-status").textContent = `Step ${i + 1} of ${steps.length}: ${steps[i].querySelector("legend").textContent}`;
    steps[i].querySelector("legend").focus();
  }

  form.addEventListener("change", (e) => {
    summary();
    if (e.target.name === "who") $("#gift-fields").hidden = picked("who") !== "gift";
  });
  next.addEventListener("click", () => { if (validStep(at)) show(at + 1); });
  back.addEventListener("click", () => show(at - 1));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    for (let i = 0; i < steps.length - 1; i++) if (!validStep(i)) return show(i);
    const done = $("#signup-done");
    const gift = picked("who") === "gift";
    const order = { plan: picked("plan"), billing: picked("billing"), town: val("town"), state: val("state").toUpperCase() };
    const account = loadAccount();
    if (gift) account.gifts = [...account.gifts, { ...order, to: val("name"), firstBox: currentBox().key }];
    else Object.assign(account, { member: { ...order, name: val("name"), firstBox: currentBox().key }, stamped: false, skipped: "", ratings: {} });
    saveAccount(account);
    $("#done-title").textContent = gift ? "Your gift is ordered." : "You're in.";
    $("#done-who").textContent = gift ? `${val("name")}'s first box` : "Your first box";
    $("#done-ships").textContent = currentBox().ships;
    $("#done-account").href = accountLink(account);
    $("#done-plan").textContent = `${$("#sum-plan").textContent} (${$("#sum-billing").textContent.toLowerCase()})`;
    $("#done-city").textContent = `${cityById(data().currentCity).name}, ${cityById(data().currentCity).state}`;
    form.closest(".signup").hidden = true;
    done.hidden = false;
    done.querySelector("h2").focus();
  });

  $$("legend", form).forEach((l) => (l.tabIndex = -1));
  summary();
  $("#gift-fields").hidden = picked("who") !== "gift";
  steps.forEach((s, n) => (s.hidden = n !== 0));
  back.hidden = true;
  submit.hidden = true;
}
