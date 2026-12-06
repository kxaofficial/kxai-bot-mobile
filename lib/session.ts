import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const KEY = "kxai_session";

export async function saveSession(value: object) {
  const s = JSON.stringify(value);
  if (Platform.OS === "web") localStorage.setItem(KEY, s);
  else await SecureStore.setItemAsync(KEY, s);
}

export async function loadSession(): Promise<any> {
  const s = Platform.OS === "web" ? localStorage.getItem(KEY) : await SecureStore.getItemAsync(KEY);
  return s ? JSON.parse(s) : null;
}

export async function clearSession() {
  if (Platform.OS === "web") localStorage.removeItem(KEY);
  else await SecureStore.deleteItemAsync(KEY);
}
