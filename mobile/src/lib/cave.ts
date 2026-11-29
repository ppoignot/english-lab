// Cave à vin : types partagés et calcul de l'état de garde.

export type Award = { nom: string; annee?: number | null; note?: string | null };
export type Accord = { plat: string; categorie?: string | null; pourquoi?: string | null; niveau?: "parfait" | "tres_bon" | "bon" | null };
export type Service = { temperature?: string | null; carafage?: string | null; verre?: string | null };
export type Source = { titre?: string | null; url: string };

export type CaveWine = {
  id: number; domaine: string; cuvee: string | null; millesime: number | null; couleur: string; type: string | null;
  pays: string | null; region: string | null; appellation: string | null; cepages: string | null; degre: string | null;
  format: string; prix: string | null; prix_source: string | null; prix_achat: string | null;
  recompenses: Award[]; description: string | null; degustation: string | null; accords: Accord[]; service: Service;
  boire_de: number | null; apogee_de: number | null; apogee_a: number | null; boire_a: number | null;
  sources: Source[]; notes: string | null; photo: string | null; recherche: string; recherche_at: string | null;
  quantite: number;
};

export type RackStyle = "bois" | "ardoise" | "verre";
/** Case d'un meuble en bois : numéro physique, capacité, hauteur relative, présentoir incliné. */
export type Case = { n: string; c: number; h?: number; p?: boolean };
export type Rack = { id: number; nom: string; style: RackStyle; capacite: number; numero_depart: number | null; lignes: number; colonnes: number; x: number; z: number; rotation: number; largeur: number; hauteur: number; profondeur: number; ordre: number; cases: Case[] };
export type StockRow = { id: number; wine_id: number; rack_id: number | null; ligne: number | null; colonne: number | null; quantite: number };

export const COULEURS = ["Rouge", "Blanc", "Rosé", "Champagne", "Effervescent", "Moelleux", "Liquoreux", "Vin jaune", "Fortifié"] as const;
export const COULEUR_HEX: Record<string, string> = {
  Rouge: "#7f1d1d", Blanc: "#d4b84a", "Rosé": "#e58fa3", Champagne: "#c9a74a", Effervescent: "#bfae6a",
  Moelleux: "#d98b2b", Liquoreux: "#b8641b", "Vin jaune": "#a16207", "Fortifié": "#5b1a1a",
};

export type Garde = "passe" | "declin" | "apogee" | "possible" | "jeune" | "inconnu";
export const GARDE: Record<Garde, { label: string; court: string; color: string; bg: string; rang: number }> = {
  declin: { label: "En déclin, à boire vite", court: "Déclin", color: "#b45309", bg: "#fff7ed", rang: 0 },
  passe: { label: "Probablement passé", court: "Passé", color: "#b91c1c", bg: "#fef2f2", rang: 1 },
  apogee: { label: "À son apogée", court: "Apogée", color: "#15803d", bg: "#ecfdf3", rang: 2 },
  possible: { label: "Peut se boire", court: "Possible", color: "#1d4ed8", bg: "#eff6ff", rang: 3 },
  jeune: { label: "Trop jeune", court: "Jeune", color: "#6d28d9", bg: "#f5f3ff", rang: 4 },
  inconnu: { label: "Fenêtre à définir", court: "?", color: "#6b6b6b", bg: "#f4f4f4", rang: 5 },
};

type Window = Pick<CaveWine, "boire_de" | "apogee_de" | "apogee_a" | "boire_a">;

export function garde(w: Window, year = new Date().getFullYear()): Garde {
  const { boire_de: d, apogee_de: pd, apogee_a: pa, boire_a: a } = w;
  if (!d && !a && !pd && !pa) return "inconnu";
  if (d && year < d) return "jeune";
  if (a && year > a) return "passe";
  if (pd && pa && year >= pd && year <= pa) return "apogee";
  if (pa && year > pa) return "declin";
  return "possible";
}

/** Libellé court d'une bouteille : « Domaine — Cuvée 2019 ». */
export const wineName = (w: Pick<CaveWine, "domaine" | "cuvee" | "millesime">) =>
  [w.domaine, w.cuvee].filter(Boolean).join(" — ") + (w.millesime ? ` ${w.millesime}` : "");

/** Libellé d'un emplacement : « Casier A · L3 C5 ». */
export function placeName(rack: Rack | undefined, ligne: number | null, _colonne?: number | null) {
  if (!rack) return "Sans emplacement";
  if (rack.style !== "bois") return rack.nom;
  const c = ligne ? rack.cases?.[ligne - 1] : null;
  if (!c) return rack.nom;
  return /^\d+$/.test(c.n) ? `Casier n°${c.n}` : c.n === "Présentoir" ? "Présentoir (bois droite)" : `Casier ${c.n}`;
}
