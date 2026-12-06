import { useState } from "react";
import { View, Text, TextInput, Pressable, ActivityIndicator } from "react-native";
import { router, Link } from "expo-router";
import { login } from "../lib/api";
import { saveSession } from "../lib/session";
import { s } from "../lib/styles";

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
      router.replace("/home");
    } catch (e: any) {
      setError(e.message || "Sign in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={s.wrap}>
      <Text style={s.title}>Kxai bot</Text>
      <Text style={s.sub}>Sign in to your account</Text>
      {error ? <Text style={s.error}>{error}</Text> : null}
      <TextInput style={s.input} placeholder="Email" placeholderTextColor="#777" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Password" placeholderTextColor="#777" secureTextEntry value={password} onChangeText={setPassword} />
      <Pressable style={s.button} onPress={submit} disabled={busy}>
        {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.buttonText}>Sign in</Text>}
      </Pressable>
      <Link href="/signup" style={s.link}>No account? Sign up</Link>
    </View>
  );
}
