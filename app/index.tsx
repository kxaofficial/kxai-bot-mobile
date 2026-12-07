import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";
import { loadSession } from "../lib/session";

export default function Index() {
  const [dest, setDest] = useState<string | null>(null);
  useEffect(() => {
    loadSession()
    .then((sess) => setDest(sess && sess.tokens ? "/(tabs)" : "/login"))
    .catch(() => setDest("/login"));
  }, []);
  if (dest) return <Redirect href={dest as any} />;
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#0b0b12" }}>
      <ActivityIndicator color="#a78bfa" />
    </View>
    );
}
