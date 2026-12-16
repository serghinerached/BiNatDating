/*
import { Slot } from "expo-router";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import SafeScreen from "@/components/SafeScreen";

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <SafeScreen>
        <Slot />
      </SafeScreen>
    </ClerkProvider>
  );
}
*/

import SafeScreen from "@/components/SafeScreen";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
 //   <ClerkProvider tokenCache={tokenCache}> 
      <ClerkProvider tokenCache={tokenCache}
        publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "pk_test_bGl2ZS1iZWUtODIyNy5jbGVyay5hY2NvdW50cy5kZXYk"}
      >
      <SafeScreen>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </SafeScreen>
    </ClerkProvider>
  );
}

