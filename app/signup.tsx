import { useState } from "react";
import { Text, TextInput, Pressable, ActivityIndicator, View, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Link } from "expo-router";
import { register } from "../lib/api";
import { saveSession } from "../lib/session";
import { s } from "../lib/styles";
import Brand from "../components/Brand";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

async function submit() {
  setError("");
  if (!name || !email || !password) return setError("Fill in every field.");
  if (password !== confirm) return setError("Passwords do not match.");
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password))
    return setError("Password needs 8+ characters with a capital letter, a small letter and a number.");
  setBusy(true);
  try {
    const data = await register(name.trim(), email.trim(), password);
    if (data.pending) {
      setError(data.message || "Your account is waiting for approval.");
      return;
    }
    await saveSession({ user: data.user, tokens: data.tokens });
    router.replace("/(tabs)");
  } catch (e: any) {
    setError(e.message || "Sign up failed.");
  } finally {
    setBusy(false);
  }
}

return (
  <SafeAreaView style={s.safe}>
    <KeyboardAvoidingView style={s.wrap} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false}>
        <View style={s.box}>
          <Brand subtitle="Create your account" />
          {error ? <Text style={s.error}>{error}</Text> : null}
          <TextInput style={s.input} placeholder="Name" placeholderTextColor="#777" value={name} onChangeText={setName} />
          <TextInput style={s.input} placeholder="Email" placeholderTextColor="#777" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <TextInput style={s.input} placeholder="Password" placeholderTextColor="#777" secureTextEntry value={password} onChangeText={setPassword} />
          <TextInput style={s.input} placeholder="Confirm password" placeholderTextColor="#777" secureTextEntry value={confirm} onChangeText={setConfirm} />
          <Pressable style={s.button} onPress={submit} disabled={busy}>
            {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.buttonText}>Sign up</Text>}
          </Pressable>
          <Link href="/login" style={s.link}>Already have an account? Sign in</Link>
          <Text style={s.support}>Need help? kxa.official.support@gmail.com</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
  );
}
