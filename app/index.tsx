import React, { useMemo, useState } from "react";
import {
  View, Text, StyleSheet, TextInput, Pressable, FlatList, StatusBar,
} from "react-native";
import { router } from "expo-router";

type Chat = { id: string; name: string; message: string; time: string; unread?: number; online?: boolean };

const chats: Chat[] = [
  { id: "1", name: "ECHAT Support", message: "Welcome to ECHAT!", time: "14:32", unread: 1, online: true },
  { id: "2", name: "Design Team", message: "The new interface looks great.", time: "13:10", online: true },
  { id: "3", name: "Alex Morgan", message: "See you later!", time: "Yesterday" },
  { id: "4", name: "Project Group", message: "You: I will check it.", time: "Mon" },
];

export default function HomeScreen() {
  const [dark, setDark] = useState(true);
  const [search, setSearch] = useState("");
  const c = useMemo(() => ({
    bg: dark ? "#0B0B0D" : "#F5F5F7",
    panel: dark ? "#17171B" : "#FFFFFF",
    text: dark ? "#FFFFFF" : "#111114",
    muted: dark ? "#92929B" : "#777780",
    line: dark ? "#292930" : "#E7E7EB",
    accent: "#6C63FF",
  }), [dark]);

  const filtered = chats.filter(x => x.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <View style={[s.screen, { backgroundColor: c.bg }]}>
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      <View style={s.header}>
        <View>
          <Text style={[s.eyebrow, { color: c.muted }]}>MESSAGES</Text>
          <Text style={[s.logo, { color: c.text }]}>ECHAT<Text style={{ color: c.accent }}>.</Text></Text>
        </View>
        <Pressable onPress={() => setDark(!dark)} style={[s.themeButton, { backgroundColor: c.panel, borderColor: c.line }]}>
          <Text style={{ color: c.text, fontSize: 17 }}>{dark ? "☀" : "☾"}</Text>
        </Pressable>
      </View>

      <View style={[s.searchBox, { backgroundColor: c.panel, borderColor: c.line }]}>
        <Text style={{ color: c.muted, fontSize: 17, marginRight: 9 }}>⌕</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search conversations"
          placeholderTextColor={c.muted}
          style={[s.searchInput, { color: c.text }]}
        />
      </View>

      <View style={s.sectionRow}>
        <Text style={[s.sectionTitle, { color: c.text }]}>Recent chats</Text>
        <Text style={{ color: c.accent, fontWeight: "700" }}>See all</Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={<Text style={{ color: c.muted, textAlign: "center", marginTop: 32 }}>No conversations found</Text>}
        renderItem={({ item }) => (
          <Pressable style={[s.chatRow, { borderBottomColor: c.line }]} onPress={() => router.push({ pathname: "/chat", params: { name: item.name } })}>
            <View style={[s.avatar, { backgroundColor: item.id === "1" ? "#6C63FF" : dark ? "#303039" : "#E5E5ED" }]}>
              <Text style={s.avatarText}>{item.name.slice(0, 1).toUpperCase()}</Text>
              {item.online && <View style={s.onlineDot} />}
            </View>
            <View style={{ flex: 1 }}>
              <View style={s.chatTop}>
                <Text style={[s.chatName, { color: c.text }]}>{item.name}</Text>
                <Text style={[s.chatTime, { color: c.muted }]}>{item.time}</Text>
              </View>
              <View style={s.chatBottom}>
                <Text numberOfLines={1} style={[s.chatMessage, { color: c.muted }]}>{item.message}</Text>
                {!!item.unread && <View style={s.unread}><Text style={s.unreadText}>{item.unread}</Text></View>}
              </View>
            </View>
          </Pressable>
        )}
      />

      <View style={[s.bottomBar, { backgroundColor: c.panel, borderColor: c.line }]}>
        <Text style={[s.bottomActive, { color: c.accent }]}>●  Chats</Text>
        <Pressable onPress={() => router.push("/profile")}><Text style={{ color: c.muted }}>○  Profile</Text></Pressable>
        <Pressable onPress={() => router.push("/login")}><Text style={{ color: c.muted }}>↗  Sign in</Text></Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, paddingTop: 58, paddingHorizontal: 22 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 25 },
  eyebrow: { fontSize: 10, letterSpacing: 3, fontWeight: "800", marginBottom: 4 },
  logo: { fontSize: 31, fontWeight: "900", letterSpacing: -1.2 },
  themeButton: { width: 43, height: 43, borderRadius: 15, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  searchBox: { height: 51, borderRadius: 15, borderWidth: 1, flexDirection: "row", alignItems: "center", paddingHorizontal: 15, marginBottom: 28 },
  searchInput: { flex: 1, fontSize: 14 },
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: "800" },
  chatRow: { flexDirection: "row", alignItems: "center", paddingVertical: 16, borderBottomWidth: 1, gap: 13 },
  avatar: { width: 49, height: 49, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#FFFFFF", fontSize: 19, fontWeight: "800" },
  onlineDot: { position: "absolute", width: 11, height: 11, borderRadius: 6, backgroundColor: "#30C985", right: -1, bottom: 0, borderWidth: 2, borderColor: "#0B0B0D" },
  chatTop: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  chatName: { fontWeight: "700", fontSize: 14 },
  chatTime: { fontSize: 11 },
  chatBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  chatMessage: { fontSize: 12, flex: 1, marginRight: 8 },
  unread: { backgroundColor: "#6C63FF", minWidth: 19, height: 19, borderRadius: 10, alignItems: "center", justifyContent: "center", paddingHorizontal: 5 },
  unreadText: { color: "#FFFFFF", fontSize: 10, fontWeight: "800" },
  bottomBar: { height: 62, borderRadius: 18, borderWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-around", marginBottom: 15 },
  bottomActive: { fontWeight: "800", fontSize: 12 },
});
