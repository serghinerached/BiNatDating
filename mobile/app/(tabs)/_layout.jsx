import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";
import { Alert } from "react-native";
import { COLORS } from "../../constants/colors";

const TabsLayout = () => {
  const { isSignedIn, isLoaded, signOut } = useAuth();

  if (!isLoaded) return null;

  if (!isSignedIn) return <Redirect href={"/(auth)/sign-in"} />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: {
          backgroundColor: "white",
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 75,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "bold",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="monCompte"
        options={{
          title: "Mon compte",
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
     
      <Tabs.Screen
        name="chatScreen"
        options={{
          title: "Matches",
          tabBarIcon: ({ color, size }) => <Ionicons name="heart" size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="exit"
        options={{
          title: "Exit",
          tabBarIcon: ({ color, size }) => <Ionicons name="exit" size={size} color={color} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault(); // ne navigue pas vers la page vide
            Alert.alert("Déconnexion", "Veux-tu te déconnecter ?", [
              { text: "Annuler", style: "cancel" },
              { text: "Oui", onPress: () => signOut() },
            ]);
          },
        }}
      />

    </Tabs>

    
  );
};
export default TabsLayout;
