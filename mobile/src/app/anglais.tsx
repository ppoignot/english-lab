// English Lab : la version native arrive à l'étape suivante ; d'ici là, accès à la version actuelle.
import { Card, Screen, T, TopBar } from "@/components/ui";
import { Picto } from "@/components/icons";
import { useStore } from "@/lib/store";

export default function Anglais() {
  const { spaces } = useStore();
  const c = spaces.find((s) => s.key === "anglais")?.color ?? "#7A3DB8";
  return (
    <Screen>
      <TopBar title="English Lab" />
      <Card style={{ alignItems: "center", gap: 12, paddingVertical: 28 }}>
        <Picto name="anglais" bg={c} size={64} />
        <T s="h2">Reconstruction en cours</T>
        <T s="sub" style={{ textAlign: "center" }}>English Lab et le nouveau mode voiture (conversation en temps réel, une seule voix FR/EN) arrivent dans une prochaine mise à jour de l'app.</T>
      </Card>
      <T s="sub" style={{ textAlign: "center" }}>En attendant, continue avec l'app English Lab actuelle : elle reste installée à côté de Nexys jusqu'à la bascule.</T>
    </Screen>
  );
}
