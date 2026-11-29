// Où ranger : casiers bois numérotés (1 à 21) ou zones (mur ardoise, colonne verre).
import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { op } from "@/lib/api";
import { flow } from "@/lib/flow";
import { fillMap } from "@/lib/cavehelp";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { Btn, Press, T, TopBar } from "@/components/ui";

type Sel = { rack: number; ligne: number; label: string };

export default function Ranger() {
  const ins = useSafeAreaInsets();
  const { cave, refreshCave } = useStore();
  const [sel, setSel] = useState<Sel | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const fill = useMemo(() => (cave ? fillMap(cave) : new Map<string, number>()), [cave]);
  const bois = cave?.racks.filter((r) => r.style === "bois") ?? [];
  const zones = cave?.racks.filter((r) => r.style !== "bois") ?? [];
  const nom = flow.wineId ? cave?.wines.find((w) => w.id === flow.wineId)?.domaine : flow.fiche?.domaine;

  const save = async () => {
    if (!sel) return;
    setBusy(true); setErr(null);
    try {
      const r = await op<{ id: number }>("addBottles", {
        wineId: flow.wineId, fiche: flow.wineId ? undefined : flow.fiche, photo: flow.photo, prixAchat: flow.prixAchat,
        places: [{ rack_id: sel.rack, ligne: sel.ligne, colonne: 1, quantite: flow.qty }],
      });
      haptic.success();
      await refreshCave();
      router.dismissAll();
      router.push(`/cave/${r.id}`);
    } catch (e) { haptic.error(); setErr(e instanceof Error ? e.message : "Erreur"); setBusy(false); }
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: ins.top }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <TopBar title="Où la ranger ?" right={<View style={{ height: 32, paddingHorizontal: 12, borderRadius: 16, backgroundColor: C.soft, justifyContent: "center", marginRight: 8 }}><T style={{ fontFamily: F.bold, fontSize: 13 }} numberOfLines={1}>{(nom ?? "").slice(0, 16)} · ×{flow.qty}</T></View>} />
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}><T s="sub" style={{ fontFamily: F.bold }}>Casiers bois</T><T s="small">nombre = bouteilles présentes</T></View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {bois.map((r) => (
            <View key={r.id} style={{ flex: 1, gap: 5, padding: 6, backgroundColor: "#E6CBA6", borderRadius: 12 }}>
              {r.cases.map((c, i) => {
                const on = sel?.rack === r.id && sel.ligne === i + 1;
                const n = fill.get(`${r.id}:${i + 1}`) ?? 0;
                return (
                  <Press key={i} haptics={false} label={`Casier ${c.n}`} onPress={() => { haptic.tick(); setSel({ rack: r.id, ligne: i + 1, label: `casier ${c.n}` }); }}
                    style={{ height: 44, borderRadius: 10, borderWidth: on ? 2 : 1, borderColor: on ? C.ink : "#E8D9C6", backgroundColor: on ? "#fff" : "#FBF5EC", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 9 }}>
                    <T style={{ fontFamily: F.bold, color: "#3B2A18" }}>{c.n}</T>
                    <T style={{ fontSize: 11.5, color: "#8A6A48" }}>{n}</T>
                  </Press>
                );
              })}
            </View>
          ))}
        </View>
        <T s="sub" style={{ fontFamily: F.bold }}>Zones</T>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {zones.map((r) => {
            const on = sel?.rack === r.id;
            const slate = r.style === "ardoise";
            return (
              <Press key={r.id} haptics={false} onPress={() => { haptic.tick(); setSel({ rack: r.id, ligne: 1, label: r.nom.toLowerCase() }); }}
                style={{ flex: 1, height: 58, borderRadius: 14, backgroundColor: slate ? "#43474B" : "#EEF0F1", borderWidth: on ? 3 : 1, borderColor: on ? (slate ? "#fff" : C.ink) : slate ? "#3B3F43" : "#D5D8DA", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14 }}>
                <T style={{ fontFamily: F.bold, color: slate ? "#fff" : "#2F3438" }}>{r.nom}</T>
                <T style={{ color: slate ? "rgba(255,255,255,0.8)" : "#5F6468", fontSize: 13 }}>{fill.get(`${r.id}:1`) ?? 0}</T>
              </Press>
            );
          })}
        </View>
      </ScrollView>
      <View style={{ padding: 16, paddingBottom: 16 + ins.bottom, gap: 8 }}>
        {err && <T style={{ color: C.danger, textAlign: "center" }}>{err}</T>}
        <Btn title={busy ? "…" : sel ? `Ranger dans ${sel.label}` : "Choisis un emplacement"} disabled={!sel || busy} onPress={() => void save()} />
      </View>
    </View>
  );
}
