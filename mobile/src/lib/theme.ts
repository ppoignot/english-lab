// Jetons visuels de l'app (sobres, inspirés de Mobbin : noir, blanc, gris chauds, pilules).
export const C = {
  bg: "#F6F5F2", card: "#FFFFFF", ink: "#111111", sub: "#5F5F5A", mute: "#8A8A84", line: "#ECEBE6", soft: "#F0EFEB",
  wine: "#8B1E3F", ok: "#15803D", okBg: "#E6F6EC", warn: "#B45309", warnBg: "#FFF7ED", danger: "#B91C1C",
};
export const R = { card: 20, pill: 999, tile: 14 };
export const F = { regular: "Inter_400Regular", medium: "Inter_500Medium", semi: "Inter_600SemiBold", bold: "Inter_700Bold", black: "Inter_800ExtraBold" };

export type SpaceKey = "anglais" | "vins" | "badminton" | "cuisine" | "maison" | "projets" | "finances" | "trading";
export type Space = { key: SpaceKey; name: string; color: string; group: "LIFE" | "HOME" | "FINANCES" | "PROJETS"; ready: boolean };
export const SPACES: Space[] = [
  { key: "anglais", name: "Anglais", color: "#7A3DB8", group: "LIFE", ready: false },
  { key: "vins", name: "Vins", color: "#8B1E3F", group: "LIFE", ready: true },
  { key: "badminton", name: "Badminton", color: "#1B5A40", group: "LIFE", ready: false },
  { key: "cuisine", name: "Cuisine", color: "#C2571B", group: "LIFE", ready: false },
  { key: "maison", name: "Maison", color: "#5E6A71", group: "HOME", ready: false },
  { key: "finances", name: "Finances", color: "#0E7C66", group: "FINANCES", ready: false },
  { key: "trading", name: "Trading", color: "#2B4FD8", group: "FINANCES", ready: false },
  { key: "projets", name: "Projets", color: "#111111", group: "PROJETS", ready: false },
];
export const PALETTE = ["#7A3DB8", "#8B1E3F", "#C2571B", "#D9971C", "#1B5A40", "#0E7C66", "#2B4FD8", "#0EA5E9", "#DB2777", "#5E6A71", "#111111", "#65A30D"];
