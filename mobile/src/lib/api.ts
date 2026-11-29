// Accès au hub : jeton propre au téléphone (stocké chiffré), appels JSON et flux temps réel.
import * as SecureStore from "expo-secure-store";
import EventSource from "react-native-sse";

const K_TOKEN = "nexys_token", K_BASE = "nexys_base";
let token: string | null = null;
let base = "https://hub.nexys.fr";

export async function loadSession() {
  token = await SecureStore.getItemAsync(K_TOKEN);
  base = (await SecureStore.getItemAsync(K_BASE)) || base;
  return !!token;
}
export const hasSession = () => !!token;
export const baseUrl = () => base;

export async function pair(hubUrl: string, code: string, name: string) {
  const u = hubUrl.replace(/\/$/, "");
  if (!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(u)) throw new Error("Adresse du hub invalide");
  const r = await fetch(`${u}/api/mobile/pair`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code, name }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.token) throw new Error(j.error || "Connexion refusée");
  token = j.token; base = u;
  await SecureStore.setItemAsync(K_TOKEN, j.token);
  await SecureStore.setItemAsync(K_BASE, u);
}

export async function logout() {
  token = null;
  await SecureStore.deleteItemAsync(K_TOKEN);
}

export class AuthError extends Error {}

async function req<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!token) throw new AuthError("Non connecté");
  const r = await fetch(base + path, { ...init, headers: { ...(init.headers || {}), authorization: `Bearer ${token}` } });
  if (r.status === 401) { await logout(); throw new AuthError("Ce téléphone n'est plus autorisé"); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || `Erreur ${r.status}`);
  return j as T;
}

export const get = <T,>(path: string) => req<T>(path);
export const op = async <T = unknown,>(name: string, ...args: unknown[]) =>
  (await req<{ result: T }>("/api/mobile/cave/op", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ op: name, args }) })).result;

export async function uploadScan(uri: string) {
  const fd = new FormData();
  fd.append("photo", { uri, name: "etiquette.jpg", type: "image/jpeg" } as unknown as Blob);
  return req<{ ok: boolean; photo: string; lecture: import("./types").Lecture }>("/api/mobile/cave/scan", { method: "POST", body: fd });
}

export const mediaUrl = (name: string) => `${base}/api/mobile/media/${name}`;
export const authHeaders = () => ({ authorization: `Bearer ${token ?? ""}` });

/** Flux temps réel : appelle onChange(tables) à chaque modification côté serveur. */
export function subscribe(onChange: (tables: string[]) => void) {
  if (!token) return () => {};
  const es = new EventSource<"change">(`${base}/api/mobile/events`, { headers: { authorization: `Bearer ${token}` }, pollingInterval: 3000 });
  es.addEventListener("change", (e) => {
    try { onChange(JSON.parse((e as { data: string }).data || "[]")); } catch { onChange([]); }
  });
  return () => { es.removeAllEventListeners(); es.close(); };
}
