import { currentBox, boxFromKey, boxAfter } from "./calendar.js";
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

function firstBoxLine(gift) {
  const first = gift.firstBox ? boxFromKey(gift.firstBox) : currentBox();
  return `First box ${new Date() < first.shipsOn ? "ships" : "shipped"} ${esc(first.ships)}.`;
}

function showGifts(gifts) {
  $("#dash-gifts").hidden = !gifts.length;
  $("#dash-gift-list").innerHTML = gifts
    .map((g) => `<li><strong>${esc(g.to)}</strong> in ${esc(g.town)}, ${esc(g.state)}: ${esc(PLANS[g.plan].name)}. ${firstBoxLine(g)}</li>`)
    .join("");
}

function showMember(account) {
  const d = data(), m = account.member, city = cityById(d.currentCity);
  const today = new Date();
  const first = m.firstBox ? boxFromKey(m.firstBox) : currentBox();
  // Follow the first box until it's delivered, then the box on sale now.
  const box = today < first.arrivesOn ? first : currentBox();
  const next = boxAfter(box), nextMonth = next.monthYear;
  const live = $("#dash-live");
  const say = (msg) => { live.textContent = ""; setTimeout(() => (live.textContent = msg), 30); };
  let state = account;
  const hasStamps = m.plan !== "postcard";

  show("member");
  $("#dash-title").textContent = `Welcome, ${m.name.split(/\s+/)[0]}`;
  $("#dash-plan").textContent = `${PLANS[m.plan].name}, ${m.billing === "annual" ? "prepaid for 12 months" : "billed monthly"} · member since ${first.monthYear}`;

  // Where the box is today: still being packed, or at the last stop its day has reached.
  const stops = stopsTo(city, m);
  const day = today < box.shipsOn ? 0 : 1 + Math.floor((today - box.shipsOn) / 864e5);
  const here = stops.filter((s) => s.day <= Math.max(1, day)).length - 1;
  drawRoute($("#dash-route"), stops, {
    start: here,
    summary: day
      ? `Your box is in ${stops[here].name}, ${stops[here].state}. It arrives ${box.arrives}.`
      : `Your box is being packed in ${city.name}. It ships ${box.ships} and arrives ${box.arrives}.`,
    onArrive: (note) => {
      if (!hasStamps) { note.textContent = "Delivered."; return; }
      note.innerHTML = `Delivered. <a href="#pass-title">See your ${esc(city.name)} stamp</a>`;
      if (!state.stamped) { state = { ...state, stamped: true }; saveAccount(state); showStamp(true); }
    },
  });

  // Skip next month.
  const skipBtn = $("#dash-skip"), skipText = $("#dash-skip-status");
  const showSkip = () => {
    const skipped = state.skipped === next.key;
    skipBtn.setAttribute("aria-pressed", String(skipped));
    skipBtn.textContent = skipped ? `Unskip ${nextMonth}` : `Skip ${nextMonth}`;
    skipText.textContent = skipped ? `${nextMonth}: skipped. You won't be charged.` : `${nextMonth}: active.${today < box.revealOn ? ` The city is revealed ${box.reveal}.` : ""}`;
  };
  skipBtn.addEventListener("click", () => {
    state = { ...state, skipped: state.skipped === next.key ? "" : next.key };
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

  // Passport: the first stamp fills in when the box is delivered, or when "Play the trip" reaches the door.
  // The Postcard plan doesn't include stamps (see plans.html).
  if (today >= first.arrivesOn) state = { ...state, stamped: true };
  $("#dash-passport-intro").textContent = hasStamps
    ? "You get a stamp for every city you receive."
    : "City stamps come with the Weekender and Local plans.";
  function showStamp(isNew) {
    const meta = state.stamped ? `${city.state} · Box ${city.boxNo}` : `Stamped on delivery, ${box.arrives.split(", ")[1]}`;
    $("#dash-passport").innerHTML =
      `<li><a class="stamp${state.stamped ? "" : " stamp--open"}" href="${root()}${city.url}"><span class="stamp__city">${esc(city.name)}</span><span class="stamp__meta">${esc(meta)}</span></a></li>`;
    if (!isNew || !("IntersectionObserver" in window)) return;
    // Press the stamp down once it's on screen.
    const stamp = $("#dash-passport .stamp");
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { seen.disconnect(); stamp.classList.add("stamp--pressed"); }
    }, { threshold: 0.8 });
    seen.observe(stamp);
  }
  if (hasStamps) showStamp(false);

  // Cancel, with a second step so one stray click can't do it.
  const ask = $("#dash-cancel"), confirm = $("#dash-cancel-confirm");
  const asking = (on) => { ask.hidden = on; confirm.hidden = !on; };
  ask.addEventListener("click", () => { asking(true); $("#dash-cancel-no").focus(); });
  $("#dash-cancel-no").addEventListener("click", () => { asking(false); ask.focus(); });
  $("#dash-cancel-yes").addEventListener("click", () => {
    saveAccount({ ...state, member: null, stamped: false, skipped: "", ratings: {} });
    show("guest");
    $("#dash-title").textContent = "Your account";
    $("#dash-plan").textContent = "Your subscription is canceled.";
    $("#dash-title").focus();
    say("Your subscription is canceled.");
  });
}
