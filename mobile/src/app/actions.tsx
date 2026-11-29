// Actions rapides (le « + »).
import { View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStore } from "@/lib/store";
import { C } from "@/lib/theme";
import { Press, T } from "@/components/ui";
import { Picto } from "@/components/icons";

export default function Actions() {
  const { spaces } = useStore();
  const ins = useSafeAreaInsets();
  const col = (k: string) => spaces.find((s) => s.key === k)?.color ?? C.ink;
  const items: { icon: string; color: string; title: string; sub: string; to: string }[] = [
    { icon: "scan", color: col("vins"), title: "Scanner une bouteille", sub: "Ajouter ou retirer de la cave", to: "/cave/scan" },
    { icon: "cuisine", color: col("vins"), title: "Quel vin avec mon plat ?", sub: "Proposition depuis ta cave", to: "/cave/accord" },
    { icon: "achats", color: col("vins"), title: "Liste d'achats", sub: "Vins à racheter", to: "/cave/achats" },
    { icon: "voiture", color: col("anglais"), title: "Mode voiture", sub: "Oral mains libres, en anglais", to: "/anglais" },
  ];
  const go = (to: string) => { router.back(); setTimeout(() => router.push(to as never), 50); };
  return (
    <View style={{ flex: 1, backgroundColor: "rgba(17,17,17,0.45)", justifyContent: "flex-end" }}>
      <Press haptics={false} onPress={() => router.back()} style={{ flex: 1 }}><View /></Press>
      <View style={{ backgroundColor: C.bg, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 16, paddingBottom: 16 + ins.bottom, gap: 10 }}>
        <View style={{ alignSelf: "center", width: 40, height: 5, borderRadius: 3, backgroundColor: "#D6D4CE", marginBottom: 4 }} />
        {items.map((i) => (
          <Press key={i.title} onPress={() => go(i.to)} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 12, borderRadius: 18, backgroundColor: "#fff" }}>
            <Picto name={i.icon} bg={i.color} size={48} />
            <View style={{ flex: 1, gap: 2 }}><T s="b" style={{ fontSize: 16 }}>{i.title}</T><T s="sub">{i.sub}</T></View>
          </Press>
        ))}
      </View>
    </View>
  );
}
