import { $, $$, data, esc, cityById, makerById, root } from "./util.js";
import { PLANS } from "./plans.js";
import { loadAccount, saveAccount } from "./account-store.js";
import { stopsTo } from "./places.js";
import { drawRoute } from "./route.js";

// Account page (account.html). Shows the subscription saved by sign-up, or an invitation to subscribe.
// Sections marked data-for="guest" or data-for="member" show for that visitor only.
export function initDashboard() {
  if (!$("#dashboard")) return;
  const account = loadAccount();
  showGifts(account.gifts);
  if (account.member && PLANS[account.member.plan]) showMember(account);
}

const show = (who) => $$("[data-for]").forEach((el) => (el.hidden = el.dataset.for !== who));

function showGifts(gifts) {
  $("#dash-gifts").hidden = !gifts.length;
  $("#dash-gift-list").innerHTML = gifts
    .map((g) => `<li><strong>${esc(g.to)}</strong> in ${esc(g.town)}, ${esc(g.state)}: ${esc(PLANS[g.plan].name)}. First box ships ${esc(data().shipping.ships)}.</li>`)
    .join("");
}

function showMember(account) {
  const d = data(), m = account.member, city = cityById(d.currentCity);
  const { month, nextMonth, ships, arrives } = d.shipping;
  const live = $("#dash-live");
  const say = (msg) => { live.textContent = ""; setTimeout(() => (live.textContent = msg), 30); };
  let state = account;

  show("member");
  $("#dash-title").textContent = `Welcome, ${m.name.split(/\s+/)[0]}`;
  $("#dash-plan").textContent = `${PLANS[m.plan].name}, ${m.billing === "annual" ? "prepaid for 12 months" : "billed monthly"} · member since ${month}`;
  drawRoute($("#dash-route"), stopsTo(city, m), `Your box is being packed in ${city.name}. It ships ${ships} and arrives ${arrives}.`);

  // Skip next month.
  const skipBtn = $("#dash-skip"), skipText = $("#dash-skip-status");
  const showSkip = () => {
    skipBtn.setAttribute("aria-pressed", String(state.skipped));
    skipBtn.textContent = state.skipped ? `Unskip ${nextMonth}` : `Skip ${nextMonth}`;
    skipText.textContent = state.skipped ? `${nextMonth}: skipped. You won't be charged.` : `${nextMonth}: active. The city is revealed on the 1st.`;
  };
  skipBtn.addEventListener("click", () => {
    state = { ...state, skipped: !state.skipped };
    saveAccount(state); showSkip();
    say(state.skipped ? `${nextMonth} box skipped.` : `${nextMonth} box is active again.`);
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
    saveAccount(state);
    light(id, n);
    const p = items.find((x) => x.id === id);
    say(`You rated ${p.name} ${n} out of 5.`);
  });

  // Passport: the first stamp waits for this month's box. The Postcard plan doesn't include stamps (see plans.html).
  const hasStamps = m.plan !== "postcard";
  $("#dash-passport-intro").textContent = hasStamps
    ? `You get a stamp for every city you receive. ${city.name} will be your first.`
    : "City stamps come with the Weekender and Local plans.";
  $("#dash-passport").innerHTML = hasStamps
    ? `<li><a class="stamp stamp--open" href="${root()}${city.url}"><span class="stamp__city">${esc(city.name)}</span><span class="stamp__meta">Stamped on delivery, ${esc(arrives.split(", ")[1])}</span></a></li>`
    : "";

  // Cancel, with a second step so one stray click can't do it.
  const ask = $("#dash-cancel"), confirm = $("#dash-cancel-confirm");
  const asking = (on) => { ask.hidden = on; confirm.hidden = !on; };
  ask.addEventListener("click", () => { asking(true); $("#dash-cancel-no").focus(); });
  $("#dash-cancel-no").addEventListener("click", () => { asking(false); ask.focus(); });
  $("#dash-cancel-yes").addEventListener("click", () => {
    saveAccount({ ...state, member: null, skipped: false, ratings: {} });
    show("guest");
    $("#dash-title").textContent = "Your account";
    $("#dash-plan").textContent = "Your subscription is canceled.";
    $("#dash-title").focus();
    say("Your subscription is canceled.");
  });
}
