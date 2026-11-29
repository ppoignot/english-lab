// Fiche vin : bulles de service, fenêtre de garde, ma note, mon commentaire, liste d'achats, accords.
import { useEffect, useState } from "react";
import { ScrollView, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { authHeaders, mediaUrl, op } from "@/lib/api";
import { COULEUR_HEX } from "@/lib/cave";
import { GARDE, gardeOf, placesOf } from "@/lib/cavehelp";
import { flow, resetFlow } from "@/lib/flow";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { Card, Chip, Press, T } from "@/components/ui";
import { Glyph, Icon } from "@/components/icons";

function Bubble({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 4, alignItems: "center", gap: 5 }}>
      <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}><Glyph name={icon} size={17} color={C.wine} /></View>
      <T style={{ fontFamily: F.bold, fontSize: 13.5 }} numberOfLines={1}>{value}</T>
      <T s="small" style={{ fontSize: 11 }}>{label}</T>
    </View>
  );
}

function Frise({ w }: { w: { boire_de: number | null; apogee_de: number | null; apogee_a: number | null; boire_a: number | null } }) {
  const y = new Date().getFullYear();
  const a = w.boire_de ?? w.apogee_de, b = w.boire_a ?? w.apogee_a;
  if (!a || !b || b <= a) return null;
  const lo = a - 2, hi = b + 2, pct = (v: number) => `${((v - lo) / (hi - lo)) * 100}%` as const;
  return (
    <View style={{ gap: 6 }}>
      <View style={{ height: 10, borderRadius: 5, backgroundColor: "#E3E8F7", overflow: "hidden" }}>
        <View style={{ position: "absolute", left: pct(a), right: `${100 - ((b - lo) / (hi - lo)) * 100}%`, top: 0, bottom: 0, backgroundColor: "#CDE6D6" }} />
        {w.apogee_de && w.apogee_a && <View style={{ position: "absolute", left: pct(w.apogee_de), right: `${100 - ((w.apogee_a - lo) / (hi - lo)) * 100}%`, top: 0, bottom: 0, backgroundColor: "#7CC49A" }} />}
      </View>
      <View style={{ position: "absolute", left: pct(Math.min(hi, Math.max(lo, y))), top: -4, marginLeft: -9, width: 18, height: 18, borderRadius: 9, backgroundColor: C.ink, borderWidth: 3, borderColor: "#fff" }} />
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}><T s="small">{a}</T><T s="small" style={{ fontFamily: F.bold, color: C.ink }}>{y}</T><T s="small">{b}</T></View>
    </View>
  );
}

