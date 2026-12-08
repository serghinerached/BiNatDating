import { useSignIn } from "@clerk/clerk-expo";
import { View, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function VerifyCodeScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const [code, setCode] = useState("");
  const router = useRouter();

  const verifyCode = async () => {
    if (!isLoaded) return;

    try {
      const result = await signIn.attemptSecondFactor({
        strategy: "email_code",
        code,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
      }
    } catch (err) {
      Alert.alert("Error", "Invalid code");
      console.error(err);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Enter the code sent to your email</Text>

      <TextInput
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        placeholder="123456"
        style={{ borderWidth: 1, padding: 10, marginVertical: 20 }}
      />

      <TouchableOpacity onPress={verifyCode}>
        <Text>Verify</Text>
      </TouchableOpacity>
    </View>
  );
}
