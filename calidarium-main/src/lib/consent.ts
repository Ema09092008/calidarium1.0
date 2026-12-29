/* Ricorda per circa 6 mesi il consenso alla mappa, nel browser del visitatore. */
const KEY = "calidarium-mappa";
const DURATA = 1000 * 60 * 60 * 24 * 182; // circa 6 mesi
// Il consenso è presente e non scaduto?
export function hasMapConsent() {
  try {
    return Date.now() - Number(localStorage.getItem(KEY)) < DURATA;
  } catch {
    return false;
  }
}
// Salva (true) o revoca (false) il consenso.
export function setMapConsent(ok: boolean) {
  try {
    if (ok) localStorage.setItem(KEY, String(Date.now()));
    else localStorage.removeItem(KEY);
  } catch {
    /* memoria non disponibile */
  }
}
