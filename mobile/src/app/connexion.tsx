// Première connexion : scanner le QR affiché dans Réglages du hub (ou saisir le code).
import { useState } from "react";
import { TextInput, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Application from "expo-application";
import { pair } from "@/lib/api";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { Btn, Screen, T } from "@/components/ui";
import { Picto } from "@/components/icons";

export default function Connexion() {
  const { setLogged } = useStore();
  const [perm, ask] = useCameraPermissions();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const name = `${Application.applicationName ?? "Nexys"} · ${Application.nativeApplicationVersion ?? ""}`.trim();

  const go = async (base: string, c: string) => {
    if (busy) return;
    setBusy(true); setErr(null);
    try { await pair(base, c, "Android " + name); haptic.success(); setLogged(true); }
    catch (e) { haptic.error(); setErr(e instanceof Error ? e.message : "Échec"); setBusy(false); }
  };

  const onScan = ({ data }: { data: string }) => {
    const m = data.match(/^nexys:\/\/pair\?u=([^&]+)&c=([A-Z0-9]+)$/);
    if (!m || busy) return;
    haptic.capture();
    void go(decodeURIComponent(m[1]), m[2]);
  };

  return (
    <Screen>
      <View style={{ alignItems: "center", gap: 12, marginTop: 24 }}>
        <Picto name="maison" bg={C.ink} size={64} />
        <T s="h1">Bienvenue</T>
        <T s="sub" style={{ textAlign: "center" }}>Sur ton ordinateur, ouvre hub.nexys.fr › Réglages › « Connecter un téléphone », puis scanne le QR code.</T>
      </View>
      <View style={{ height: 300, borderRadius: 24, overflow: "hidden", backgroundColor: "#000", marginTop: 8 }}>
        {perm?.granted
          ? <CameraView style={{ flex: 1 }} facing="back" barcodeScannerSettings={{ barcodeTypes: ["qr"] }} onBarcodeScanned={busy ? undefined : onScan} />
          : <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 }}>
              <T style={{ color: "#fff", textAlign: "center" }}>Autorise l'appareil photo pour scanner le QR code.</T>
              <Btn title="Autoriser" kind="light" onPress={() => void ask()} />
            </View>}
      </View>
      <T s="label" style={{ marginTop: 6 }}>OU SAISIS LE CODE</T>
      <TextInput value={code} onChangeText={(t) => setCode(t.toUpperCase())} autoCapitalize="characters" placeholder="Ex. 7KQ2MZP4XA"
        style={{ height: 54, borderRadius: 16, backgroundColor: "#fff", paddingHorizontal: 16, fontSize: 18, fontFamily: F.bold, letterSpacing: 2 }} />
      <Btn title={busy ? "Connexion…" : "Connecter"} disabled={busy || code.length < 6} onPress={() => void go("https://hub.nexys.fr", code)} />
      {err && <T style={{ color: C.danger, textAlign: "center" }}>{err}</T>}
    </Screen>
  );
}
