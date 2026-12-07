import { useCallback, useState } from "react";
import { ScrollView, RefreshControl, Text, Pressable, Linking, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { loadSession } from "../../lib/session";
import { getUser, getProjects, projectName, NO_SESSION } from "../../lib/client";
import { SITE_URL } from "../../constants/config";
import { s } from "../../lib/styles";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

const load = useCallback(async () => {
  setError("");
  try {
    const sess = await loadSession();
    if (sess && sess.user) setUser(sess.user);
    const u = await getUser();
    if (u) setUser(u);
    const p = await getProjects();
    setProjects(p.list.slice(0, 5));
    setTotal(p.total);
  } catch (e: any) {
    if (e.message === NO_SESSION) router.replace("/login");
    else setError(e.message || "Could not load.");
  }
}, []);

useFocusEffect(
  useCallback(() => {
    load();
  }, [load])
  );

async function onRefresh() {
  setRefreshing(true);
  await load();
  setRefreshing(false);
}

const name = user ? user.name || user.displayName || user.email : "";

return (
  <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
    <ScrollView contentContainerStyle={s.page} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#a78bfa" />}>
      <Text style={s.h1}>{name ? "Hello, " + name : "Hello"}</Text>
      <Text style={s.muted}>{total === 1 ? "1 project" : total + " projects"}</Text>
      {error ? <Text style={s.error}>{error}</Text> : null}
      <Text style={s.h2}>Newest projects</Text>
      {projects.length === 0 ? <Text style={s.muted}>No projects yet.</Text> : null}
      {projects.map((p, i) => (
    <View key={String(p.id || i)} style={s.card}>
      <Text style={s.cardTitle}>{projectName(p)}</Text>
    </View>
    ))}
      <Pressable style={s.button} onPress={() => router.push("/(tabs)/projects")}>
        <Text style={s.buttonText}>See all projects</Text>
      </Pressable>
      <Pressable style={s.buttonAlt} onPress={() => Linking.openURL(SITE_URL)}>
        <Text style={s.buttonText}>Open kxaibot.com</Text>
      </Pressable>
    </ScrollView>
  </SafeAreaView>
  );
}
