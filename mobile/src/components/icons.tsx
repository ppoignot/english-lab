// Pictos de l'app : bibliothèque minimaliste (pleins, style retenu A) et icônes d'interface au trait.
import { SvgXml } from "react-native-svg";
import { View } from "react-native";

export const GLYPH: Record<string, string> = {
 "anglais": "<path fill=\"currentColor\" d=\"M4 3.5h10.5a3 3 0 0 1 3 3V12a3 3 0 0 1-3 3H9.2L5.5 18.2V15H4a3 3 0 0 1-3-3V6.5a3 3 0 0 1 3-3z\"></path><path fill=\"currentColor\" opacity=\".55\" d=\"M19.4 7.6A3 3 0 0 1 23 10.5v4.7a3 3 0 0 1-3 3h-.6v2.9l-3.4-2.9h-3.4a3 3 0 0 1-2.5-1.4h5.4a4.5 4.5 0 0 0 4.5-4.5z\"></path>",
 "vins": "<path fill=\"currentColor\" d=\"M6.2 2h11.6l.7 5.6A6.6 6.6 0 0 1 13.4 14.6v4.4h3.1a1.5 1.5 0 0 1 0 3h-9a1.5 1.5 0 0 1 0-3h3.1v-4.4A6.6 6.6 0 0 1 5.5 7.6z\"></path>",
 "badminton": "<path fill=\"currentColor\" d=\"M5.8 2.5h3.4l1.3 11.6H8.2zM10.4 2.5h3.2l-.4 11.6h-2.4zM14.8 2.5h3.4l-2.4 11.6h-2.3z\"></path><rect fill=\"currentColor\" x=\"8\" y=\"14.4\" width=\"8\" height=\"1.8\" rx=\".9\"></rect><circle fill=\"currentColor\" cx=\"12\" cy=\"19.2\" r=\"3\"></circle>",
 "cuisine": "<path fill=\"currentColor\" d=\"M7 15.6v-3a4.1 4.1 0 0 1-.4-8.1A5.4 5.4 0 0 1 12 1.8a5.4 5.4 0 0 1 5.4 2.7 4.1 4.1 0 0 1-.4 8.1v3z\"></path><rect fill=\"currentColor\" x=\"7\" y=\"17.2\" width=\"10\" height=\"4.3\" rx=\"1.3\"></rect>",
 "maison": "<path fill=\"currentColor\" d=\"M12 2.2l9.8 8.2V20a1.6 1.6 0 0 1-1.6 1.6h-5V15H8.8v6.6h-5A1.6 1.6 0 0 1 2.2 20v-9.6z\"></path>",
 "projets": "<path fill=\"currentColor\" d=\"M12 1.8a7.2 7.2 0 0 0-4.2 13.1v1.8a1 1 0 0 0 1 1h6.4a1 1 0 0 0 1-1v-1.8A7.2 7.2 0 0 0 12 1.8z\"></path><rect fill=\"currentColor\" x=\"8.8\" y=\"19\" width=\"6.4\" height=\"2.8\" rx=\"1.4\"></rect>",
 "finances": "<path fill=\"currentColor\" d=\"M4.6 6.2L14.8 2.6a1.6 1.6 0 0 1 2.1 1.5v2.1z\"></path><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M2 9.2a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9.6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zM15 11.2a2.8 2.8 0 0 0 0 5.6h5v-5.6z\"></path><circle fill=\"currentColor\" cx=\"15.4\" cy=\"14\" r=\"1.2\"></circle>",
 "trading": "<rect fill=\"currentColor\" x=\"4.3\" y=\"6\" width=\"1.4\" height=\"14\" rx=\".7\"></rect><rect fill=\"currentColor\" x=\"2.6\" y=\"9\" width=\"4.8\" height=\"7.5\" rx=\"1.2\"></rect><rect fill=\"currentColor\" x=\"11.3\" y=\"2\" width=\"1.4\" height=\"14\" rx=\".7\"></rect><rect fill=\"currentColor\" x=\"9.6\" y=\"4.5\" width=\"4.8\" height=\"8.5\" rx=\"1.2\"></rect><rect fill=\"currentColor\" x=\"18.3\" y=\"8\" width=\"1.4\" height=\"14\" rx=\".7\"></rect><rect fill=\"currentColor\" x=\"16.6\" y=\"11\" width=\"4.8\" height=\"7.5\" rx=\"1.2\"></rect>",
 "scan": "<path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" d=\"M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16\"></path><rect fill=\"currentColor\" x=\"6.5\" y=\"10.6\" width=\"11\" height=\"2.8\" rx=\"1.4\"></rect>",
 "voiture": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M5 10.8l1.7-4.6A2.6 2.6 0 0 1 9.1 4.5h5.8a2.6 2.6 0 0 1 2.4 1.7l1.7 4.6a2.2 2.2 0 0 1 2 2.2v4.7a1 1 0 0 1-1 1h-.8v1.6a1.5 1.5 0 0 1-3 0v-1.6H7.8v1.6a1.5 1.5 0 0 1-3 0v-1.6H4a1 1 0 0 1-1-1V13a2.2 2.2 0 0 1 2-2.2zM7.4 10.8h9.2l-1.2-3.4a1 1 0 0 0-.9-.6H9.5a1 1 0 0 0-.9.6zM6.2 14.6a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0zM15 14.6a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0z\"></path>",
 "micro": "<rect fill=\"currentColor\" x=\"8\" y=\"1.8\" width=\"8\" height=\"12.4\" rx=\"4\"></rect><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" d=\"M4.8 11a7.2 7.2 0 0 0 14.4 0M12 18.4v3.1\"></path>",
 "achats": "<path fill=\"currentColor\" d=\"M6.4 6h15l-2 8.6a1.4 1.4 0 0 1-1.4 1.1H8.4z\"></path><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.5 3.2h2.8l2.9 13.2h10.3\"></path><circle fill=\"currentColor\" cx=\"9.3\" cy=\"20.2\" r=\"1.8\"></circle><circle fill=\"currentColor\" cx=\"17.3\" cy=\"20.2\" r=\"1.8\"></circle>",
 "temperature": "<path fill=\"currentColor\" d=\"M12 1.8a3 3 0 0 0-3 3v9a5 5 0 1 0 6 0v-9a3 3 0 0 0-3-3z\"></path>",
 "bouteilles": "<path fill=\"currentColor\" d=\"M7 1.8h3v3.4c0 1 .5 1.9 1.3 2.5A3.6 3.6 0 0 1 12.8 10.6V21a1.2 1.2 0 0 1-1.2 1.2H5.4A1.2 1.2 0 0 1 4.2 21V10.6a3.6 3.6 0 0 1 1.5-2.9c.8-.6 1.3-1.5 1.3-2.5z\"></path><path fill=\"currentColor\" opacity=\".55\" d=\"M15.5 1.8h2.6v3.4c0 1 .5 1.9 1.3 2.5a3.6 3.6 0 0 1 1.4 2.9V21a1.2 1.2 0 0 1-1.2 1.2h-5.4a2 2 0 0 0 .2-.9V10.6a5 5 0 0 0-.9-2.9 3.7 3.7 0 0 0 .9-2.5z\"></path>"
};
export const LINE: Record<string, string> = {
 "x": "<path d=\"M6 6l12 12M18 6L6 18\"></path>",
 "flash": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"></path>",
 "image": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"></rect><path d=\"M3 16l5-5 4 4 3-3 6 6\"></path>",
 "pen": "<path d=\"M4 20h4L19 9l-4-4L4 16z\"></path>",
 "check": "<path d=\"M5 12.5l4.2 4.2L19 7\"></path>",
 "minus": "<path d=\"M5 12h14\"></path>",
 "plus": "<path d=\"M12 5v14M5 12h14\"></path>",
 "in": "<path d=\"M12 4v11M7 10l5 5 5-5\"></path><path d=\"M5 20h14\"></path>",
 "out": "<path d=\"M12 20V9M7 14l5-5 5 5\"></path><path d=\"M5 4h14\"></path>",
 "thermo": "<path d=\"M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z\"></path>",
 "carafe": "<path d=\"M9 3h6M10 3v5L5.5 16a4 4 0 0 0 3.5 5.5h6a4 4 0 0 0 3.5-5.5L14 8V3\"></path>",
 "hourglass": "<path d=\"M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9\"></path>",
 "euro": "<path d=\"M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9\"></path>",
 "cart": "<circle cx=\"9\" cy=\"20\" r=\"1.4\"></circle><circle cx=\"17\" cy=\"20\" r=\"1.4\"></circle><path d=\"M3 4h2l2.5 11h10.5l2-8H6.5\"></path>",
 "cartplus": "<circle cx=\"9\" cy=\"20\" r=\"1.4\"></circle><circle cx=\"17\" cy=\"20\" r=\"1.4\"></circle><path d=\"M3 4h2l2.5 11h10.5l2-8H6.5\"></path><path d=\"M13 7v5M10.5 9.5h5\"></path>",
 "chev": "<path d=\"M9 6l6 6-6 6\"></path>",
 "sparkle": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"></path>",
 "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18\"></path>",
 "mic": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"></rect><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"></path>",
 "play": "<path d=\"M7 4l13 8-13 8z\"></path>",
 "pause": "<path d=\"M8 5v14M16 5v14\"></path>",
 "skip": "<path d=\"M5 5l10 7-10 7zM19 5v14\"></path>",
 "vib": "<rect x=\"8\" y=\"4\" width=\"8\" height=\"16\" rx=\"2\"></rect><path d=\"M4 8v8M20 8v8M2 10v4M22 10v4\"></path>",
 "camera": "<path d=\"M4 8h3l2-3h6l2 3h3v11H4z\"></path><circle cx=\"12\" cy=\"13\" r=\"3.5\"></circle>",
 "star": "<path d=\"M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z\"></path>",
 "note": "<path d=\"M5 4h10l4 4v12H5z\"></path><path d=\"M9 12h6M9 16h4\"></path>",
 "speaker": "<path d=\"M4 9v6h4l5 4V5L8 9H4z\"></path><path d=\"M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11\"></path>",
 "steer": "<circle cx=\"12\" cy=\"12\" r=\"9\"></circle><circle cx=\"12\" cy=\"12\" r=\"2.5\"></circle><path d=\"M3.5 10.5h6M14.5 10.5h6M12 14.5V21\"></path>",
 "back": "<path d=\"M15 5l-7 7 7 7\"></path>",
 "home": "<path d=\"M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"></path>",
 "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"></rect><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"></rect><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"></rect><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"></rect>",
 "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M20 20l-4-4\"></path>",
 "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"></circle><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"></path>",
 "trash": "<path d=\"M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3\"></path>"
};

/** Picto plein d'un espace ou d'une action, dans sa bulle de couleur (picto blanc). */
export function Picto({ name, bg = "#111111", fg = "#FFFFFF", size = 48, radius }: { name: string; bg?: string; fg?: string; size?: number; radius?: number }) {
  const g = GLYPH[name] ?? GLYPH.projets;
  return (
    <View style={{ width: size, height: size, borderRadius: radius ?? Math.round(size * 0.29), backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
      <SvgXml xml={`<svg viewBox="0 0 24 24">${g}</svg>`} width={size / 2} height={size / 2} color={fg} />
    </View>
  );
}

/** Icône d'interface au trait. */
export function Icon({ name, size = 22, color = "#111111", stroke = 2 }: { name: string; size?: number; color?: string; stroke?: number }) {
  const p = LINE[name] ?? "";
  return <SvgXml xml={`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`} width={size} height={size} color={color} />;
}

/** Glyphe plein seul (sans bulle). */
export function Glyph({ name, size = 24, color = "#111111" }: { name: string; size?: number; color?: string }) {
  return <SvgXml xml={`<svg viewBox="0 0 24 24">${GLYPH[name] ?? ""}</svg>`} width={size} height={size} color={color} />;
}
