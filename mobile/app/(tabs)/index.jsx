import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, RefreshControl, ScrollView, Text, View } from "react-native";
import { homeStyles } from "../../assets/styles/home.styles";
import AnnonceCard from "../../components/AnnonceCard.jsx";
import BtnFilter from "../../components/btnFilter.jsx";
import LoadingSpinner from "../../components/LoadingSpinner";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";

const HomeScreen = () => {
  const router = useRouter();

  const [profils, setprofils] = useState([]);
  const [profilsFiltrees, setprofilsFiltrees] = useState([]);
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
      const response = await fetch(API_URL + "/profils/all");
      const result = await response.json();
      const validprofils = result.filter((profils) => profils.valide === true);
      console.log("validprofils : " + validprofils)
      setprofils(validprofils);
      setprofilsFiltrees(validprofils);
      setFeaturedAnnonce(validprofils[0]);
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

    const filtered = profils.filter(a => {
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

    setprofilsFiltrees(filtered);
  };

    console.log("----index.jsx----");


  //************************************************* */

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

        {/* IMAGE EN-TETE */}
            
        <View style={[homeStyles.featuredImageContainer, { height: undefined, minHeight: 100 }]}>
          <View style={{ alignItems: "center" }}>
            <Image
              source={require('../../assets/images/coeur1.png')}
              style={{ width: 120, height: 120 }}
              contentFit="contain"
            />

            <View
              style={[
                homeStyles.featuredBadge,
                { position: "relative", top: 0, left: 0, right: 0, bottom: 0, marginTop: -10 },
              ]}
            >
              <Text style={homeStyles.featuredBadgeText}>BiNatDating</Text>
            </View>
          </View>

          <View style={{ borderWidth: 1, padding: 5, backgroundColor: COLORS.primary, borderRadius: 10, marginLeft: 100 }}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontWeight: "bold", color: "white" }}>Visiteurs : </Text>
              <Text style={{ fontWeight: "bold", color: "white" }}>{visites}</Text>
            </View>

            <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontWeight: "bold", color: "white" }}>profils : </Text>
              <Text style={{ fontWeight: "bold", color: "white" }}>{profilsFiltrees.length}</Text>
            </View>
          </View>
        </View>
        {/* FILTRES AFFICHÉS */}
        <View style={{ padding: 5, marginLeft: 10,flexDirection: 'row', flexWrap: 'wrap' }}>

            <View style={{ width: '12%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Age</Text>
              <Text>{filters.type}</Text>
            </View>

            <View style={{ width: '27%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Département</Text>
              <Text>{filters.chauffage}</Text>
            </View>

            <View style={{ width: '22%', marginBottom: 8 }}>
              <Text style={{ fontWeight: 'bold' }}>Nationalité</Text>
              <Text>{filters.pieces}</Text>
            </View>



            {/* BOUTON FILTRER */}
            <BtnFilter
              initialFilters={filters}
              onApply={applyFilters}
            />


        </View>

        {/* RESULTATS */}
        <View style={homeStyles.profilsSection}>
          {profilsFiltrees.length > 0 ? (
            <FlatList
              data={profilsFiltrees}
              renderItem={({ item }) => <AnnonceCard profils={item} />}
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
