import { useClerk, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Alert, FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { favoritesStyles } from "../../assets/styles/favorites.styles";
import AnnonceCard from "../../components/AnnonceCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import NoFavoritesFound from "../../components/NoFavoritesFound";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";

const FavoritesScreen = () => {
  const { signOut } = useClerk();
  const { user } = useUser();

  const [favoriteAnnonces, setFavoriteAnnonces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        //const response = await fetch(`${API_URL}/favorites/user_37HeRnJXVgzkWfRcL0A0BSYhmKc/annonces`);
        const response = await fetch(`${API_URL}/favorites/${user.id}/annonces`);

        if (!response.ok) throw new Error("Echec fetch favories");

        const favorites = await response.json();

        setFavoriteAnnonces(favorites);
      } catch (error) {
        console.log("Erreur chargement des favoris", error);
        Alert.alert("Erreur", "chargement des favoris");
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, [user.id]);

  const handleSignOut = () => {
    Alert.alert("Exit", "Etes-vous sûr ?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: signOut },
    ]);
  };

  if (loading) return <LoadingSpinner message="Chargement de vos favoris..." />;

  return (
    <View style={favoritesStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={favoritesStyles.header}>
          <Text style={favoritesStyles.title}>Favoris</Text>
          <TouchableOpacity style={favoritesStyles.logoutButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={favoritesStyles.favoritesSection}>
          <FlatList
            data={favoriteAnnonces}
            renderItem={({ item }) => <AnnonceCard annonce={item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={favoritesStyles.row}
            contentContainerStyle={favoritesStyles.favoritesGrid}
            scrollEnabled={false}
            ListEmptyComponent={<NoFavoritesFound />}
          />
        </View>
      </ScrollView>
    </View>
  );
};
export default FavoritesScreen;
