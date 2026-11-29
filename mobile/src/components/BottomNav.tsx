// Barre du bas : maison · + (actions rapides) · espaces.
import { View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "./icons";
import { Press } from "./ui";

export default function BottomNav({ active }: { active: "home" | "espaces" }) {
  const ins = useSafeAreaInsets();
  const item = (key: "home" | "espaces", icon: string, to: "/" | "/espaces", label: string) => (
    <Press label={label} onPress={() => active !== key && router.replace(to)} style={{ width: 72, height: 56, alignItems: "center", justifyContent: "center" }}>
      <Icon name={icon} size={27} color={active === key ? "#111" : "#8A8A84"} stroke={active === key ? 2.3 : 2} />
    </Press>
  );
  return (
    <View style={{ height: 70 + ins.bottom, paddingBottom: ins.bottom, backgroundColor: "#fff", borderTopWidth: 1, borderTopColor: "#ECEBE6", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 34 }}>
      {item("home", "home", "/", "Accueil")}
      <Press label="Actions rapides" onPress={() => router.push("/actions")}
        style={{ width: 60, height: 60, marginTop: -24, borderRadius: 30, backgroundColor: "#111", alignItems: "center", justifyContent: "center", elevation: 8 }}>
        <Icon name="plus" size={28} color="#fff" stroke={2.4} />
      </Press>
      {item("espaces", "grid", "/espaces", "Espaces")}
    </View>
  );
}
