/* Test automatici su orari di apertura e ricerca nel menu. */
import { describe, it, expect } from "vitest";
import { openingStatus } from "@/lib/restaurant";
import { matchesMenu } from "@/lib/menu-search";
import menu from "@/lib/menu-data.json";
describe("Orari del ristorante, Europe/Rome", () => {
  it("lunedì chiuso", () =>
    expect(openingStatus(new Date("2026-12-28T19:00:00Z")).open).toBe(false));
  it("martedì pranzo dalle 12 alle 14 locali", () => {
    expect(openingStatus(new Date("2026-12-29T11:00:00Z")).open).toBe(true);
    expect(openingStatus(new Date("2026-12-29T13:00:00Z")).open).toBe(false);
  });
  it("sera dalle 18:30 alle 23:30 locali", () => {
    expect(openingStatus(new Date("2026-12-29T17:29:00Z")).open).toBe(false);
    expect(openingStatus(new Date("2026-12-29T17:30:00Z")).open).toBe(true);
    expect(openingStatus(new Date("2026-12-29T22:30:00Z")).open).toBe(false);
  });
  it("weekend senza pranzo, prenotazione consigliata", () => {
    const s = openingStatus(new Date("2026-12-26T12:00:00Z"));
    expect(s.open).toBe(false);
    expect(s.recommended).toBe(true);
  });
  it("fascia delle 20 prenotazione consigliata", () =>
    expect(openingStatus(new Date("2026-12-29T19:15:00Z")).recommended).toBe(true));
  it("fuso estivo italiano", () =>
    expect(openingStatus(new Date("2026-07-07T10:00:00Z")).open).toBe(true));
  it("festività da confermare", () => {
    expect(openingStatus(new Date("2026-12-31T19:00:00Z")).holiday).toBe(true);
    expect(openingStatus(new Date("2027-01-01T12:00:00Z")).holiday).toBe(true);
  });
});
describe("Menu fornito", () => {
  it("ricerca per nome senza distinzione maiuscole", () =>
    expect(menu.filter((i) => matchesMenu(i, "  MARGHERITA  ")).map((i) => i.name)).toEqual([
      "Margherita",
    ]));
  it("ricerca ingredienti", () =>
    expect(menu.filter((i) => matchesMenu(i, "acciughe")).map((i) => i.name)).toContain(
      "Cantabrico",
    ));
  it("nessun risultato per ingrediente assente", () =>
    expect(menu.filter((i) => matchesMenu(i, "ananas"))).toHaveLength(0));
  it("prezzi del documento", () => {
    expect(menu.find((i) => i.name === "Margherita")?.price).toBe(6);
    expect(menu.find((i) => i.name === "Calidarium")?.price).toBe(9);
    expect(menu.find((i) => i.name === "Sorbetto al limone o caffè")?.price).toBe(3.5);
  });
});
