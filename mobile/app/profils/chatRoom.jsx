import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";

const ChatRoomScreen = () => {
  const router = useRouter();
  const { image, name, receiverId, senderId } = useLocalSearchParams();

  console.log("---chatRoom---", name, receiverId, senderId);

  const [messages, setMessages] = useState([]);
  const [texte, setTexte] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);

  //-------------------------------------------

  const loadMessages = async () => {
    try {
      const response = await fetch(`${API_URL}/messages/${senderId}/${receiverId}`);
      if (!response.ok) throw new Error("Echec chargement messages");
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.log("Erreur loadMessages :", error.message);
    }
  };

  // chargement au départ, puis toutes les 4 secondes pour recevoir les nouveaux messages
  useEffect(() => {
    if (!senderId || !receiverId) return;
    loadMessages();
    const timer = setInterval(loadMessages, 4000);
    return () => clearInterval(timer); // arrêt quand on quitte l'écran
  }, [senderId, receiverId]);

  //-------------------------------------------

  const envoyer = async () => {
    const content = texte.trim();
    if (!content || sending) return;

    try {
      setSending(true);
      const response = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: Number(senderId),
          receiverId: Number(receiverId),
          content,
        }),
      });
      
      if (!response.ok) {
        const texteErreur = await response.text();
        console.log("POST status :", response.status, texteErreur);
        throw new Error("Echec envoi");
      }

      const message = await response.json();
      setMessages((prev) => [...prev, message]); // affichage immédiat
      setTexte("");
    } catch (error) {
      console.log("Erreur envoi :", error.message);
      Alert.alert("Erreur", "Impossible d'envoyer le message.");
    } finally {
      setSending(false);
    }
  };

  //-------------------------------------------

  const renderMessage = ({ item }) => {
    const isMine = String(item.senderId) === String(senderId);
    const heure = new Date(item.createdAt).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <View style={{ alignItems: isMine ? "flex-end" : "flex-start", marginVertical: 4, marginHorizontal: 10 }}>
        <View
          style={{
            maxWidth: "80%",
            padding: 10,
            borderRadius: 16,
            backgroundColor: isMine ? "#673AB7" : "white",
            borderWidth: isMine ? 0 : 1,
            borderColor: "#ddd",
          }}
        >
          <Text style={{ fontSize: 16, color: isMine ? "white" : "black" }}>{item.content}</Text>
          <Text style={{ fontSize: 11, marginTop: 3, alignSelf: "flex-end", color: isMine ? "#E1D5F5" : "gray" }}>
            {heure}
          </Text>
        </View>
      </View>
    );
  };

  //*******************************************

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#F3E5F5" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* ENTETE */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          padding: 10,
          backgroundColor: "white",
          borderBottomWidth: 1,
          borderBottomColor: "#ddd",
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="black" />
        </TouchableOpacity>
        {image ? (
          <Image
            source={{ uri: String(image) }}
            style={{ width: 44, height: 44, borderRadius: 22 }}
            contentFit="cover"
          />
        ) : null}
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>{name}</Text>
      </View>

      {/* MESSAGES */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderMessage}
        contentContainerStyle={{ paddingVertical: 10 }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 30, color: "gray" }}>
            Aucun message. Dis bonjour à {name} !
          </Text>
        }
      />

      {/* SAISIE */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          gap: 8,
          padding: 8,
          backgroundColor: "white",
          borderTopWidth: 1,
          borderTopColor: "#ddd",
        }}
      >
        <TextInput
          value={texte}
          onChangeText={setTexte}
          placeholder="Ton message..."
          multiline
          maxLength={1000}
          style={{
            flex: 1,
            maxHeight: 100,
            borderWidth: 1,
            borderColor: "#673AB7",
            borderRadius: 20,
            paddingHorizontal: 14,
            paddingVertical: 8,
            fontSize: 16,
            color: COLORS.black,
          }}
        />
        <TouchableOpacity
          onPress={envoyer}
          disabled={sending || !texte.trim()}
          style={{
            backgroundColor: "#673AB7",
            padding: 10,
            borderRadius: 22,
            opacity: sending || !texte.trim() ? 0.5 : 1,
          }}
        >
          <Ionicons name="send" size={22} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatRoomScreen;