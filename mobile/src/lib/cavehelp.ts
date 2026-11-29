import { garde, GARDE, placeName, wineName, type Garde } from "./cave";
import type { CaveData, Wine } from "./types";

export { GARDE, wineName };
export const gardeOf = (w: Wine): Garde => garde(w);

/** Vins en cave triés par urgence (déclin d'abord, puis apogée…). */
export function prioritaires(cave: CaveData) {
  return cave.wines.filter((w) => w.quantite > 0).sort((a, b) => GARDE[gardeOf(a)].rang - GARDE[gardeOf(b)].rang || (a.boire_a ?? 9999) - (b.boire_a ?? 9999));
}

export function placesOf(cave: CaveData, wineId: number) {
  return cave.stock.filter((s) => s.wine_id === wineId && s.quantite > 0).map((s) => ({
    ...s, label: placeName(cave.racks.find((r) => r.id === s.rack_id), s.ligne, s.colonne),
  }));
}

export const firstPlace = (cave: CaveData, wineId: number) => placesOf(cave, wineId)[0]?.label ?? null;

export const totalBottles = (cave: CaveData) => cave.wines.reduce((n, w) => n + (w.quantite || 0), 0);

/** Bouteilles présentes par emplacement (clé « rack:ligne »). */
export function fillMap(cave: CaveData) {
  const m = new Map<string, number>();
  for (const s of cave.stock) { const k = `${s.rack_id}:${cave.racks.find((r) => r.id === s.rack_id)?.style === "bois" ? s.ligne : 1}`; m.set(k, (m.get(k) ?? 0) + s.quantite); }
  return m;
}
