// Liste d'achats de vins.
import { useState } from "react";
import { TextInput, View } from "react-native";
import { op } from "@/lib/api";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { C, F } from "@/lib/theme";
import { Card, Press, Screen, T, TopBar } from "@/components/ui";
import { Icon } from "@/components/icons";

export default function Achats() {
  const { cave, refreshCave } = useStore();
  const [txt, setTxt] = useState("");
  const list = cave?.achats ?? [];
  const run = async (name: string, ...a: unknown[]) => { await op(name, ...a); void refreshCave(); };

  return (
    <Screen>
      <TopBar title="Liste d'achats" right={<T s="small" style={{ marginRight: 10 }}>{list.filter((a) => !a.done_at).length} vins</T>} />
      <View style={{ height: 52, borderRadius: 16, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", paddingLeft: 14, paddingRight: 6 }}>
        <TextInput value={txt} onChangeText={setTxt} placeholder="Ajouter un vin à acheter" style={{ flex: 1, fontSize: 15, fontFamily: F.regular }}
          onSubmitEditing={() => { if (txt.trim()) { haptic.success(); void run("addAchat", { libelle: txt }); setTxt(""); } }} returnKeyType="done" />
        <Press onPress={() => { if (txt.trim()) { haptic.success(); void run("addAchat", { libelle: txt }); setTxt(""); } }} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.ink, alignItems: "center", justifyContent: "center" }}><Icon name="plus" color="#fff" size={20} /></Press>
      </View>
      <Card style={{ paddingVertical: 0 }}>
        {list.length === 0 && <T s="sub" style={{ paddingVertical: 16 }}>Rien pour l'instant. Depuis une fiche vin, « À racheter » l'ajoute ici.</T>}
        {list.map((a, i) => {
          const done = !!a.done_at;
          return (
            <View key={a.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderTopWidth: i ? 1 : 0, borderTopColor: "#F0EFEB", opacity: done ? 0.5 : 1 }}>
              <Press haptics={false} label={done ? "Décocher" : "Acheté"} onPress={() => { done ? haptic.tap() : haptic.success(); void run("setAchatDone", a.id, !done); }}
                style={{ width: 28, height: 28, borderRadius: 8, borderWidth: done ? 0 : 2, borderColor: "#C9C8C2", backgroundColor: done ? C.ink : "transparent", alignItems: "center", justifyContent: "center" }}>
                {done && <Icon name="check" color="#fff" size={16} stroke={3} />}
              </Press>
              <View style={{ flex: 1 }}>
                <T s="b" style={{ textDecorationLine: done ? "line-through" : "none" }}>{a.libelle}</T>
                {a.quantite > 1 && <T s="small">×{a.quantite}</T>}
              </View>
              <Press label="Supprimer" onPress={() => void run("removeAchat", a.id)} style={{ padding: 6 }}><Icon name="trash" size={18} color={C.mute} /></Press>
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}
