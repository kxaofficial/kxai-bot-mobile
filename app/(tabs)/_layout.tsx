import { useEffect } from "react";
import { Text } from "react-native";
import { Tabs, router } from "expo-router";
import { loadSession } from "../../lib/session";

const icon = (e: string) => ({ focused }: { focused: boolean }) => (
  <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{e}</Text>
  );

export default function TabsLayout() {
  useEffect(() => {
    loadSession().then((sess) => {
      if (!sess || !sess.tokens) router.replace("/login");
    });
  }, []);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#a78bfa",
        tabBarInactiveTintColor: "#8a8aa0",
        tabBarStyle: { backgroundColor: "#11111a", borderTopColor: "#2c2c3a", minHeight: 56 },
        tabBarLabelStyle: { fontSize: 12, paddingBottom: 4 },
        sceneContainerStyle: { backgroundColor: "#0b0b12" },
      }}
      >
    <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: icon("🏠") }} />
    <Tabs.Screen name="projects" options={{ title: "Projects", tabBarIcon: icon("📁") }} />
    <Tabs.Screen name="settings" options={{ title: "Settings", tabBarIcon: icon("⚙️") }} />
    </Tabs>
    );
}
</Tabs>
