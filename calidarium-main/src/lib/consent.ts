const KEY = 'calidarium-mappa';
const DURATA = 1000 * 60 * 60 * 24 * 182; // circa 6 mesi
export function hasMapConsent() {
  try { return Date.now() - Number(localStorage.getItem(KEY)) < DURATA; } catch { return false; }
}
export function setMapConsent(ok: boolean) {
  try { if (ok) localStorage.setItem(KEY, String(Date.now())); else localStorage.removeItem(KEY); } catch { /* memoria non disponibile */ }
}
