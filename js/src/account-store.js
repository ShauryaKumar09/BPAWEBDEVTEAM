// The account behind sign-up and account.html. It lives in this browser's localStorage, with no server.
// Only what the account page shows is kept: name, plan, billing, town and state. Never the street or email.
//   { member: {name, plan, billing, town, state, firstBox} | null, gifts: [{to, plan, town, state, firstBox}], stamped, skipped, ratings }
// firstBox and skipped are months, like "2027-04"; skipped is "" when nothing is skipped.
const KEY = "marlowby-account";
const EMPTY = () => ({ member: null, gifts: [], stamped: false, skipped: "", ratings: {} });
let memory = EMPTY();

const parse = (text) => {
  const saved = JSON.parse(text || "{}");
  return { ...EMPTY(), ...saved };
};

export function loadAccount() {
  // Opened from disk, some browsers give every file its own storage, so sign-up also hands the account over in the link.
  if (location.protocol === "file:" && location.hash.startsWith("#account=")) {
    try { saveAccount(parse(decodeURIComponent(location.hash.slice(9)))); } catch (e) { /* unreadable link: ignore it */ }
    history.replaceState(null, "", location.pathname);
  }
  try { return parse(localStorage.getItem(KEY) || JSON.stringify(memory)); } catch (e) { return memory; }
}

export function saveAccount(account) {
  memory = account;
  try { localStorage.setItem(KEY, JSON.stringify(account)); } catch (e) { /* storage blocked: lasts for this page */ }
}

export const accountLink = (account) =>
  "account.html" + (location.protocol === "file:" ? `#account=${encodeURIComponent(JSON.stringify(account))}` : "");
