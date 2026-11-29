// Scan d'étiquette : capture automatique dès que le téléphone est stable, puis lecture par Claude.
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Accelerometer } from "expo-sensors";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { uploadScan } from "@/lib/api";
import { flow, ficheFromLecture, resetFlow } from "@/lib/flow";
import { haptic } from "@/lib/haptics";
import { useStore } from "@/lib/store";
import { Btn, Press, T } from "@/components/ui";
import { Icon } from "@/components/icons";

type Phase = "vise" | "stable" | "lecture" | "echec";
const GLASS = { backgroundColor: "rgba(255,255,255,0.16)" };

export default function Scan() {
  const ins = useSafeAreaInsets();
  const { cave } = useStore();
  const [perm, ask] = useCameraPermissions();
  const cam = useRef<CameraView>(null);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<Phase>("vise");
  const [msg, setMsg] = useState<string | null>(null);
  const [torch, setTorch] = useState(false);
  const busy = useRef(false), stableSince = useRef<number | null>(null), last = useRef<{ x: number; y: number; z: number } | null>(null), openedAt = useRef(Date.now());

  useEffect(() => { resetFlow(); }, []);

  const capture = async () => {
    if (busy.current || !cam.current) return;
    busy.current = true; setPhase("lecture"); setMsg(null);
    try {
      const pic = await cam.current.takePictureAsync({ quality: 0.9, skipProcessing: false });
      haptic.capture();
      const img = await ImageManipulator.manipulate(pic.uri).resize({ width: 1600 }).renderAsync();
      const out = await img.saveAsync({ compress: 0.85, format: SaveFormat.JPEG });
      const r = await uploadScan(out.uri);
      const l = r.lecture;
      if (!l?.domaine && !l?.match_id) throw new Error(l?.remarque || "Étiquette illisible. Rapproche-toi et évite les reflets.");
      flow.photo = r.photo; flow.lecture = l;
      flow.wineId = l.match_id ?? null;
      flow.fiche = ficheFromLecture(l);
      haptic.success();
      router.replace("/cave/resultat");
    } catch (e) {
      haptic.error();
      setMsg(e instanceof Error ? e.message : "Lecture impossible");
      setPhase("echec");
      setTimeout(() => { busy.current = false; stableSince.current = null; openedAt.current = Date.now(); setPhase("vise"); }, 2600);
    }
  };

  // Détection de stabilité : petites variations de l'accéléromètre pendant 0,9 s → capture.
  useEffect(() => {
    if (!ready) return;
    Accelerometer.setUpdateInterval(80);
    const sub = Accelerometer.addListener((a) => {
      if (busy.current) return;
      const p = last.current; last.current = a;
      if (!p) return;
      const d = Math.abs(a.x - p.x) + Math.abs(a.y - p.y) + Math.abs(a.z - p.z);
      const now = Date.now();
      if (d < 0.035) {
        if (!stableSince.current) { stableSince.current = now; setPhase("stable"); }
        if (now - stableSince.current > 900 && now - openedAt.current > 1400) void capture();
      } else if (d > 0.08) { stableSince.current = null; setPhase("vise"); }
    });
    return () => sub.remove();
  }, [ready]);

  if (!perm?.granted) {
    return (
      <View style={{ flex: 1, backgroundColor: "#000", alignItems: "center", justifyContent: "center", padding: 24, gap: 14 }}>
        <T style={{ color: "#fff", textAlign: "center" }}>Autorise l'appareil photo pour scanner les étiquettes.</T>
        <Btn title="Autoriser" kind="light" onPress={() => void ask()} />
      </View>
    );
  }

  const ring = phase === "stable" || phase === "lecture" ? "#4ADE80" : "#FFFFFF";
  const label = phase === "lecture" ? "Lecture de l'étiquette…" : phase === "stable" ? "Ne bouge plus…" : phase === "echec" ? (msg ?? "Réessaie") : "Cadre l'étiquette";

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView ref={cam} style={{ flex: 1 }} facing="back" enableTorch={torch} onCameraReady={() => setReady(true)} />
      <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, paddingTop: ins.top, paddingBottom: ins.bottom + 24 }}>
        <View style={{ height: 60, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12 }}>
          <Press label="Fermer" onPress={() => router.back()} style={[{ width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" }, GLASS]}><Icon name="x" color="#fff" size={20} stroke={2.2} /></Press>
          <Press label="Lampe" onPress={() => setTorch((t) => !t)} style={[{ width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" }, torch ? { backgroundColor: "#fff" } : GLASS]}><Icon name="flash" color={torch ? "#111" : "#fff"} size={20} /></Press>
        </View>
        <View pointerEvents="none" style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <View style={{ width: 260, height: 210, borderRadius: 24, borderWidth: 4, borderColor: ring }} />
        </View>
        <View style={{ alignItems: "center", gap: 18, paddingHorizontal: 20 }}>
          <View style={[{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999 }, GLASS]}>
            {phase === "lecture" && <ActivityIndicator color="#4ADE80" />}
            <T style={{ color: "#fff", fontSize: 14.5, textAlign: "center" }}>{label}</T>
          </View>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Press onPress={() => void capture()} style={[{ height: 46, paddingHorizontal: 16, borderRadius: 23, flexDirection: "row", alignItems: "center", gap: 8 }, GLASS]}><Icon name="camera" color="#fff" size={18} /><T style={{ color: "#fff" }}>Photo maintenant</T></Press>
            <Press onPress={() => router.replace("/cave/manuel")} style={[{ height: 46, paddingHorizontal: 16, borderRadius: 23, flexDirection: "row", alignItems: "center", gap: 8 }, GLASS]}><Icon name="pen" color="#fff" size={18} /><T style={{ color: "#fff" }}>À la main</T></Press>
          </View>
          {cave && cave.wines.length === 0 && <T s="small" style={{ color: "rgba(255,255,255,0.6)" }}>Première bouteille : elle sera ajoutée à ta cave</T>}
        </View>
      </View>
    </View>
  );
}
