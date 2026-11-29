import { View } from "react-native";
import { router } from "expo-router";
import { COULEUR_HEX } from "@/lib/cave";
import { GARDE, gardeOf, wineName } from "@/lib/cavehelp";
import type { Wine } from "@/lib/types";
import { F } from "@/lib/theme";
import { Chip, Press, T } from "./ui";

export default function WineRow({ w, place }: { w: Wine; place?: string | null }) {
  const g = GARDE[gardeOf(w)];
  return (
    <Press onPress={() => router.push(`/cave/${w.id}`)} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 10, borderRadius: 16, backgroundColor: "#fff" }}>
      <View style={{ width: 40, height: 54, borderRadius: 10, backgroundColor: COULEUR_HEX[w.couleur] ?? "#5b1a1a", alignItems: "center", justifyContent: "center" }}>
        <View style={{ width: 16, height: 32, borderRadius: 7, backgroundColor: "rgba(255,255,255,0.22)" }} />
      </View>
      <View style={{ flex: 1, gap: 3 }}>
        <T s="b" numberOfLines={1}>{w.domaine}</T>
        <T s="sub" numberOfLines={1}>{wineName({ domaine: "", cuvee: w.cuvee, millesime: w.millesime }).replace(/^ — /, "") || w.appellation || w.couleur}</T>
        <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}>
          <Chip label={g.court} color={g.color} bg={g.bg} />
          {place ? <T s="small">{place}</T> : null}
        </View>
      </View>
      <T style={{ fontFamily: F.black, fontSize: 20, width: 34, textAlign: "center" }}>{w.quantite}</T>
    </Press>
  );
}
