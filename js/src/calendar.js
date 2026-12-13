// Every date on the site, worked out from today's date, so the site never goes stale.
// Each month's box: orders close on the 15th, it ships on the 18th and arrives on the 22nd (or the Monday after,
// when the 22nd is a Sunday). From the 16th, the site sells the next month's box.
const ORDER_BY = 15, SHIPS = 18, ARRIVES = 22;
const format = (date, options) => date.toLocaleDateString("en-US", options);

function box(year, month) {
  const first = new Date(year, month, 1); // Date rolls month 12 or -1 into the next or last year
  const on = (day) => new Date(first.getFullYear(), first.getMonth(), day);
  const arrivesOn = on(on(ARRIVES).getDay() === 0 ? ARRIVES + 1 : ARRIVES);
  return {
    key: `${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, "0")}`,
    month: format(first, { month: "long" }),
    monthYear: format(first, { month: "long", year: "numeric" }),
    deadline: format(on(ORDER_BY), { month: "short", day: "numeric" }),
    ships: format(on(SHIPS), { month: "long", day: "numeric" }),
    arrives: format(arrivesOn, { weekday: "long", month: "long", day: "numeric" }),
    // The day the next month's city is announced.
    reveal: format(on(ORDER_BY + 1), { month: "long", day: "numeric" }),
    revealOn: on(ORDER_BY + 1), shipsOn: on(SHIPS), arrivesOn,
  };
}

// The box on sale today, or the one `ago` months before it.
export function currentBox(ago = 0) {
  const now = new Date();
  return box(now.getFullYear(), now.getMonth() + (now.getDate() > ORDER_BY ? 1 : 0) - ago);
}

export function boxFromKey(key) {
  const [year, month] = key.split("-").map(Number);
  return box(year, month - 1);
}

export function boxAfter(b) {
  const [year, month] = b.key.split("-").map(Number);
  return box(year, month);
}

// "December 2026" for a city in data.js.
export const cityMonth = (city) => currentBox(city.monthsAgo).monthYear;

// Fills elements such as <span data-date="Order by {deadline}" data-ago="1">. Their HTML text is the no-script fallback.
export function initDates() {
  document.querySelectorAll("[data-date]").forEach((el) => {
    const b = currentBox(Number(el.dataset.ago || 0));
    el.textContent = el.dataset.date.replace(/\{(\w+)\}/g, (_, name) => b[name]);
  });
}
