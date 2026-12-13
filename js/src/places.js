import { project } from "./us-map.js";

// A central point for each state, as [lon, lat]. Boxes for Alaska and Hawaii fly from a gateway city,
// and those towns are off the edge of the drawn map (the globe shows them).
const STATES = {
  AL: [-86.8, 32.8], AR: [-92.4, 34.8], AZ: [-111.7, 34.0], CA: [-119.8, 36.8], CO: [-105.0, 39.4], CT: [-72.7, 41.6],
  DC: [-77.04, 38.9], DE: [-75.5, 39.0], FL: [-81.6, 28.3], GA: [-83.8, 32.9], IA: [-93.6, 41.9], ID: [-115.0, 43.8],
  IL: [-89.2, 40.0], IN: [-86.2, 39.9], KS: [-97.5, 38.4], KY: [-85.0, 37.8], LA: [-92.0, 30.9], MA: [-71.8, 42.3],
  MD: [-76.8, 39.1], ME: [-69.3, 45.0], MI: [-84.7, 43.3], MN: [-94.2, 45.6], MO: [-92.5, 38.4], MS: [-89.7, 32.7],
  MT: [-110.0, 46.9], NC: [-79.4, 35.6], ND: [-100.0, 47.4], NE: [-98.5, 41.2], NH: [-71.6, 43.5], NJ: [-74.6, 40.2],
  NM: [-106.1, 34.6], NV: [-116.8, 39.2], NY: [-75.5, 42.8], OH: [-82.8, 40.2], OK: [-97.4, 35.5], OR: [-121.5, 44.2],
  PA: [-77.6, 40.8], RI: [-71.5, 41.7], SC: [-80.9, 33.9], SD: [-99.8, 44.4], TN: [-86.4, 35.8], TX: [-98.2, 31.2],
  UT: [-111.7, 39.8], VA: [-78.3, 37.6], VT: [-72.7, 44.0], WA: [-120.8, 47.4], WI: [-89.8, 44.3], WV: [-80.7, 38.7],
  WY: [-107.3, 43.0],
};
const GATEWAYS = {
  AK: { home: [-151.0, 63.0], name: "Seattle", state: "WA", geo: [-122.33, 47.61] },
  HI: { home: [-157.5, 20.8], name: "Los Angeles", state: "CA", geo: [-118.24, 34.05] },
};
const HUBS = [
  ["Atlanta", "GA", -84.39, 33.75], ["Columbia", "SC", -81.03, 34.0], ["Charlotte", "NC", -80.84, 35.23], ["Richmond", "VA", -77.44, 37.54],
  ["Baltimore", "MD", -76.61, 39.29], ["Philadelphia", "PA", -75.17, 39.95], ["Hartford", "CT", -72.68, 41.76], ["Jacksonville", "FL", -81.66, 30.33],
  ["Birmingham", "AL", -86.8, 33.52], ["Nashville", "TN", -86.78, 36.16], ["Louisville", "KY", -85.76, 38.25], ["Pittsburgh", "PA", -80.0, 40.44],
  ["Indianapolis", "IN", -86.16, 39.77], ["Chicago", "IL", -87.63, 41.88], ["St. Louis", "MO", -90.2, 38.63], ["Memphis", "TN", -90.05, 35.15],
  ["Jackson", "MS", -90.18, 32.3], ["Dallas", "TX", -96.8, 32.78], ["Oklahoma City", "OK", -97.52, 35.47], ["Kansas City", "MO", -94.58, 39.1],
  ["Des Moines", "IA", -93.62, 41.59], ["Omaha", "NE", -95.93, 41.26], ["Denver", "CO", -104.99, 39.74], ["Albuquerque", "NM", -106.65, 35.08],
  ["Phoenix", "AZ", -112.07, 33.45], ["Salt Lake City", "UT", -111.89, 40.76], ["Billings", "MT", -108.5, 45.78], ["Boise", "ID", -116.2, 43.62],
].map(([name, state, lon, lat]) => ({ name, state, geo: [lon, lat] }));

export const isState = (code) => code in STATES || code in GATEWAYS;

const DAYS = 5;

// Stops from a city to a member's town: up to three hubs close to the straight line, spread over five days.
export function stopsTo(city, home) {
  const gateway = GATEWAYS[home.state];
  const end = gateway || { name: home.town, state: home.state, geo: STATES[home.state] };
  const [ax, ay] = project(city.geo), [bx, by] = project(end.geo);
  const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy) || 1;
  const along = HUBS
    .map((hub) => {
      const [x, y] = project(hub.geo);
      return { hub, t: ((x - ax) * dx + (y - ay) * dy) / length ** 2, off: Math.abs((x - ax) * dy - (y - ay) * dx) / length };
    })
    .filter(({ hub, t, off }) => t > 0.12 && t < 0.88 && off < length * 0.25 && hub.name !== end.name);

  const hubs = [];
  let from = 0;
  for (const want of [0.25, 0.5, 0.75]) {
    const best = along
      .filter((c) => c.t > from + 0.08)
      .map((c) => ({ ...c, cost: Math.abs(c.t - want) + c.off / length }))
      .sort((a, b) => a.cost - b.cost)[0];
    if (best && Math.abs(best.t - want) < 0.2) { hubs.push(best.hub); from = best.t; }
  }

  const stops = [
    { name: city.name, state: city.state, geo: city.geo, note: "Packed in the city" },
    ...hubs.map((h, i) => ({ ...h, note: i === 0 ? "Sorted at the regional hub" : "On the truck" })),
  ];
  if (gateway) stops.push({ name: gateway.name, state: gateway.state, geo: gateway.geo, note: "Loaded onto a plane" }, { name: home.town, state: home.state, geo: gateway.home, offMap: true, note: "Out for delivery" });
  else stops.push({ ...end, note: "Out for delivery" });
  if (stops.length > DAYS) stops.splice(2, stops.length - DAYS);
  return stops.map((s, i) => ({ ...s, day: 1 + Math.round((i * (DAYS - 1)) / (stops.length - 1)) }));
}
