// Feuille : couleur d'un espace.
import { View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStore } from "@/lib/store";
import { PALETTE } from "@/lib/theme";
import { haptic } from "@/lib/haptics";
import { Btn, Press, T } from "@/components/ui";
import { Picto } from "@/components/icons";

export default function Couleur() {
  const { key } = useLocalSearchParams<{ key: string }>();
  const { spaces, setSpaceColor } = useStore();
  const s = spaces.find((x) => x.key === key);
  const ins = useSafeAreaInsets();
  if (!s) return null;
  return (
    <View style={{ flex: 1, backgroundColor: "rgba(17,17,17,0.45)", justifyContent: "flex-end" }}>
      <Press haptics={false} onPress={() => router.back()} style={{ flex: 1 }}><View /></Press>
      <View style={{ backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, paddingBottom: 20 + ins.bottom, gap: 18 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <Picto name={s.key} bg={s.color} size={60} />
          <T s="h2">{s.name}</T>
        </View>
        <T s="b">Couleur</T>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {PALETTE.map((c) => (
            <Press key={c} haptics={false} label={`Couleur ${c}`} onPress={() => { haptic.tick(); setSpaceColor(s.key, c); }}
              style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c, borderWidth: c === s.color ? 3 : 0, borderColor: "#fff", elevation: c === s.color ? 4 : 0 }}><View /></Press>
          ))}
        </View>
        <Btn title="Terminé" onPress={() => router.back()} />
      </View>
    </View>
  );
}
