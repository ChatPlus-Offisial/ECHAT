import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, StatusBar } from "react-native";
import { router } from "expo-router";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <View style={s.page}>
      <StatusBar barStyle="light-content" />
      <Pressable onPress={() => router.back()}><Text style={s.back}>‹  Back</Text></Pressable>
      <Text style={s.logo}>ECHAT<Text style={{ color: "#6C63FF" }}>.</Text></Text>
      <Text style={s.title}>Welcome back</Text>
      <Text style={s.sub}>Sign in to continue your conversations.</Text>
      <Text style={s.label}>EMAIL</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="name@example.com" placeholderTextColor="#777780" autoCapitalize="none" keyboardType="email-address" style={s.input} />
      <Text style={s.label}>PASSWORD</Text>
      <TextInput value={password} onChangeText={setPassword} placeholder="Enter your password" placeholderTextColor="#777780" secureTextEntry style={s.input} />
      <Pressable style={s.primary} onPress={() => alert("Authentication will be connected in the next stage.")}><Text style={s.primaryText}>Sign in</Text></Pressable>
      <Pressable onPress={() => router.push("/register")}><Text style={s.link}>New to ECHAT? <Text style={{ color: "#FFFFFF", fontWeight: "800" }}>Create account</Text></Text></Pressable>
      <Text style={s.note}>Demo screen · No account is created yet</Text>
    </View>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#0B0B0D", padding: 25, paddingTop: 60 },
  back: { color: "#A4A4AD", fontSize: 15, marginBottom: 55 },
  logo: { color: "#FFFFFF", fontSize: 30, fontWeight: "900", marginBottom: 38 },
  title: { color: "#FFFFFF", fontSize: 27, fontWeight: "800", marginBottom: 8 },
  sub: { color: "#92929B", fontSize: 14, marginBottom: 35 },
  label: { color: "#A4A4AD", fontSize: 10, letterSpacing: 2, fontWeight: "800", marginBottom: 9, marginTop: 13 },
  input: { height: 53, borderRadius: 14, borderWidth: 1, borderColor: "#292930", backgroundColor: "#17171B", paddingHorizontal: 15, color: "#FFFFFF" },
  primary: { height: 54, borderRadius: 15, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", marginTop: 28 },
  primaryText: { color: "#111114", fontSize: 15, fontWeight: "800" },
  link: { color: "#92929B", textAlign: "center", marginTop: 25, fontSize: 13 },
  note: { color: "#686871", textAlign: "center", marginTop: "auto", marginBottom: 18, fontSize: 11 },
});
