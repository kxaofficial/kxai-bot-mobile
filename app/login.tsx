import { useState } from "react";
import { Text, TextInput, Pressable, ActivityIndicator, View, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Link } from "expo-router";
import { login } from "../lib/api";
import { saveSession } from "../lib/session";
import { s } from "../lib/styles";
import Brand from "../components/Brand";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

async function submit() {
  setError("");
  if (!email || !password) return setError("Enter your email and password.");
  setBusy(true);
  try {
    const data = await login(email.trim(), password);
    if (!data.tokens) throw new Error("This account uses two-step sign-in. Please sign in on the website.");
    await saveSession({ user: data.user, tokens: data.tokens });
    router.replace("/(tabs)");
  } catch (e: any) {
    setError(e.message || "Sign in failed.");
  } finally {
    setBusy(false);
  }
}

return (
  <SafeAreaView style={s.safe}>
    <KeyboardAvoidingView style={s.wrap} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false}>
        <View style={s.box}>
          <Brand subtitle="Sign in to your account" />
          {error ? <Text style={s.error}>{error}</Text> : null}
          <TextInput style={s.input} placeholder="Email" placeholderTextColor="#777" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <TextInput style={s.input} placeholder="Password" placeholderTextColor="#777" secureTextEntry value={password} onChangeText={setPassword} />
          <Pressable style={s.button} onPress={submit} disabled={busy}>
            {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.buttonText}>Sign in</Text>}
          </Pressable>
          <Link href="/signup" style={s.link}>No account? Sign up</Link>
          <Text style={s.support}>Need help? kxa.official.support@gmail.com</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
  );
}
