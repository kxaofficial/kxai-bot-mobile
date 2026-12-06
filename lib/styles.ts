import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  wrap: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#0b0b12" },
  title: { fontSize: 32, fontWeight: "700", color: "#fff", textAlign: "center", marginBottom: 8 },
  sub: { fontSize: 15, color: "#a1a1b5", textAlign: "center", marginBottom: 28 },
  input: { borderWidth: 1, borderColor: "#2c2c3a", borderRadius: 10, padding: 14, color: "#fff", marginBottom: 12, fontSize: 16 },
  button: { backgroundColor: "#7c5cff", borderRadius: 10, padding: 15, alignItems: "center", marginTop: 6 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  error: { color: "#ff6b6b", marginBottom: 12, textAlign: "center" },
  link: { color: "#a78bfa", textAlign: "center", marginTop: 18 },
});
