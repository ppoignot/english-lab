// Cave : à boire en priorité, tous les vins, recherche.
import { useMemo, useState } from "react";
import { RefreshControl, ScrollView, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { firstPlace, prioritaires, totalBottles, gardeOf } from "@/lib/cavehelp";
import { Card, Press, Seg, T, TopBar } from "@/components/ui";
import { Icon, Picto } from "@/components/icons";
import WineRow from "@/components/WineRow";

export default function Cave() {
  const { cave, refreshCave, spaces } = useStore();
  const ins = useSafeAreaInsets();
  const [tab, setTab] = useState<"boire" | "tous">("boire");
  const [q, setQ] = useState("");
  const [pull, setPull] = useState(false);
  const color = spaces.find((s) => s.key === "vins")?.color ?? C.wine;

  const list = useMemo(() => {
    if (!cave) return [];
    const base = tab === "boire" ? prioritaires(cave) : cave.wines.filter((w) => w.quantite > 0);
    const s = q.trim().toLowerCase();
    return s ? base.filter((w) => [w.domaine, w.cuvee, w.appellation, w.region, w.millesime].join(" ").toLowerCase().includes(s)) : base;
  }, [cave, tab, q]);
  const urgent = cave ? prioritaires(cave).filter((w) => ["declin", "passe"].includes(gardeOf(w))).length : 0;
  const achats = cave?.achats.filter((a) => !a.done_at).length ?? 0;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: ins.top }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 40 + ins.bottom }} keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={pull} onRefresh={async () => { setPull(true); await refreshCave(); setPull(false); }} />}>
        <TopBar title="Ma cave" />
        <Press onPress={() => router.push("/cave/scan")} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 18, borderRadius: 22, backgroundColor: color }}>
          <Picto name="scan" bg="rgba(255,255,255,0.16)" size={52} />
          <View style={{ gap: 2 }}><T style={{ color: "#fff", fontFamily: F.bold, fontSize: 19 }}>Scanner une étiquette</T><T style={{ color: "rgba(255,255,255,0.85)", fontSize: 13 }}>Ajouter ou retirer une bouteille</T></View>
        </Press>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {[{ n: cave ? totalBottles(cave) : "–", l: "bouteilles", to: null }, { n: achats, l: "à racheter", to: "/cave/achats" }, { n: urgent, l: "à boire vite", to: null, warn: urgent > 0 }].map((k) => (
            <Press key={k.l} onPress={() => k.to && router.push(k.to as never)} style={{ flex: 1, backgroundColor: k.warn ? C.warnBg : "#fff", borderRadius: 16, padding: 10, alignItems: "center" }}>
              <T style={{ fontFamily: F.black, fontSize: 20, color: k.warn ? C.warn : C.ink }}>{String(k.n)}</T>
              <T s="small" style={{ color: k.warn ? C.warn : C.sub }}>{k.l}</T>
            </Press>
          ))}
        </View>
        <Press onPress={() => router.push("/cave/accord")} style={{}}>
          <Card style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12 }}>
            <Picto name="cuisine" bg={color} size={40} />
            <View style={{ flex: 1 }}><T s="b">Quel vin avec mon plat ?</T><T s="sub">Claude cherche dans ta cave</T></View>
            <Icon name="chev" color={C.mute} size={18} />
          </Card>
        </Press>
        <Seg value={tab} onChange={setTab} options={[{ v: "boire", label: "À boire" }, { v: "tous", label: "Tous les vins" }]} />
        <View style={{ height: 46, borderRadius: 23, backgroundColor: "#ECEBE7", flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16 }}>
          <Icon name="search" size={18} color="#6B6B66" />
          <TextInput value={q} onChangeText={setQ} placeholder="Rechercher un vin" style={{ flex: 1, fontSize: 15, fontFamily: F.regular }} />
        </View>
        {!cave ? <T s="sub">Chargement…</T>
          : list.length === 0 ? <Card style={{ alignItems: "center", gap: 8, paddingVertical: 24 }}><T s="b">{q ? "Aucun vin trouvé" : "Ta cave est vide"}</T><T s="sub">Scanne une bouteille pour commencer.</T></Card>
          : list.map((w) => <WineRow key={w.id} w={w} place={firstPlace(cave, w.id)} />)}
        <Press onPress={() => router.push("/cave/manuel")} style={{ alignSelf: "center", padding: 8 }}><T s="sub" style={{ textDecorationLine: "underline" }}>Ajouter un vin à la main</T></Press>
      </ScrollView>
    </View>
  );
}
