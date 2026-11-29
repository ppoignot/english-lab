// État global : session, données de la cave (synchronisées en temps réel) et couleurs des espaces.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AppState } from "react-native";
import * as SecureStore from "expo-secure-store";
import { AuthError, get, hasSession, loadSession, subscribe } from "./api";
import { SPACES, type Space } from "./theme";
import type { CaveData } from "./types";

type Ctx = {
  ready: boolean; logged: boolean; setLogged: (v: boolean) => void;
  cave: CaveData | null; caveError: string | null; refreshCave: () => Promise<void>;
  spaces: Space[]; setSpaceColor: (key: string, color: string) => void;
  live: boolean;
};
const Store = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [logged, setLogged] = useState(false);
  const [cave, setCave] = useState<CaveData | null>(null);
  const [caveError, setCaveError] = useState<string | null>(null);
  const [colors, setColors] = useState<Record<string, string>>({});
  const [live, setLive] = useState(false);
  const busy = useRef(false), again = useRef(false);

  useEffect(() => {
    (async () => {
      const ok = await loadSession();
      const c = await SecureStore.getItemAsync("nexys_colors");
      if (c) try { setColors(JSON.parse(c)); } catch {}
      setLogged(ok); setReady(true);
    })();
  }, []);

  const refreshCave = useCallback(async () => {
    if (!hasSession()) return;
    if (busy.current) { again.current = true; return; }
    busy.current = true;
    try {
      setCave(await get<CaveData>("/api/mobile/cave"));
      setCaveError(null);
    } catch (e) {
      if (e instanceof AuthError) setLogged(false);
      setCaveError(e instanceof Error ? e.message : "Hors ligne");
    } finally {
      busy.current = false;
      if (again.current) { again.current = false; void refreshCave(); }
    }
  }, []);

  // Temps réel : chaque changement fait sur le site (ou un autre appareil) recharge la cave.
  useEffect(() => {
    if (!logged) return;
    void refreshCave();
    let unsub = subscribe((tables) => {
      setLive(true);
      if (!tables.length || tables.some((t) => t.startsWith("cave_"))) void refreshCave();
    });
    setLive(true);
    const sub = AppState.addEventListener("change", (s) => {
      if (s === "active") { unsub(); unsub = subscribe(() => void refreshCave()); void refreshCave(); }
    });
    return () => { unsub(); sub.remove(); setLive(false); };
  }, [logged, refreshCave]);

  const setSpaceColor = useCallback((key: string, color: string) => {
    setColors((c) => { const n = { ...c, [key]: color }; void SecureStore.setItemAsync("nexys_colors", JSON.stringify(n)); return n; });
  }, []);
  const spaces = useMemo(() => SPACES.map((s) => ({ ...s, color: colors[s.key] ?? s.color })), [colors]);

  return <Store.Provider value={{ ready, logged, setLogged, cave, caveError, refreshCave, spaces, setSpaceColor, live }}>{children}</Store.Provider>;
}
