// Ajout manuel d'un vin quand le scan ne trouve rien (Claude complète la fiche ensuite).
import { useState } from "react";
import { TextInput, View } from "react-native";
import { router } from "expo-router";
import { flow, resetFlow } from "@/lib/flow";
import { haptic } from "@/lib/haptics";
import { C, F } from "@/lib/theme";
import { Btn, Press, Screen, T, TopBar } from "@/components/ui";
import { Icon } from "@/components/icons";

const COULEURS = ["Rouge", "Blanc", "Rosé", "Champagne", "Effervescent", "Moelleux"];

function Field({ label, value, onChange, placeholder, numeric }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; numeric?: boolean }) {
  return (
    <View style={{ gap: 6, flex: 1 }}>
      <T s="small" style={{ fontFamily: F.semi, color: "#6B6B66" }}>{label}</T>
      <TextInput value={value} onChangeText={onChange} placeholder={placeholder} keyboardType={numeric ? "numeric" : "default"}
        style={{ height: 50, borderRadius: 14, borderWidth: 1, borderColor: "#E2E1DC", backgroundColor: "#fff", paddingHorizontal: 14, fontSize: 15.5, fontFamily: F.regular }} />
    </View>
  );
}

export default function Manuel() {
  const pre = flow.fiche;
  const [dom, setDom] = useState(pre?.domaine ?? "");
  const [cuv, setCuv] = useState(pre?.cuvee ?? pre?.appellation ?? "");
  const [mil, setMil] = useState(pre?.millesime ? String(pre.millesime) : "");
  const [fmt, setFmt] = useState(pre?.format ?? "75 cl");
  const [col, setCol] = useState(pre?.couleur ?? "Rouge");
  const [prix, setPrix] = useState("");

  const ok = () => {
    const photo = flow.photo;
    resetFlow();
    flow.photo = photo;
    flow.fiche = { domaine: dom.trim(), cuvee: cuv.trim() || null, millesime: Number(mil) || null, couleur: col, format: fmt.trim() || "75 cl" };
    flow.prixAchat = Number(prix.replace(",", ".")) || null;
    haptic.success();
    router.replace("/cave/resultat");
  };

  return (
    <Screen footer={<Btn title="Continuer" icon={<Icon name="sparkle" color="#fff" size={18} />} disabled={!dom.trim()} onPress={ok} />}>
      <TopBar title="Ajouter un vin" />
      <T s="sub">Remplis ce que tu sais. Claude complète le reste (prix, garde, accords) en arrière-plan.</T>
      <Field label="Domaine / producteur" value={dom} onChange={setDom} placeholder="Domaine Jamet" />
      <Field label="Cuvée ou appellation" value={cuv} onChange={setCuv} placeholder="Côte-Rôtie" />
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Field label="Millésime" value={mil} onChange={setMil} placeholder="2017" numeric />
        <Field label="Format" value={fmt} onChange={setFmt} />
      </View>
      <T s="small" style={{ fontFamily: F.semi, color: "#6B6B66" }}>Couleur</T>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {COULEURS.map((c) => (
          <Press key={c} onPress={() => setCol(c)} style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, justifyContent: "center", backgroundColor: c === col ? C.ink : "#fff", borderWidth: c === col ? 0 : 1, borderColor: "#E2E1DC" }}>
            <T style={{ fontFamily: F.semi, color: c === col ? "#fff" : C.ink }}>{c}</T>
          </Press>
        ))}
      </View>
      <Field label="Prix payé (optionnel)" value={prix} onChange={setPrix} placeholder="45" numeric />
    </Screen>
  );
}
