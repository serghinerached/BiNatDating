import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { homeStyles } from "../../assets/styles/home.styles";
import AnnonceCard from "../../components/AnnonceCard.jsx";
import BtnFilter from "../../components/btnFilter.jsx";
import LoadingSpinner from "../../components/LoadingSpinner";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";

const HomeScreen = () => {
  const router = useRouter();

  const [annonces, setAnnonces] = useState([]);
  const [annoncesFiltrees, setAnnoncesFiltrees] = useState([]);
  const [featuredAnnonce, setFeaturedAnnonce] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [filters, setFilters] = useState({
    type: 'Tous',
    chauffage: 'Tous',
    pieces: 'Tous',
    surface: 'Tous',
    prix: 'Tous'
  });

  const [visites, setVisites] = useState(0);

 const loadStats = async () => {
    try {
      const statsResponse = await fetch(API_URL + "/visits");
      const stats = await statsResponse.json();
      setVisites(stats.visits);
    } catch (error) {
      console.log("Erreur stats :", error);
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL + "/annonces/all");
      const result = await response.json();
      const validAnnonces = result.filter((annonce) => annonce.valide === true);
      console.log("validAnnonces : " + validAnnonces)
      setAnnonces(validAnnonces);
      setAnnoncesFiltrees(validAnnonces);
      setFeaturedAnnonce(validAnnonces[0]);
    } catch (error) {
      console.log("Erreur loadData :", error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
    loadStats(); // incrémente le compteur une seule fois au montage
  }, []);

  // ---------------------------------------

  const applyFilters = (selectedFilters) => {
    setFilters(selectedFilters);

    const filtered = annonces.filter(a => {
      const piecesNum = Number(a.pieces); // s'assurer que c'est un nombre

      return (
        (selectedFilters.type === "Tous" || a.type === selectedFilters.type) &&
        (selectedFilters.chauffage === "Tous" || a.chauffage === selectedFilters.chauffage) &&
        (
          selectedFilters.pieces === "Tous" ||
          (selectedFilters.pieces === "+7" && piecesNum >= 7) ||
          (selectedFilters.pieces !== "+7" && piecesNum === Number(selectedFilters.pieces))
        ) &&
        (selectedFilters.surface === "Tous" || a.surface >= Number(selectedFilters.surface)) &&
        (selectedFilters.prix === "Tous" || a.prix <= Number(selectedFilters.prix))
      );
    });

    setAnnoncesFiltrees(filtered);
  };


  // ---------------------------------------

  if (loading && !refreshing) return <LoadingSpinner message="Chargement en cours..." />;

  return (
    <View style={homeStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
        contentContainerStyle={homeStyles.scrollContent}
      >

        {/* ESPACE DU HAUT */}
        <View style={homeStyles.welcomeSection}></View>

        {/* IMAGE EN-TETE */}
        {featuredAnnonce && (
          <View style={homeStyles.featuredSection}>
            <TouchableOpacity
              style={homeStyles.featuredCard}
              activeOpacity={0.9}
              onPress={() => router.push(`/annonce/${featuredAnnonce.id}`)}
            >
              <View style={homeStyles.featuredImageContainer}>
                <Image
                  source={require('../../assets/images/albi.jpg')}
                  style={homeStyles.featuredImage}
                  contentFit="cover"
                  transition={500}
                />
                <View style={homeStyles.featuredOverlay}>
                  <View style={homeStyles.featuredBadge}>
                    <Text style={homeStyles.featuredBadgeText}>BiNatDating</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* FILTRES AFFICHÉS */}
        <View style={{ padding: 5, marginLeft: 10,flexDirection: 'row', flexWrap: 'wrap' }}>

            <View style={{ width: '27%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Type</Text>
              <Text>{filters.type}</Text>
            </View>

            <View style={{ width: '23%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Chauffage</Text>
              <Text>{filters.chauffage}</Text>
            </View>

            <View style={{ width: '18%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Pièces</Text>
              <Text>{filters.pieces}</Text>
            </View>

            <View style={{ width: '22%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Surface min</Text>
              <Text>
                {filters.surface}
                {filters.surface && filters.surface !== "Tous" ? " m²" : ""}
              </Text>
            </View>

            <View style={{ width: '25%',marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Prix max</Text>
              <Text>
                {filters.prix}
                {filters.prix && filters.prix !== "Tous" ? " €" : ""}
              </Text>
            </View>

            {/* BOUTON FILTRER */}
            <BtnFilter
              initialFilters={filters}
              onApply={applyFilters}
            />

            <View style={{marginLeft: 37,borderWidth:1,padding: 5,backgroundColor:COLORS.primary,borderRadius:10}}>
              <View style={{ flexDirection: 'row'}}>
                <Text style={{fontWeight:"bold",color:"white"}} >Visiteurs : </Text>
                <Text style={{ fontWeight:"bold",color:"white"}}>{visites}</Text>
              </View>

              <View style={{ flexDirection: 'row'}}>
                <Text style={{ fontWeight:"bold",color:"white"}}>Annonces : </Text>
                <Text style={{ fontWeight:"bold",color:"white"}}>{annoncesFiltrees.length}</Text>
              </View>
            </View>

        </View>

        {/* RESULTATS */}
        <View style={homeStyles.annoncesSection}>
          {annoncesFiltrees.length > 0 ? (
            <FlatList
              data={annoncesFiltrees}
              renderItem={({ item }) => <AnnonceCard annonce={item} />}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              columnWrapperStyle={homeStyles.row}
              contentContainerStyle={homeStyles.annoncesGrid}
              scrollEnabled={false}
            />
          ) : (
            <View style={homeStyles.emptyState}>
              <Ionicons name="home" size={64} color={COLORS.textLight} />
              <Text style={homeStyles.emptyTitle}>Vide !</Text>
              <Text style={homeStyles.emptyDescription}>Essayer un autre filtre</Text>
            </View>
          )}
        </View>

      </ScrollView>
    </View>
  );
};

export default HomeScreen;
