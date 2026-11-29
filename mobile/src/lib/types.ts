import type { CaveWine, Rack, StockRow } from "./cave";

export type Lecture = {
  domaine: string | null; cuvee: string | null; millesime: number | null; couleur: string | null; type: string | null;
  pays: string | null; region: string | null; appellation: string | null; cepages: string | null; format: string | null;
  degre: number | null; texte_lu: string; confiance: "haute" | "moyenne" | "basse"; match_id: number | null; remarque: string | null;
};
export type Achat = { id: number; wine_id: number | null; libelle: string; quantite: number; note: string | null; created_at: string; done_at: string | null };
export type Wine = CaveWine & { note_perso: number | null; commentaire: string | null };
export type CaveData = { wines: Wine[]; racks: Rack[]; stock: StockRow[]; achats: Achat[]; at: string };
export type Suggestion = { wine_id: number; score: number; pourquoi: string };
