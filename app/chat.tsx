import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, FlatList } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

export default function ChatScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [message, setMessage] = useState("");
  const [items, setItems] = useState<string[]>(["Welcome to the ECHAT demo conversation."]);
  const send = () => {
    const value = message.trim();
    if (!value) return;
    setItems(old => [...old, value]);
    setMessage("");
  };
  return (
    <View style={s.page}>
      <View style={s.header}>
        <Pressable onPress={() => router.back()}><Text style={s.back}>‹</Text></Pressable>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{name || "Conversation"}</Text>
          <Text style={s.status}>Demo conversation</Text>
        </View>
      </View>
      <FlatList data={items} keyExtractor={(_, i) => String(i)} contentContainerStyle={{ paddingVertical: 20, gap: 12 }} renderItem={({ item }) => <View style={s.bubble}><Text style={s.message}>{item}</Text></View>} />
      <View style={s.composer}>
        <TextInput value={message} onChangeText={setMessage} placeholder="Write a message..." placeholderTextColor="#777780" style={s.input} />
        <Pressable onPress={send} style={s.send}><Text style={s.sendText}>➤</Text></Pressable>
      </View>
      <Text style={s.note}>Local demo only · Messages are not sent to other users</Text>
    </View>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#0B0B0D", paddingTop: 55, paddingHorizontal: 18 },
  header: { flexDirection: "row", alignItems: "center", gap: 14, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: "#292930" },
  back: { color: "#FFFFFF", fontSize: 32, paddingHorizontal: 5 },
  name: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  status: { color: "#92929B", fontSize: 11, marginTop: 3 },
  bubble: { alignSelf: "flex-end", backgroundColor: "#6C63FF", borderRadius: 16, borderBottomRightRadius: 5, padding: 12, maxWidth: "85%" },
  message: { color: "#FFFFFF", fontSize: 14 },
  composer: { flexDirection: "row", gap: 9, paddingVertical: 10 },
  input: { flex: 1, height: 48, borderRadius: 15, backgroundColor: "#17171B", borderWidth: 1, borderColor: "#292930", paddingHorizontal: 14, color: "#FFFFFF" },
  send: { width: 48, height: 48, borderRadius: 15, backgroundColor: "#6C63FF", alignItems: "center", justifyContent: "center" },
  sendText: { color: "#FFFFFF", fontSize: 18 },
  note: { color: "#686871", fontSize: 10, textAlign: "center", paddingBottom: 14 },
});
