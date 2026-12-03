import { $, $$, data, esc, cityById, makerById, root } from "./util.js";
import { PLANS } from "./plans.js";

// Demo member account (account.html). State lives only in this browser's localStorage;
// if storage is blocked (some browsers on file://), it lives in memory for this visit.
const KEY = "marlowby-demo";
const START = () => ({ skipped: false, ratings: {} });
let memory = START();

function load() {
  try { return { ...START(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) { return memory; }
}
function save(state) {
  memory = state;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* stays in memory */ }
}

export function initDashboard() {
  const page = $("#dashboard");
  if (!page) return;
  const d = data(), m = d.member, city = cityById(d.currentCity);
  const live = $("#dash-live");
  const say = (msg) => { live.textContent = ""; setTimeout(() => (live.textContent = msg), 30); };
  let state = load();

  $("#dash-name").textContent = m.name.split(" ")[0];
  $("#dash-plan").textContent = `${PLANS[m.plan].name} plan · member since ${m.since}`;

  // Skip next month.
  const skipBtn = $("#dash-skip"), skipText = $("#dash-skip-status");
  const showSkip = () => {
    skipBtn.setAttribute("aria-pressed", String(state.skipped));
    skipBtn.textContent = state.skipped ? `Unskip ${m.nextMonth}` : `Skip ${m.nextMonth}`;
    skipText.textContent = state.skipped ? `${m.nextMonth}: skipped. You won't be charged.` : `${m.nextMonth}: active. The city is revealed on the 1st.`;
  };
  skipBtn.addEventListener("click", () => {
    state = { ...state, skipped: !state.skipped };
    save(state); showSkip();
    say(state.skipped ? `${m.nextMonth} box skipped.` : `${m.nextMonth} box is active again.`);
  });
  showSkip();

  // Rate each item in this month's box, 1 to 5 stars.
  const items = d.products.filter((p) => p.city === city.id);
  const rate = $("#dash-ratings");
  rate.innerHTML = items
    .map((p) => {
      const maker = makerById(p.maker);
      const stars = [1, 2, 3, 4, 5]
        .map((n) => `<label><input type="radio" name="rate-${esc(p.id)}" value="${n}"${state.ratings[p.id] === n ? " checked" : ""}><span class="visually-hidden">${n} star${n > 1 ? "s" : ""}</span></label>`)
        .join("");
      return `<li><fieldset class="stars"><legend><strong>${esc(p.name)}</strong> <span>${esc(maker ? maker.name : "")}</span></legend><div class="stars__row">${stars}</div></fieldset></li>`;
    })
    .join("");
  const light = (id, n) =>
    $$(`input[name="rate-${id}"]`, rate).forEach((r) => r.parentElement.classList.toggle("is-lit", Number(r.value) <= n));
  items.forEach((p) => light(p.id, state.ratings[p.id] || 0));
  rate.addEventListener("change", (e) => {
    const input = e.target;
    if (!input.name || !input.name.startsWith("rate-")) return;
    const id = input.name.slice(5), n = Number(input.value);
    state = { ...state, ratings: { ...state.ratings, [id]: n } };
    save(state);
    light(id, n);
    const p = items.find((x) => x.id === id);
    say(`You rated ${p.name} ${n} out of 5.`);
  });

  // Passport: a stamp for each city received, an open slot for this month's city.
  const pass = $("#dash-passport");
  const stamp = (c) => `<li><a class="stamp" href="${root()}${c.url}"><span class="stamp__city">${esc(c.name)}</span><span class="stamp__meta">${esc(c.state)} · Box ${c.boxNo}</span></a></li>`;
  pass.innerHTML =
    [...m.received].reverse().map((id) => stamp(cityById(id))).join("") +
    `<li><a class="stamp stamp--open" href="${root()}${city.url}"><span class="stamp__city">${esc(city.name)}</span><span class="stamp__meta">Stamped on delivery, ${esc(m.shipment.arrives.split(", ")[1])}</span></a></li>`;

  $("#dash-reset").addEventListener("click", () => {
    state = START(); save(state); showSkip();
    items.forEach((p) => light(p.id, 0));
    $$("input[type=radio]", rate).forEach((r) => (r.checked = false));
    say("Demo reset to its starting state.");
  });
}
