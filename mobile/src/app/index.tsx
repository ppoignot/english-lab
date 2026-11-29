// Accueil.
import { View } from "react-native";
import { router } from "expo-router";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { GARDE, gardeOf, prioritaires, totalBottles, wineName } from "@/lib/cavehelp";
import { Card, Press, Screen, T } from "@/components/ui";
import { Icon, Picto } from "@/components/icons";
import BottomNav from "@/components/BottomNav";

const today = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });

export default function Home() {
  const { cave, spaces, live, caveError } = useStore();
  const col = (k: string) => spaces.find((s) => s.key === k)?.color ?? C.ink;
  const urgent = cave ? prioritaires(cave).filter((w) => ["declin", "passe"].includes(gardeOf(w))) : [];
  const d = today.format(new Date());

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Screen>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
          <View style={{ gap: 2 }}>
            <T s="sub" style={{ textTransform: "capitalize" }}>{d}</T>
            <T s="h1">Bonjour Pierre-Olivier</T>
          </View>
          <Press label="Réglages" onPress={() => router.push("/reglages")} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: C.ink, alignItems: "center", justifyContent: "center" }}>
            <T style={{ color: "#fff", fontFamily: F.bold, fontSize: 14 }}>PO</T>
          </Press>
        </View>
        {caveError && <T s="small" style={{ color: C.warn }}>Hors ligne · {caveError}</T>}

        <Press onPress={() => router.push("/cave")} style={{}}>
          <Card style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <Picto name="vins" bg={col("vins")} size={48} />
            <View style={{ flex: 1, gap: 2 }}>
              <T s="b">Cave</T>
              <T s="sub">{cave ? `${totalBottles(cave)} bouteilles · ${urgent.length ? `${urgent.length} à boire vite` : "rien d'urgent"}` : "Chargement…"}</T>
            </View>
            <Icon name="chev" color={C.mute} size={18} />
          </Card>
        </Press>

        <View style={{ flexDirection: "row", gap: 12 }}>
          <Press onPress={() => router.push("/cave/scan")} style={{ flex: 1 }}>
            <Card style={{ gap: 10, minHeight: 112 }}>
              <Picto name="scan" bg={col("vins")} size={40} />
              <T s="b">Scanner</T>
            </Card>
          </Press>
          <Press onPress={() => router.push("/cave/accord")} style={{ flex: 1 }}>
            <Card style={{ gap: 10, minHeight: 112 }}>
              <Picto name="cuisine" bg={col("cuisine")} size={40} />
              <T s="b">Quel vin ce soir ?</T>
            </Card>
          </Press>
        </View>

        {urgent.length > 0 && (
          <Card style={{ paddingVertical: 4 }}>
            <T s="b" style={{ paddingVertical: 10 }}>À boire en priorité</T>
            {urgent.slice(0, 4).map((w) => (
              <Press key={w.id} onPress={() => router.push(`/cave/${w.id}`)} style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F0EFEB" }}>
                <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: GARDE[gardeOf(w)].color }} />
                <T style={{ flex: 1 }} numberOfLines={1}>{wineName(w)}</T>
                <T s="small">{GARDE[gardeOf(w)].court}</T>
              </Press>
            ))}
          </Card>
        )}
        <T s="small" style={{ textAlign: "center", marginTop: 6 }}>{live ? "● Synchronisé en temps réel" : "Connexion…"}</T>
      </Screen>
      <BottomNav active="home" />
    </View>
  );
}
