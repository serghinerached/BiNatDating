import { useUser } from "@clerk/clerk-expo";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Modal, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { homeStyles } from "../../assets/styles/home.styles";
import AnnonceCard from "../../components/AnnonceCard.jsx";
import LoadingSpinner from "../../components/LoadingSpinner";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";


const HomeScreen = () => {
  const router = useRouter();
  const { user } = useUser();  

  const [profils, setprofils] = useState([]);
  const [profilsFiltrees, setprofilsFiltrees] = useState([]);
  const [featuredAnnonce, setFeaturedAnnonce] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [filters, setFilters] = useState({
    age: 'Tous',
    departement: 'Tous',
    secondeNationalite: 'Tous',
    statut: 'Tous',
  });
  const [visites, setVisites] = useState(0);

  // Filtre en cours d'édition dans le modal : "age" | "departement" | "secondeNationalite" | null
  const [activeFilter, setActiveFilter] = useState(null);

  const TITRES = {
    age: "Âge",
    departement: "Département",
    secondeNationalite: "Nationalité",
    statut: "statut"
  };

  //----------------------------

  const loadStats = async () => {
    try {
      const statsResponse = await fetch(API_URL + "/visits");
      const stats = await statsResponse.json();
      setVisites(stats.visits);
    } catch (error) {
      console.log("Erreur stats :", error);
    }
  };

  //-----------------------------

  // Applique tous les filtres actifs sur une liste de profils
  const filterProfils = (list, f) =>
    list.filter(
      (p) =>
        (f.age === "Tous" || String(p.age) === f.age) &&
        (f.departement === "Tous" || p.departement === f.departement) &&
        (f.secondeNationalite === "Tous" || p.secondeNationalite === f.secondeNationalite)
    );

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL + "/profils/all");
      const result = await response.json();
      const validprofils = result.filter((profils) => profils.valide === true);
      setprofils(validprofils);
      setprofilsFiltrees(filterProfils(validprofils, filters));
      setFeaturedAnnonce(validprofils[0]);
    } catch (error) {
      console.log("Erreur loadData :", error);
    } finally {
      setLoading(false);
    }
  };

  //----------------------------------

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  //---------------------

  useEffect(() => {
    loadData();
    loadStats(); // incrémente le compteur une seule fois au montage
  }, []);

  // ---------------------------------------

  // Ouvre le modal pour un seul filtre
  const openFilter = (mode) => {
  //  setTempValue(filters[mode]);
    setActiveFilter(mode);
  };
 //----------------------------

  // Applique directement la valeur cliquée et ferme le modal
  const selectValue = (value) => {
    const next = { ...filters, [activeFilter]: value };
    setFilters(next);
    setprofilsFiltrees(filterProfils(profils, next));
    setActiveFilter(null);
  };

  // Valeurs proposées : "Tous" + valeurs distinctes présentes dans les profils
  var options = activeFilter
    ? [
        "Tous",
        ...[...new Set(profils.map((p) => p[activeFilter]).filter((v) => v != null))]
          .sort((a, b) => (a > b ? 1 : -1))
          .map(String),
      ]
    : [];

  const optionsAge = ["Tous","18-23","24-30","31-35","36-40","41-45","46-50","51-55","56-60"];
  const optionsDepartement = ["Tous","Ariege","Aude","Aveyron","Haute-Garonne","Paris","Tarn","Var","Vaucluse"]
  const optionsSecondeNationalite = ["Algerienne","Marocaine","Tunisienne"]

  console.log("----index.jsx----");
  console.log("user.id :", user?.id);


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
                { position: "relative", top: 0, left: 0, right: 0, bottom: 0, marginTop: -30 },
              ]}
            >
              <Text style={homeStyles.featuredBadgeText}>BiNatDating</Text>
            </View>
          </View>

          <View style={{ borderWidth: 1, padding: 5, backgroundColor: COLORS.primary, borderRadius: 10, marginLeft: 100,marginTop:70 }}>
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

          {/* AGE */} 
          <View style={{ width: '15%', marginBottom: 8 }}>
            <TouchableOpacity style={styles.button}
              onPress={() => openFilter("age")}
            >
              <Text style={styles.buttonText}>Age</Text>
            </TouchableOpacity>
            <Text>{filters.age}</Text>
          </View>

          {/* DEPARTEMENT */} 
          <View style={{ width: '29%', marginBottom: 8 }}>
            <TouchableOpacity style={styles.button}
              onPress={() => openFilter("departement")}
            >
              <Text style={styles.buttonText}>Département</Text>
            </TouchableOpacity>
            <Text>{filters.departement}</Text>
          </View>

          
          {/* NATIONALITÉ */} 
          <View style={{ width: '31%', marginBottom: 8 }}>
            <TouchableOpacity style={styles.button}
              onPress={() => openFilter("secondeNationalite")}
            >
              <Text style={styles.buttonText}>2de Nationalité</Text>
            </TouchableOpacity>
            <Text>{filters.secondeNationalite}</Text>
          </View>

           {/* STATUT */} 
          <View style={{ width: '25%', marginBottom: 8,flexDirection:"row" }}>
            <View>
              <TouchableOpacity style={styles.button}
                onPress={() => {
                  null;
                }}
              >
                <Text style={styles.buttonText}>Statut</Text>
              </TouchableOpacity>
              <Text>{filters.statut}</Text>
            </View>
            <View>
              <AntDesign name="like" size={25} color="red" />
            </View>
          </View>


          {/* Popup : un seul filtre à la fois */}
          <Modal visible={activeFilter !== null} transparent animationType="slide" >
            <View style={styles.overlay}>
              <View style={styles.popup}>
                <Text style={styles.title}>{TITRES[activeFilter]}</Text>

                {/* Contenu du popup depend du filtre voulu (activeFilter) */}
                <ScrollView style={{ maxHeight: 300 }}>
                  {activeFilter == "age" ? options = optionsAge 
                    : activeFilter == "departement" ? options = optionsDepartement 
                    : activeFilter == "secondeNationalite" ? options = optionsSecondeNationalite
                    : options = options}
                  {options.map((opt) => (
                    <TouchableOpacity
                      key={opt}
                      onPress={() => selectValue(opt)}
                      style={{ paddingVertical: 12, paddingHorizontal: 20 }}
                    >
                      <Text style={{ fontWeight: filters[activeFilter] === opt ? '700' : '400' }}>{opt}</Text>
                    </TouchableOpacity>
                  ))}
                  


                </ScrollView>

                {/* Actions */}
                <View style={[styles.actions, { justifyContent: 'center' }]}>
                  <TouchableOpacity onPress={() => setActiveFilter(null)}>
                    <Text>Fermer</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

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

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#000',
    padding: 5,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
 overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)',
  justifyContent: 'center', // 👈 au lieu de flex-end
  alignItems: 'center',
}
,
  popup: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomRightRadius:16,
    borderBottomLeftRadius:16,
    paddingBottom: 20,
    minWidth: 260,
  },
  title: {
    padding: 20,
    fontSize: 18,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
});

export default HomeScreen;