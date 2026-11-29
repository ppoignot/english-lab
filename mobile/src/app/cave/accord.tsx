// Quel vin avec mon plat ? Recherche en direct par Claude dans la cave.
import { useState } from "react";
import { ActivityIndicator, TextInput, View } from "react-native";
import { router } from "expo-router";
import { op } from "@/lib/api";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { firstPlace, GARDE, gardeOf } from "@/lib/cavehelp";
import type { Suggestion } from "@/lib/types";
import { Btn, Card, Chip, Press, Screen, T, TopBar } from "@/components/ui";
import { Icon } from "@/components/icons";

const IDEES = ["Poulet rôti", "Côte de bœuf", "Sushis", "Raclette", "Plateau de fromages", "Saumon grillé"];

export default function Accord() {
  const { cave } = useStore();
  const [plat, setPlat] = useState("");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ intro: string; choix: Suggestion[] } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const go = async (p = plat) => {
    if (!p.trim()) return;
    setPlat(p); setBusy(true); setErr(null); setRes(null);
    try { setRes(await op<{ intro: string; choix: Suggestion[] }>("suggest", p)); haptic.success(); }
    catch (e) { haptic.error(); setErr(e instanceof Error ? e.message : "Erreur"); }
    setBusy(false);
  };

  return (
    <Screen>
      <TopBar title="Quel vin avec mon plat ?" />
      <View style={{ height: 56, borderRadius: 18, backgroundColor: "#fff", borderWidth: 2, borderColor: C.ink, flexDirection: "row", alignItems: "center", paddingLeft: 16, paddingRight: 6 }}>
        <TextInput value={plat} onChangeText={setPlat} onSubmitEditing={() => void go()} returnKeyType="search" placeholder="Ton plat, ex. épaule d'agneau" style={{ flex: 1, fontSize: 16, fontFamily: F.regular }} />
        <Press onPress={() => void go()} disabled={busy} style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: C.ink, alignItems: "center", justifyContent: "center" }}><Icon name="search" color="#fff" size={20} /></Press>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {IDEES.map((i) => <Press key={i} onPress={() => void go(i)} style={{ height: 36, paddingHorizontal: 13, borderRadius: 18, backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E1DC", justifyContent: "center" }}><T style={{ fontSize: 13.5 }}>{i}</T></Press>)}
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}><Icon name="globe" size={14} color={C.sub} /><T s="small" style={{ color: C.sub }}>Claude · recherche en direct dans ta cave</T></View>
      {busy && <View style={{ padding: 30, alignItems: "center", gap: 10 }}><ActivityIndicator color={C.wine} /><T s="sub">Claude réfléchit à l'accord…</T></View>}
      {err && <T style={{ color: C.danger }}>{err}</T>}
      {res && <T s="sub" style={{ color: "#3F3F3B" }}>{res.intro}</T>}
      {res?.choix.map((c, i) => {
        const w = cave?.wines.find((x) => x.id === c.wine_id);
        if (!w || !cave) return null;
        const g = GARDE[gardeOf(w)];
        return (
          <Press key={c.wine_id} onPress={() => router.push(`/cave/${w.id}`)} style={{}}>
            <Card style={{ flexDirection: "row", gap: 12 }}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.wine, alignItems: "center", justifyContent: "center" }}><T style={{ color: "#fff", fontFamily: F.black }}>{i + 1}</T></View>
              <View style={{ flex: 1, gap: 4 }}>
                <T s="b">{w.domaine}</T>
                <T s="sub">{[w.cuvee, w.millesime].filter(Boolean).join(" ")}</T>
                <T s="sub" style={{ color: "#3F3F3B" }}>{c.pourquoi}</T>
                <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}><T s="small">{firstPlace(cave, w.id)}</T><Chip label={g.court} color={g.color} bg={g.bg} /></View>
              </View>
            </Card>
          </Press>
        );
      })}
      {res && res.choix.length === 0 && <Card><T s="sub">Rien d'idéal dans ta cave pour ce plat.</T></Card>}
      {!res && !busy && cave && cave.wines.length === 0 && <Btn title="Ajouter des bouteilles d'abord" kind="light" onPress={() => router.push("/cave/scan")} />}
    </Screen>
  );
}
