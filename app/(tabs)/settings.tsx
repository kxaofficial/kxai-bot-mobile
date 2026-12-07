import { useCallback, useState } from "react";
import { ScrollView, Text, Pressable, Alert, Linking, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { loadSession, clearSession } from "../../lib/session";
import { logout } from "../../lib/api";
import { SITE_URL } from "../../constants/config";
import { s } from "../../lib/styles";
import appJson from "../../app.json";

export default function Settings() {
  const [user, setUser] = useState<any>(null);

useFocusEffect(
  useCallback(() => {
    loadSession().then((sess) => setUser(sess ? sess.user : null));
  }, [])
  );

async function doSignOut() {
  const sess = await loadSession();
  await logout(sess && sess.tokens ? sess.tokens.refreshToken : undefined);
  await clearSession();
  router.replace("/login");
}

function signOut() {
  Alert.alert("Sign out", "Do you want to sign out?", [
    { text: "Cancel", style: "cancel" },
    { text: "Sign out", style: "destructive", onPress: doSignOut },
    ]);
}

return (
  <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
    <ScrollView contentContainerStyle={s.page}>
      <Text style={s.h1}>Settings</Text>
      <Text style={s.label}>Name</Text>
      <Text style={s.value}>{user ? user.name || user.displayName || "-" : "-"}</Text>
      <Text style={s.label}>Email</Text>
      <Text style={s.value}>{user ? user.email : "-"}</Text>
      <Text style={s.label}>Website</Text>
      <Pressable style={{ minHeight: 44, justifyContent: "center" }} onPress={() => Linking.openURL(SITE_URL)}>
        <Text style={{ color: "#a78bfa", fontSize: 16 }}>kxaibot.com</Text>
      </Pressable>
      <Text style={s.label}>Support email</Text>
      <Text style={s.value}>kxa.official.support@gmail.com</Text>
      <Text style={s.label}>App version</Text>
      <Text style={s.value}>{appJson.expo.version}</Text>
      <Pressable style={[s.button, { marginTop: 28 }]} onPress={signOut}>
        <Text style={s.buttonText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  </SafeAreaView>
  );
}
