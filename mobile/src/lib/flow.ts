// Parcours en cours (scan → ajouter/retirer → emplacement), partagé entre écrans.
import type { Lecture } from "./types";

export type Fiche = { domaine: string; cuvee?: string | null; millesime?: number | null; couleur?: string | null; appellation?: string | null; region?: string | null; format?: string | null; type?: string | null; pays?: string | null; cepages?: string | null; degre?: number | null };
export const flow: { photo: string | null; lecture: Lecture | null; wineId: number | null; fiche: Fiche | null; qty: number; prixAchat: number | null } =
  { photo: null, lecture: null, wineId: null, fiche: null, qty: 1, prixAchat: null };

export function resetFlow() { Object.assign(flow, { photo: null, lecture: null, wineId: null, fiche: null, qty: 1, prixAchat: null }); }

export function ficheFromLecture(l: Lecture): Fiche {
  return { domaine: l.domaine ?? "", cuvee: l.cuvee, millesime: l.millesime, couleur: l.couleur, appellation: l.appellation, region: l.region, format: l.format, type: l.type, pays: l.pays, cepages: l.cepages, degre: l.degre };
}
