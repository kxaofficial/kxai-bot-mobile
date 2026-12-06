import { View, Text, Pressable, SafeAreaView } from "react-native";
import { router } from "expo-router";
import SiteView from "../components/SiteView";
import { SITE_URL } from "../constants/config";
import { loadSession, clearSession } from "../lib/session";
import { logout } from "../lib/api";

export default function Home() {
  async function signOut() {
    const sess = await loadSession();
    await logout(sess?.tokens?.refreshToken);
    await clearSession();
    router.replace("/login");
  }
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0b0b12" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 12 }}>
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>Kxai bot</Text>
          <Pressable onPress={signOut}><Text style={{ color: "#a78bfa", fontSize: 15 }}>Sign out</Text></Pressable>
        </View>
        <View style={{ flex: 1 }}><SiteView url={SITE_URL} /></View>
      </SafeAreaView>
    );
}
