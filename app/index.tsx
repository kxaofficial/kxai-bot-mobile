import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";
import { loadSession, saveSession, clearSession } from "../lib/session";
import { me, refresh } from "../lib/api";

export default function Index() {
  const [dest, setDest] = useState<string | null>(null);
  useEffect(() => {
    (async () => {
      try {
        const s = await loadSession();
        if (!s || !s.tokens) return setDest("/login");
        if (await me(s.tokens.accessToken)) return setDest("/home");
        const r = await refresh(s.tokens.refreshToken);
        await saveSession({ user: r.user, tokens: r.tokens });
        setDest("/home");
      } catch {
        await clearSession();
        setDest("/login");
      }
    })();
  }, []);
  if (dest) return <Redirect href={dest as any} />;
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator />
    </View>
  );
}
