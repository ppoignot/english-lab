// Résultat du scan : un seul geste (Ajouter / Retirer), le nombre, une seule validation.
import { useMemo, useState } from "react";
import { View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { authHeaders, mediaUrl, op } from "@/lib/api";
import { flow } from "@/lib/flow";
import { placesOf } from "@/lib/cavehelp";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { Btn, Press, Seg, Stepper, T } from "@/components/ui";
import { Icon } from "@/components/icons";

export default function Resultat() {
  const ins = useSafeAreaInsets();
  const { cave, refreshCave } = useStore();
  const wine = flow.wineId ? cave?.wines.find((w) => w.id === flow.wineId) : undefined;
  const places = useMemo(() => (cave && wine ? placesOf(cave, wine.id) : []), [cave, wine]);
  const enCave = wine?.quantite ?? 0;
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<"in" | "out">(params.mode === "out" ? "out" : "in");
  const [qty, setQty] = useState(1);
  const [from, setFrom] = useState<number | null>(places[0]?.id ?? null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const f = flow.fiche;
  const titre = wine ? wine.domaine : f?.domaine || "Vin";
  const sous = wine ? [wine.cuvee, wine.millesime].filter(Boolean).join(" ") : [f?.cuvee, f?.millesime].filter(Boolean).join(" ");

  const retirer = async () => {
    if (!wine) return;
    setBusy(true); setErr(null);
    try { await op("takeBottles", { wineId: wine.id, stockId: from, quantite: qty }); haptic.success(); await refreshCave(); router.replace(`/cave/${wine.id}`); }
    catch (e) { haptic.error(); setErr(e instanceof Error ? e.message : "Erreur"); setBusy(false); }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ height: 280, backgroundColor: "#1a1410" }}>
        {flow.photo && <Image source={{ uri: mediaUrl(flow.photo), headers: authHeaders() }} style={{ flex: 1 }} contentFit="cover" />}
        <Press label="Fermer" onPress={() => router.back()} style={{ position: "absolute", left: 12, top: ins.top + 8, width: 44, height: 44, borderRadius: 22, backgroundColor: "rgba(0,0,0,0.35)", alignItems: "center", justifyContent: "center" }}><Icon name="x" color="#fff" size={20} stroke={2.2} /></Press>
        <View style={{ position: "absolute", right: 12, top: ins.top + 14, flexDirection: "row", alignItems: "center", gap: 6, height: 32, paddingHorizontal: 12, borderRadius: 16, backgroundColor: "#4ADE80" }}>
          <Icon name="check" color="#0B3B1C" size={16} stroke={3} /><T style={{ color: "#0B3B1C", fontFamily: F.black, fontSize: 13 }}>{flow.lecture ? (wine ? "Déjà en cave" : "Reconnu") : "Ma cave"}</T>
        </View>
      </View>
      <View style={{ flex: 1, marginTop: -24, backgroundColor: "#fff", borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 20, paddingBottom: 20 + ins.bottom, gap: 18 }}>
        <View style={{ gap: 4 }}>
          <T style={{ fontFamily: F.bold, fontSize: 12.5, color: C.wine, textTransform: "uppercase", letterSpacing: 0.6 }}>{titre}</T>
          <View style={{ flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
            <T style={{ fontFamily: F.black, fontSize: 23, flex: 1 }} numberOfLines={2}>{sous || f?.appellation || "Sans cuvée"}</T>
            {wine && <Press onPress={() => router.push(`/cave/${wine.id}`)} style={{ padding: 4 }}><T s="sub" style={{ fontFamily: F.semi }}>Fiche</T></Press>}
          </View>
          <T s="sub">{[f?.appellation, f?.couleur, f?.format].filter(Boolean).join(" · ")} · <T s="sub" style={{ fontFamily: F.bold, color: C.ink }}>{enCave} en cave</T></T>
        </View>
        <Seg value={mode} onChange={(m) => { setMode(m); setQty(1); }} options={[
          { v: "in", label: "Ajouter", icon: (on) => <Icon name="in" size={18} color={on ? C.ok : C.mute} /> },
          { v: "out", label: "Retirer", icon: (on) => <Icon name="out" size={18} color={on ? C.warn : C.mute} /> },
        ]} />
        {mode === "out" && (enCave === 0
          ? <T s="sub">Ce vin n'est pas dans ta cave.</T>
          : places.length > 1 && <View style={{ gap: 8 }}>
              <T s="sub" style={{ fontFamily: F.bold }}>Je la prends dans…</T>
              {places.map((p) => (
                <Press key={p.id} haptics={false} onPress={() => { haptic.tick(); setFrom(p.id); }} style={{ height: 52, borderRadius: 16, borderWidth: from === p.id ? 2 : 1, borderColor: from === p.id ? C.ink : "#E2E1DC", flexDirection: "row", alignItems: "center", paddingHorizontal: 14, gap: 12 }}>
                  <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: from === p.id ? C.ink : "#C9C8C2", alignItems: "center", justifyContent: "center" }}>{from === p.id && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: C.ink }} />}</View>
                  <T s="b" style={{ flex: 1 }}>{p.label}</T><T s="sub">{p.quantite}</T>
                </Press>
              ))}
            </View>)}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <T s="b" style={{ fontSize: 16 }}>Bouteilles</T>
          <Stepper value={qty} onChange={setQty} max={mode === "out" ? Math.max(1, places.find((p) => p.id === from)?.quantite ?? enCave) : 99} />
        </View>
        <View style={{ marginTop: "auto", gap: 8 }}>
          {err && <T style={{ color: C.danger, textAlign: "center" }}>{err}</T>}
          {mode === "in"
            ? <Btn title="Choisir l'emplacement" icon={<Icon name="chev" color="#fff" size={18} stroke={2.4} />} onPress={() => { flow.qty = qty; router.push("/cave/ranger"); }} />
            : <Btn title={busy ? "…" : `Retirer ${qty} bouteille${qty > 1 ? "s" : ""}`} disabled={busy || enCave === 0} onPress={() => void retirer()} />}
          <Press onPress={() => router.replace("/cave/manuel")} style={{ alignSelf: "center", padding: 6 }}><T s="sub" style={{ fontFamily: F.semi }}>Ce n'est pas ce vin ? Corriger</T></Press>
        </View>
      </View>
    </View>
  );
}
