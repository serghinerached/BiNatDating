import SafeScreen from "@/components/SafeScreen";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";
import { MyProfilProvider } from "../context/MyProfilContext";

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <MyProfilProvider>
        <SafeScreen>
          <Stack screenOptions={{ headerShown: false }} />
        </SafeScreen>
      </MyProfilProvider>
    </ClerkProvider>
  );
}