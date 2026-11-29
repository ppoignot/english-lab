// Espaces : galerie de pictos, appui long pour changer la couleur.
import { Linking, View } from "react-native";
import { router } from "expo-router";
import { useStore } from "@/lib/store";
import { baseUrl } from "@/lib/api";
import { haptic } from "@/lib/haptics";
import { C, F } from "@/lib/theme";
import { Screen, T } from "@/components/ui";
import { Picto } from "@/components/icons";
import BottomNav from "@/components/BottomNav";
import { Pressable } from "react-native";

const GROUPS = ["LIFE", "HOME", "FINANCES", "PROJETS"] as const;
const ROUTES: Record<string, string> = { vins: "/cave", anglais: "/anglais" };

export default function Espaces() {
  const { spaces } = useStore();
  const open = (key: string) => {
    if (ROUTES[key]) router.push(ROUTES[key] as never);
    else void Linking.openURL(`${baseUrl()}/${key}`);
  };
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Screen>
        <T s="h1" style={{ marginTop: 4 }}>Espaces</T>
        {GROUPS.map((g) => {
          const list = spaces.filter((s) => s.group === g);
          return (
            <View key={g} style={{ gap: 8, marginTop: 4 }}>
              <T s="label">{g}</T>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                {list.map((s) => (
                  <Pressable key={s.key} onPress={() => { haptic.tap(); open(s.key); }} onLongPress={() => { haptic.capture(); router.push(`/espace/${s.key}`); }}
                    style={({ pressed }) => ({ width: "31.4%", height: 100, backgroundColor: "#fff", borderRadius: 20, borderWidth: 1, borderColor: "#EDECE8", alignItems: "center", justifyContent: "center", gap: 10, opacity: pressed ? 0.6 : 1 })}>
                    <Picto name={s.key} bg={s.color} size={48} />
                    <T style={{ fontFamily: F.semi, fontSize: 13.5 }}>{s.name}</T>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        })}
        <T s="small" style={{ textAlign: "center", marginTop: 8 }}>Appui long sur un espace pour changer sa couleur</T>
      </Screen>
      <BottomNav active="espaces" />
    </View>
  );
}