export default function FicheVin() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ins = useSafeAreaInsets();
  const { cave, refreshCave } = useStore();
  const w = cave?.wines.find((x) => x.id === Number(id));
  const [note, setNote] = useState<number | null>(w?.note_perso ?? null);
  const [com, setCom] = useState(w?.commentaire ?? "");
  useEffect(() => { setNote(w?.note_perso ?? null); setCom(w?.commentaire ?? ""); }, [w?.note_perso, w?.commentaire]);
  if (!cave || !w) return <View style={{ flex: 1, paddingTop: ins.top + 40, alignItems: "center" }}><T s="sub">Chargement…</T></View>;

  const g = GARDE[gardeOf(w)];
  const places = placesOf(cave, w.id);
  const achat = cave.achats.find((a) => a.wine_id === w.id && !a.done_at);
  const prix = w.prix ? `≈ ${Math.round(Number(w.prix))} €` : "–";
  const temp = w.service?.temperature?.replace(/\s*°\s*C?/g, " °C") ?? "–";

  const saveNote = async (n: number) => { haptic.tick(); const v = n === note ? null : n; setNote(v); await op("setPerso", w.id, { note: v }); };
  const saveCom = async () => { if ((w.commentaire ?? "") !== com) await op("setPerso", w.id, { commentaire: com }); };
  const toggleAchat = async () => {
    if (achat) { haptic.tap(); await op("removeAchatForWine", w.id); } else { haptic.success(); await op("addAchat", { wineId: w.id }); }
    void refreshCave();
  };
  const move = (mode: "in" | "out") => { resetFlow(); flow.wineId = w.id; flow.fiche = { domaine: w.domaine, cuvee: w.cuvee, millesime: w.millesime, couleur: w.couleur, appellation: w.appellation, format: w.format }; flow.photo = w.photo; router.push({ pathname: "/cave/resultat", params: { mode } }); };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} keyboardShouldPersistTaps="handled">
        <View style={{ height: 250 + ins.top, backgroundColor: "#F3E6EA", alignItems: "center", justifyContent: "flex-end", overflow: "hidden" }}>
          {w.photo
            ? <Image source={{ uri: mediaUrl(w.photo), headers: authHeaders() }} style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }} contentFit="cover" />
            : <View style={{ width: 84, height: 230, marginBottom: -40, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: COULEUR_HEX[w.couleur] ?? "#16241A" }} />}
          <Press label="Retour" onPress={() => router.back()} style={{ position: "absolute", left: 12, top: ins.top + 10, width: 44, height: 44, borderRadius: 22, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}><Icon name="back" stroke={2.2} /></Press>
          <Press onPress={() => void toggleAchat()} style={{ position: "absolute", right: 12, top: ins.top + 10, height: 44, paddingHorizontal: 14, borderRadius: 22, backgroundColor: achat ? C.ink : "#fff", flexDirection: "row", alignItems: "center", gap: 7 }}>
            <Glyph name="achats" size={18} color={achat ? "#fff" : C.ink} /><T style={{ fontFamily: F.bold, fontSize: 13.5, color: achat ? "#fff" : C.ink }}>{achat ? "Dans ma liste" : "À racheter"}</T>
          </Press>
          <View style={{ position: "absolute", left: 16, bottom: 16, width: 58, height: 58, borderRadius: 29, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", elevation: 3 }}>
            <T style={{ fontFamily: F.black, fontSize: 18 }}>{note ?? "–"}</T><T s="small" style={{ fontSize: 10 }}>ma note</T>
          </View>
          <View style={{ position: "absolute", right: 16, bottom: 18 }}><Chip label={g.label} color={g.color} bg={g.bg} /></View>
        </View>

        <View style={{ padding: 18, gap: 16 }}>
          <View style={{ gap: 3 }}>
            <T style={{ fontFamily: F.bold, fontSize: 12.5, color: C.wine, textTransform: "uppercase", letterSpacing: 0.6 }}>{w.domaine}</T>
            <T style={{ fontFamily: F.black, fontSize: 25 }}>{[w.cuvee, w.millesime].filter(Boolean).join(" ") || w.appellation || w.couleur}</T>
            <T s="sub">{[w.region, w.cepages, w.degre ? `${w.degre} %` : null].filter(Boolean).join(" · ")}</T>
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Bubble icon="temperature" value={temp} label="service" />
            <Bubble icon="vins" value={w.service?.carafage ?? "–"} label="carafe" />
            <Bubble icon="projets" value={w.apogee_a ? `→ ${w.apogee_a}` : "–"} label="apogée" />
            <Bubble icon="finances" value={prix} label="prix" />
          </View>
          <Frise w={w} />

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}><T s="b">Ma note</T><T s="small">sur 10</T></View>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <Press key={n} haptics={false} onPress={() => void saveNote(n)} style={{ width: 29, height: 36, borderRadius: 10, backgroundColor: note && n <= note ? C.ink : C.soft, alignItems: "center", justifyContent: "center" }}>
                  <T style={{ fontFamily: F.bold, fontSize: 13, color: note && n <= note ? "#fff" : C.mute }}>{n}</T>
                </Press>
              ))}
            </View>
          </View>
          <View style={{ gap: 8 }}>
            <T s="b">Mon commentaire</T>
            <TextInput value={com} onChangeText={setCom} onBlur={() => void saveCom()} multiline placeholder="Avec qui, sur quoi, ce que tu en as pensé…"
              style={{ minHeight: 70, borderRadius: 16, backgroundColor: C.bg, padding: 12, fontSize: 14.5, fontFamily: F.regular, textAlignVertical: "top" }} />
          </View>

          {w.accords?.length > 0 && (
            <Card style={{ backgroundColor: C.bg, paddingVertical: 6 }}>
              <T s="b" style={{ paddingVertical: 8 }}>Accords</T>
              {w.accords.slice(0, 6).map((a, i) => (
                <View key={i} style={{ flexDirection: "row", gap: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: "#ECEBE6" }}>
                  <View style={{ width: 9, height: 9, borderRadius: 5, marginTop: 6, backgroundColor: a.niveau === "parfait" ? "#15803D" : a.niveau === "tres_bon" ? "#65A30D" : "#93C5FD" }} />
                  <T style={{ flex: 1 }}><T s="b" style={{ fontSize: 14 }}>{a.plat}</T>{a.pourquoi ? <T s="sub"> · {a.pourquoi}</T> : null}</T>
                </View>
              ))}
            </Card>
          )}
          {w.recompenses?.length > 0 && <T s="sub">{w.recompenses.map((r) => [r.nom, r.note, r.annee].filter(Boolean).join(" ")).join(" · ")}</T>}
          {w.recherche !== "ok" && <T s="small">{w.recherche === "en_cours" ? "Claude complète la fiche…" : "Fiche en attente de recherche"}</T>}
        </View>
      </ScrollView>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, padding: 12, paddingBottom: 12 + ins.bottom, borderTopWidth: 1, borderTopColor: "#F0EFEB" }}>
        <View style={{ paddingHorizontal: 6 }}><T style={{ fontFamily: F.black, fontSize: 20 }}>{w.quantite}</T><T s="small" numberOfLines={1}>{places[0]?.label ?? "en cave"}</T></View>
        <Press onPress={() => move("out")} disabled={!w.quantite} style={{ flex: 1, height: 52, borderRadius: 26, borderWidth: 1, borderColor: "#E2E1DC", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="out" color={C.warn} size={18} /><T s="b">Retirer</T></Press>
        <Press onPress={() => move("in")} style={{ flex: 1, height: 52, borderRadius: 26, backgroundColor: C.ink, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="in" color="#fff" size={18} /><T s="b" style={{ color: "#fff" }}>Ajouter</T></Press>
      </View>
    </View>
  );
}
