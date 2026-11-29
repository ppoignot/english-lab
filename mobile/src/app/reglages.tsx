// Réglages de l'app.
import { View } from "react-native";
import * as Application from "expo-application";
import { baseUrl, logout } from "@/lib/api";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C } from "@/lib/theme";
import { Btn, Card, Screen, T, TopBar } from "@/components/ui";

export default function Reglages() {
  const { setLogged, live } = useStore();
  return (
    <Screen>
      <TopBar title="Réglages" />
      <Card style={{ gap: 6 }}>
        <T s="b">Hub</T>
        <T s="sub">{baseUrl()}</T>
        <T s="small" style={{ color: live ? C.ok : C.mute }}>{live ? "● Synchronisation en temps réel active" : "Connexion…"}</T>
      </Card>
      <Card style={{ gap: 10 }}>
        <T s="b">Vibrations</T>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {([["Tap", haptic.tap], ["Cran", haptic.tick], ["Capture", haptic.capture], ["Succès", haptic.success], ["Erreur", haptic.error], ["Attention", haptic.warning], ["À toi", haptic.yourTurn]] as const).map(([l, f]) => (
            <Btn key={l} title={l} kind="light" onPress={() => void f()} />
          ))}
        </View>
      </Card>
      <T s="small" style={{ textAlign: "center" }}>Nexys {Application.nativeApplicationVersion} ({Application.nativeBuildVersion})</T>
      <Btn title="Déconnecter ce téléphone" kind="light" onPress={async () => { await logout(); setLogged(false); }} />
    </Screen>
  );
}
