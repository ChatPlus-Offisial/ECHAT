import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function ProfileScreen() {
  return (
    <View style={s.page}>
      <Pressable onPress={() => router.back()}><Text style={s.back}>‹  Back</Text></Pressable>
      <View style={s.avatar}><Text style={s.avatarText}>E</Text></View>
      <Text style={s.title}>Your profile</Text>
      <Text style={s.sub}>Profile settings will be added in a later stage.</Text>
      <Pressable style={s.button} onPress={() => router.push("/login")}><Text style={s.buttonText}>Sign in / Create account</Text></Pressable>
    </View>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#0B0B0D", padding: 24, paddingTop: 60, alignItems: "center" },
  back: { color: "#A4A4AD", fontSize: 15, alignSelf: "flex-start", width: "100%", marginBottom: 70 },
  avatar: { width: 90, height: 90, borderRadius: 30, backgroundColor: "#6C63FF", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#FFFFFF", fontSize: 38, fontWeight: "900" },
  title: { color: "#FFFFFF", fontSize: 25, fontWeight: "800", marginTop: 22 },
  sub: { color: "#92929B", textAlign: "center", marginTop: 9, lineHeight: 21 },
  button: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 16, width: "100%", alignItems: "center", marginTop: 35 },
  buttonText: { color: "#111114", fontWeight: "800" },
});
