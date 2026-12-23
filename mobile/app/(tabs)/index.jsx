import { useUser } from "@clerk/clerk-expo";
import { AntDesign, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Modal, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { homeStyles } from "../../assets/styles/home.styles";
import AnnonceCard from "../../components/AnnonceCard.jsx";
import LoadingSpinner from "../../components/LoadingSpinner";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";
import { useMyProfil } from "../../context/MyProfilContext";


const HomeScreen = () => {
  const router = useRouter();
  const { user } = useUser();  
  const myUserId = user?.id;
  const myUserName = user?.username;
  const myUserEmail = user?.primaryEmailAddress.emailAddress;

  const [profils, setprofils] = useState([]);
  const [profilsFiltrees, setprofilsFiltrees] = useState([]);
  //const [myProfil, setMyProfil] = useState(null);
  const { myProfil, setMyProfil } = useMyProfil();
  const [nbProfilsTotal,setNbProfilsTotal] = useState(0)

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
    statut: "Statut"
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

  // Vérifie si un champ du type "3,4" contient exactement l'id donné
  const contientId = (champ, id) =>
    id != null && String(champ ?? "").split(",").map((s) => s.trim()).includes(String(id));

  //---------------------  

  // Applique tous les filtres actifs sur une liste de profils
  const filterProfils = (list, f) => {
    var age1,age2 = 0;
    if(f.age !== "Tous") {
      age1 = Number((f.age).split("-")[0]);
      age2 = Number((f.age).split("-")[1]);
    }
    return list.filter(
      (p) =>
        (f.age === "Tous" || (p.age >= age1 && p.age <= age2))
        && (f.departement === "Tous" || p.departement === f.departement)
        && (f.secondeNationalite === "Tous" || p.secondeNationalite === f.secondeNationalite)
        && ((f.statut === "Tous") 
        || (f.statut === "Je suis liké" && contientId(p.jailike, myProfil?.id))
        || (f.statut === "J'ai liké" && contientId(p.jesuislikepar, myProfil?.id))
        || (f.statut === "Mes matchés" && contientId(p.matches, myProfil?.id))
        || (f.statut === "Mes bloqués" && contientId(myProfil.jaibloque, p.id)))
      );
  };

  //--------------------------

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL + "/profils/all");
      const result = await response.json();
      var validprofils = result.filter((profils) => profils.valide === true);
      // recup nb profils valides
      setNbProfilsTotal(validprofils.length)
      // recup mon profil
      const myProfilByEmail = validprofils.find((p) => p.email === myUserEmail);
      setMyProfil(myProfilByEmail);
      // recup profils different mon genre
      validprofils = validprofils.filter((profils) => profils.genre != myProfilByEmail.genre);
      // masquer ceux qui m'ont bloqué
      validprofils = validprofils.filter(
        (p) =>
          !contientId(p.jaibloque, myProfilByEmail.id) &&
          !contientId(myProfilByEmail.jesuisbloquepar, p.id)
      );

      setprofils(validprofils);
      setprofilsFiltrees(filterProfils(validprofils, filters));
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
    console.log(next)
    setFilters(next);
    setprofilsFiltrees(filterProfils(profils, next));
    setActiveFilter(null);
  }; 

  const optionsAge = ["Tous","18-23","24-30","31-35","36-40","41-45","46-50","51-55","56-60"];
  const optionsDepartement = ["Tous","Ariege","Aude","Aveyron","Haute-Garonne","Paris","Tarn","Var","Vaucluse"];
  const optionsSecondeNationalite = ["Tous","Algerienne","Marocaine","Tunisienne"];
  const optionsStatut = ["Tous","J'ai liké","Je suis liké","Mes matchés","Mes bloqués","Pas de likes"];
  const options =
  activeFilter === "age" ? optionsAge
  : activeFilter === "departement" ? optionsDepartement
  : activeFilter === "secondeNationalite" ? optionsSecondeNationalite
  : activeFilter === "statut" ? optionsStatut
  : [];

  //const myProfil = profils.find((p) => p.email === myUserEmail);

  console.log("");
  console.log("----index.jsx----");
  console.log("myUser id/username/email : ", myUserId + " / " + myUserName + " / " + myUserEmail);
  console.log("myProfil id/genre : " + myProfil?.id + " / " + myProfil?.prenom + " / " + myProfil?.genre)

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
            
        <View style={[homeStyles.featuredImageContainer, { height: undefined, minHeight: 100  }]}>
          <View style={{ borderWidth: 0 }}>
            <Image
              source={require('../../assets/images/coeur2.png')}
              style={{ width: 100, height: 100}}
              contentFit="contain"
            />
            <View style={[homeStyles.featuredBadge, { position: "relative", top: 0, left: 0, right: 0, bottom: 0, marginTop: -10 }]}>
              <Text style={homeStyles.featuredBadgeText}>BiNatDating</Text>
            </View>
          </View>

          <View>
            <Text style={{fontSize:20,fontWeight:"bold"}}>Bonjour {myProfil?.prenom}</Text>
          </View>

          <View style={{ borderWidth: 1, padding: 5, backgroundColor: COLORS.primary, borderRadius: 10, marginLeft: 25 }}>
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontWeight: "bold", color: "white" }}>Visiteurs : </Text>
              <Text style={{ fontWeight: "bold", color: "white" }}>{visites}</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontWeight: "bold", color: "white" }}>profils : </Text>
              <Text style={{ fontWeight: "bold", color: "white" }}>{nbProfilsTotal}</Text>
            </View>
             <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontWeight: "bold", color: "yellow" }}>Trouvés : </Text>
              <Text style={{ fontWeight: "bold", color: "yellow" }}>{profilsFiltrees.length}</Text>
            </View>
          </View>
        </View>

        {/* FILTRES AFFICHÉS */}
        <View style={{ padding: 5, marginLeft: 10,flexDirection: 'row', flexWrap: 'wrap' }}>

          {/* AGE */} 
          <View style={{ width: '13%', marginBottom: 5 }}>
            <TouchableOpacity style={styles.button} onPress={() => openFilter("age")} >
              <Text style={styles.buttonText}>Age</Text>
            </TouchableOpacity>
            <Text>{filters.age}</Text>
          </View>

          {/* DEPARTEMENT */} 
          <View style={{ width: '28%', marginBottom: 5 }}>
            <TouchableOpacity style={styles.button}onPress={() => openFilter("departement")}>
              <Text style={styles.buttonText}>Département</Text>
            </TouchableOpacity>
            <Text>{filters.departement}</Text>
          </View>

          
          {/* NATIONALITÉ */} 
          <View style={{ width: '32%', marginBottom: 5 }}>
            <TouchableOpacity style={styles.button} onPress={() => openFilter("secondeNationalite")}>
              <Text style={styles.buttonText}>2de Nationalité</Text>
            </TouchableOpacity>
            <Text>{filters.secondeNationalite}</Text>
          </View>

           {/* STATUT */} 
          <View style={{ width: '27%', marginBottom: 5,flexDirection:"row"}}>
            <View>
              <TouchableOpacity style={[styles.button,{flexDirection:"row",alignContent:"center",alignItems:"center"}]} 
                  onPress={() => openFilter("statut")}>
                <Text style={styles.buttonText}>Statut</Text>
                {
                filters.statut == "J'ai liké" ? <AntDesign name="like" size={25} color="red" style={{marginLeft:5,marginBottom:5}} />
                : filters.statut == "Je suis liké" ? <AntDesign name="like" size={25} color="cyan" style={{marginLeft:5,marginBottom:5}} />
                : filters.statut == "Mes matchés" ? <AntDesign name="heart" size={25} color="red" style={{marginLeft:5,marginBottom:5}} />
                : filters.statut == "Mes bloqués" ? <MaterialIcons name="block" size={25} color="white" style={{marginLeft:5,marginBottom:5}}/>
                : null
                }

              </TouchableOpacity>
              <Text>{filters.statut}</Text>
            </View>
          </View>


          {/* Popup : un seul filtre à la fois */}
          <Modal visible={activeFilter !== null} transparent animationType="slide" >
            <View style={styles.overlay}>
              <View style={styles.popup}>
                <Text style={styles.title}>{TITRES[activeFilter]}{activeFilter}</Text>

                {/* Contenu du popup depend du filtre voulu (activeFilter) */}
               <ScrollView style={{ maxHeight: 300 }}>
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

        {/* RESULTATS **********************************/}
        <View style={homeStyles.profilsSection}>
          {profilsFiltrees.length > 0 ? (
            <FlatList
              data={profilsFiltrees}
              renderItem={({ item }) => <AnnonceCard profils={item} myProfil={myProfil} />}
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

//************************************************** */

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