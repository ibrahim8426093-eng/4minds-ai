import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Image, KeyboardAvoidingView, Platform, Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { StatusBar } from "expo-status-bar";

const PURPLE = "#8B5CF6";
const initialMessages = [
  { id: "1", role: "assistant", text: "Namaste! Main 4MINDS AI hoon. Aap mujhse Hindi ya English mein baat kar sakte hain." }
];

export default function App() {
  const [tab, setTab] = useState("Chat");
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [photo, setPhoto] = useState(null);
  const [prompt, setPrompt] = useState("");

  async function choosePhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Photo upload karne ke liye gallery permission allow karein.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"], quality: 0.85
    });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  }

  function sendMessage() {
    const text = draft.trim();
    if (!text && !photo) return;
    const userText = text || "Maine ek photo upload ki hai.";
    setMessages(old => [
      ...old,
      { id: String(Date.now()), role: "user", text: userText, image: photo },
      { id: String(Date.now() + 1), role: "assistant", text: "Aapka message app mein save ho gaya hai. Live AI jawab ke liye agle step mein secure AI backend connect karenge." }
    ]);
    setDraft("");
    setPhoto(null);
  }

  function clearChat() {
    setMessages(initialMessages);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>✦ 4MINDS AI</Text>
          <Text style={styles.tagline}>Think Smarter. Create More.</Text>
        </View>
        <TouchableOpacity onPress={clearChat} style={styles.newChat}>
          <Text style={styles.newChatText}>New chat</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        {["Chat", "Image Studio", "Search", "Profile"].map(item => (
          <TouchableOpacity key={item} onPress={() => setTab(item)}
            style={[styles.tab, tab === item && styles.activeTab]}>
            <Text style={[styles.tabText, tab === item && styles.activeTabText]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === "Chat" && (
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <ScrollView style={styles.messages} contentContainerStyle={styles.messageContent}>
            {messages.map(m => (
              <View key={m.id} style={[styles.bubble, m.role === "user" ? styles.userBubble : styles.aiBubble]}>
                <Text style={styles.role}>{m.role === "user" ? "You" : "4MINDS AI"}</Text>
                <Text style={styles.messageText}>{m.text}</Text>
                {m.image && <Image source={{ uri: m.image }} style={styles.preview} />}
              </View>
            ))}
          </ScrollView>
          {photo && (
            <View style={styles.selectedPhotoRow}>
              <Image source={{ uri: photo }} style={styles.smallPreview} />
              <Text style={styles.selectedText}>Photo selected</Text>
              <TouchableOpacity onPress={() => setPhoto(null)}><Text style={styles.remove}>Remove</Text></TouchableOpacity>
            </View>
          )}
          <View style={styles.composer}>
            <TouchableOpacity onPress={choosePhoto} style={styles.plus}><Text style={styles.plusText}>＋</Text></TouchableOpacity>
            <TextInput value={draft} onChangeText={setDraft} placeholder="Message 4MINDS AI..."
              placeholderTextColor="#9292A8" style={styles.input} multiline />
            <TouchableOpacity onPress={sendMessage} style={styles.send}><Text style={styles.sendText}>➤</Text></TouchableOpacity>
          </View>
          <Text style={styles.disclaimer}>AI replies will work after a secure AI service is connected.</Text>
        </KeyboardAvoidingView>
      )}

      {tab === "Image Studio" && (
        <ScrollView contentContainerStyle={styles.page}>
          <Text style={styles.pageTitle}>Image Studio</Text>
          <Text style={styles.body}>Photo upload aur image-generation tools yahan honge.</Text>
          <TouchableOpacity style={styles.outlineButton} onPress={choosePhoto}><Text style={styles.buttonText}>＋ Choose a photo</Text></TouchableOpacity>
          {photo && <Image source={{ uri: photo }} style={styles.largePreview} />}
          <TextInput value={prompt} onChangeText={setPrompt} placeholder="Describe the image you want..."
            placeholderTextColor="#9292A8" style={styles.promptInput} multiline />
          <TouchableOpacity style={styles.primaryButton} onPress={() => Alert.alert("Next step", "Image generation ke liye secure image API connect karni hogi.")}>
            <Text style={styles.buttonText}>Generate image (setup required)</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {tab === "Search" && (
        <View style={styles.page}>
          <Text style={styles.pageTitle}>Web Search</Text>
          <Text style={styles.body}>Live internet search ko agle step mein server-side search provider se connect karenge. API keys app ke andar nahi rakhenge.</Text>
          <TextInput placeholder="Search the web..." placeholderTextColor="#9292A8" style={styles.promptInput} />
          <TouchableOpacity style={styles.primaryButton} onPress={() => Alert.alert("Setup required", "Live search abhi connect nahi hai.")}>
            <Text style={styles.buttonText}>Search (setup required)</Text>
          </TouchableOpacity>
        </View>
      )}

      {tab === "Profile" && (
        <ScrollView contentContainerStyle={styles.page}>
          <Text style={styles.pageTitle}>4MINDS AI</Text>
          <Text style={styles.body}>Think Smarter. Create More.</Text>
          <View style={styles.infoCard}><Text style={styles.cardTitle}>About Us</Text><Text style={styles.body}>4 friends ka idea — ek helpful AI platform banana.</Text></View>
          <View style={styles.infoCard}><Text style={styles.cardTitle}>Founder & CEO</Text><Text style={styles.body}>Ibrahim</Text></View>
          <View style={styles.infoCard}><Text style={styles.cardTitle}>Help & Support</Text><Text style={styles.body}>ibrahim8426093@gmail.com</Text></View>
          <Text style={styles.footer}>© 2026 4MINDS AI</Text>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#090914" },
  flex: { flex: 1 },
  header: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { color: "#FFFFFF", fontSize: 22, fontWeight: "800", letterSpacing: 0.5 },
  tagline: { color: "#AAA4C5", fontSize: 11, marginTop: 3 },
  newChat: { backgroundColor: "#21183B", paddingVertical: 9, paddingHorizontal: 12, borderRadius: 12 },
  newChatText: { color: "#D9CCFF", fontWeight: "600", fontSize: 12 },
  tabs: { flexDirection: "row", paddingHorizontal: 8, paddingBottom: 10, gap: 5 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: "center", backgroundColor: "#141421" },
  activeTab: { backgroundColor: "#5B35B5" },
  tabText: { color: "#AAA8B8", fontSize: 11, fontWeight: "600" },
  activeTabText: { color: "#FFFFFF" },
  messages: { flex: 1 },
  messageContent: { padding: 14, gap: 12 },
  bubble: { maxWidth: "88%", padding: 13, borderRadius: 16 },
  aiBubble: { alignSelf: "flex-start", backgroundColor: "#171725", borderBottomLeftRadius: 5 },
  userBubble: { alignSelf: "flex-end", backgroundColor: "#39236D", borderBottomRightRadius: 5 },
  role: { color: "#BBA5FF", fontSize: 10, fontWeight: "800", marginBottom: 5 },
  messageText: { color: "#F4F1FF", fontSize: 14, lineHeight: 21 },
  preview: { width: 190, height: 190, borderRadius: 12, marginTop: 8 },
  composer: { flexDirection: "row", alignItems: "center", marginHorizontal: 12, marginBottom: 5, padding: 7, borderRadius: 18, backgroundColor: "#171725", borderWidth: 1, borderColor: "#30264B" },
  plus: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#29213D", alignItems: "center", justifyContent: "center" },
  plusText: { color: "#D6C5FF", fontSize: 23 },
  input: { flex: 1, color: "#FFFFFF", paddingHorizontal: 10, maxHeight: 90, fontSize: 14 },
  send: { width: 38, height: 38, borderRadius: 19, backgroundColor: PURPLE, alignItems: "center", justifyContent: "center" },
  sendText: { color: "#FFFFFF", fontSize: 19 },
  disclaimer: { color: "#77758A", fontSize: 9, textAlign: "center", paddingBottom: 7 },
  page: { padding: 18, gap: 14 },
  pageTitle: { color: "#FFFFFF", fontSize: 24, fontWeight: "800" },
  body: { color: "#C4C0D2", fontSize: 14, lineHeight: 21 },
  outlineButton: { borderWidth: 1, borderColor: PURPLE, padding: 13, borderRadius: 12, alignItems: "center" },
  primaryButton: { backgroundColor: PURPLE, padding: 14, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontWeight: "700" },
  promptInput: { backgroundColor: "#171725", color: "#FFFFFF", padding: 14, borderRadius: 12, minHeight: 54, borderWidth: 1, borderColor: "#30264B" },
  largePreview: { width: "100%", height: 260, borderRadius: 14, resizeMode: "contain", backgroundColor: "#171725" },
  selectedPhotoRow: { flexDirection: "row", alignItems: "center", gap: 9, paddingHorizontal: 14, paddingBottom: 8 },
  smallPreview: { width: 34, height: 34, borderRadius: 7 },
  selectedText: { color: "#C4C0D2", flex: 1, fontSize: 12 },
  remove: { color: "#FCA5A5", fontSize: 12 },
  infoCard: { backgroundColor: "#171725", padding: 15, borderRadius: 13, gap: 6 },
  cardTitle: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  footer: { color: "#77758A", textAlign: "center", marginTop: 15, fontSize: 11 }
});
