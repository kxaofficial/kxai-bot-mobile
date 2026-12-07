import { useCallback, useState } from "react";
import { FlatList, RefreshControl, Text, Pressable, Linking, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { getProjects, projectName, NO_SESSION } from "../../lib/client";
import { SITE_URL } from "../../constants/config";
import { s } from "../../lib/styles";

function fmt(v: any): string {
  return typeof v === "object" ? JSON.stringify(v) : String(v);
}

export default function Projects() {
  const [list, setList] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

const load = useCallback(async () => {
  setError("");
  try {
    const p = await getProjects();
    setList(p.list);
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

if (selected) {
  const keys = Object.keys(selected).filter((k) => selected[k] !== null && selected[k] !== undefined && selected[k] !== "");
  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={s.page}>
        <Pressable style={{ minHeight: 44, justifyContent: "center" }} onPress={() => setSelected(null)}>
          <Text style={{ color: "#a78bfa", fontSize: 16 }}>Back to projects</Text>
        </Pressable>
        <Text style={s.h1}>{projectName(selected)}</Text>
        {keys.map((k) => (
      <View key={k}>
        <Text style={s.label}>{k}</Text>
        <Text style={s.value}>{fmt(selected[k])}</Text>
      </View>
      ))}
        <Pressable style={s.button} onPress={() => Linking.openURL(SITE_URL)}>
          <Text style={s.buttonText}>Open kxaibot.com</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
    );
}

return (
  <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
    <FlatList
      data={list}
      keyExtractor={(p, i) => String(p.id || i)}
      contentContainerStyle={s.page}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#a78bfa" />}
      ListHeaderComponent={
        <View>
        <Text style={s.h1}>Projects</Text>
          {error ? <Text style={s.error}>{error}</Text> : null}
        </View>
      }
      ListEmptyComponent={<Text style={s.muted}>No projects yet.</Text>}
      renderItem={({ item }) => (
        <Pressable style={s.card} onPress={() => setSelected(item)}>
        <Text style={s.cardTitle}>{projectName(item)}</Text>
          {item.description ? <Text style={s.cardSub} numberOfLines={2}>{String(item.description)}</Text> : null}
        </Pressable>
        )}
      />
  </SafeAreaView>
  );
}
