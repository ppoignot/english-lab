// Briques d'interface : écran, barre de titre, cartes, boutons pilule, stepper, sélecteur segmenté.
import { Pressable, ScrollView, StyleSheet, Text, View, type TextStyle, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { C, F } from "@/lib/theme";
import { haptic } from "@/lib/haptics";
import { Icon } from "./icons";

export function T({ children, s, style, numberOfLines }: { children: React.ReactNode; s?: "h1" | "h2" | "b" | "sub" | "small" | "label"; style?: TextStyle; numberOfLines?: number }) {
  return <Text numberOfLines={numberOfLines} style={[st.base, s && st[s], style]}>{children}</Text>;
}

export function Screen({ children, scroll = true, bg = C.bg, pad = 16, footer }: { children: React.ReactNode; scroll?: boolean; bg?: string; pad?: number; footer?: React.ReactNode }) {
  const ins = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: bg, paddingTop: ins.top }}>
      {scroll
        ? <ScrollView contentContainerStyle={{ padding: pad, gap: 12, paddingBottom: 32 }} keyboardShouldPersistTaps="handled">{children}</ScrollView>
        : <View style={{ flex: 1 }}>{children}</View>}
      {footer && <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12 + ins.bottom, backgroundColor: bg }}>{footer}</View>}
    </View>
  );
}

export function TopBar({ title, right, back = true }: { title: string; right?: React.ReactNode; back?: boolean }) {
  return (
    <View style={{ height: 52, flexDirection: "row", alignItems: "center", gap: 4, marginHorizontal: -8 }}>
      {back && <Press onPress={() => router.canGoBack() ? router.back() : router.replace("/")} style={st.iconBtn} label="Retour"><Icon name="back" size={22} stroke={2.2} /></Press>}
      <T s="h2" style={{ flex: 1, paddingLeft: back ? 0 : 8 }} numberOfLines={1}>{title}</T>
      {right}
    </View>
  );
}

/** Zone touchable avec vibration légère et retour visuel. */
export function Press({ children, onPress, style, label, haptics = true, disabled }: { children: React.ReactNode; onPress?: () => void; style?: ViewStyle | ViewStyle[]; label?: string; haptics?: boolean; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled}
      onPress={() => { if (haptics) haptic.tap(); onPress?.(); }}
      style={({ pressed }) => [style as ViewStyle, { opacity: disabled ? 0.4 : pressed ? 0.6 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] }]}>
      {children}
    </Pressable>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[{ backgroundColor: C.card, borderRadius: 20, padding: 14 }, style]}>{children}</View>;
}

export function Btn({ title, onPress, kind = "dark", icon, disabled, color }: { title: string; onPress: () => void; kind?: "dark" | "light"; icon?: React.ReactNode; disabled?: boolean; color?: string }) {
  const dark = kind === "dark";
  return (
    <Press onPress={onPress} disabled={disabled} style={[st.btn, dark ? { backgroundColor: color ?? C.ink } : { backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E1DC" }]}>
      {icon}
      <T style={{ color: dark ? "#fff" : C.ink, fontFamily: F.bold, fontSize: 16 }}>{title}</T>
    </Press>
  );
}

export function Stepper({ value, onChange, min = 1, max = 99, big = true }: { value: number; onChange: (n: number) => void; min?: number; max?: number; big?: boolean }) {
  const s = big ? 52 : 42;
  const b = { width: s, height: s, borderRadius: s / 2, borderWidth: 1, borderColor: "#E2E1DC", backgroundColor: "#fff", alignItems: "center", justifyContent: "center" } as ViewStyle;
  const set = (n: number) => { if (n < min || n > max) { haptic.error(); return; } haptic.tick(); onChange(n); };
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
      <Press haptics={false} onPress={() => set(value - 1)} style={b} label="Moins"><Icon name="minus" /></Press>
      <T style={{ fontFamily: F.black, fontSize: big ? 38 : 26, minWidth: 48, textAlign: "center", fontVariant: ["tabular-nums"] }}>{value}</T>
      <Press haptics={false} onPress={() => set(value + 1)} style={b} label="Plus"><Icon name="plus" /></Press>
    </View>
  );
}

export function Seg<T extends string>({ value, options, onChange }: { value: T; options: { v: T; label: string; icon?: (on: boolean) => React.ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <View style={{ flexDirection: "row", backgroundColor: C.soft, borderRadius: 26, padding: 4, height: 52 }}>
      {options.map((o) => {
        const on = o.v === value;
        return (
          <Press key={o.v} haptics={false} onPress={() => { haptic.tick(); onChange(o.v); }}
            style={[{ flex: 1, borderRadius: 22, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }, on ? { backgroundColor: "#fff", elevation: 2 } : {}]}>
            {o.icon?.(on)}
            <T style={{ fontFamily: F.bold, fontSize: 15, color: on ? C.ink : C.mute }}>{o.label}</T>
          </Press>
        );
      })}
    </View>
  );
}

export function Chip({ label, color, bg }: { label: string; color: string; bg: string }) {
  return <View style={{ alignSelf: "flex-start", backgroundColor: bg, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 }}><T style={{ color, fontFamily: F.bold, fontSize: 11.5 }}>{label}</T></View>;
}

const st = StyleSheet.create({
  base: { fontFamily: F.regular, fontSize: 15, color: C.ink },
  h1: { fontFamily: F.black, fontSize: 28, letterSpacing: -0.5 },
  h2: { fontFamily: F.bold, fontSize: 18 },
  b: { fontFamily: F.bold, fontSize: 15 },
  sub: { fontSize: 13.5, color: C.sub, lineHeight: 19 },
  small: { fontSize: 12, color: C.mute },
  label: { fontFamily: F.bold, fontSize: 12, letterSpacing: 1, color: C.mute },
  iconBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center", borderRadius: 22 },
  btn: { height: 56, borderRadius: 28, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
});
