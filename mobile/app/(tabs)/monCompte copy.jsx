import { useClerk, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";
import { favoritesStyles } from "../../assets/styles/favorites.styles";
import AnnonceCard from "../../components/AnnonceCard";
import NoAnnoncesFound from "../../components/NoAnnoncesFound";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";


const MonCompteScreen2 = () => {
  const { signOut } = useClerk();
  const { user } = useUser();
  
  const router = useRouter();
  const [userMail, setUserMail] = useState();
  const [userValide, setUserValide] = useState();
  const [userAnnonces, setUserAnnonces] = useState([]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState("Tous");
  

  const handleSignOut = () => {
    Alert.alert("Exit", "Etes-vous sûr ?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: signOut },
    ]);
  };

  const setFormatDate = (d) => {
    return new Date(d).toLocaleDateString("fr-FR");
  };

// ...

  useFocusEffect(
    useCallback(() => {
      if (!user) return;

      const fetchUserAndAnnonces = async () => {
        try {
          // 1️⃣ Récupérer info user
          const resUser = await fetch(`${API_URL}/users/${user.id}`);
          const userJson = await resUser.json();

          if (userJson.length > 0) {
            const email = userJson[0].email;
            const valide = userJson[0].valide;
            setUserMail(email);
            setUserValide(valide);

            // 2️⃣ Déterminer URL des annonces
            let annoncesUrl = `${API_URL}/annonces/user/${user.id}`;
            if (email === "serghinerached@yahoo.fr") {
              annoncesUrl = `${API_URL}/annonces/all`;
            }

            // 3️⃣ Fetch annonces
            const resAnnonces = await fetch(annoncesUrl);
            if (!resAnnonces.ok) throw new Error("Echec fetch annonces");
            const annoncesJson = await resAnnonces.json();
            setUserAnnonces(annoncesJson);
          }
        } catch (error) {
          console.log("Erreur fetch user ou annonces", error);
        }
      };

      fetchUserAndAnnonces();
    }, [user])
  );
    //------------------

    useFocusEffect(
      React.useCallback(() => {
        if (!user) return;

        const fetchAnnonces = async () => {
          try {
            const res = await fetch(`${API_URL}/annonces/user/${user.id}`);
            if (!res.ok) throw new Error("Echec fetch annonces by userId");
            const data = await res.json();
            setUserAnnonces(data);
          } catch (error) {
            console.log("Erreur chargement annonces", error);
          }
        };

        fetchAnnonces();
      }, [user])
    );

    //-----------------------------------------------

    const annoncesFiltrees = userAnnonces.filter((a) => {
      if (statusFilter === "Tous") return true;

      if (statusFilter === "Valides") {
        return a.valide === true;   // ou "True" selon ton backend
      }

      if (statusFilter === "En cours") {
        return a.valide === false;  // ou "False"
      }

      return true;
    });

    //---------STYLES-----------------------

    const annonceDetailStyles2 = StyleSheet.create({
      sectionTabAnnonces: {
        padding: 16,
      },

      countText2: {
        fontSize: 18,
        fontWeight: "bold",
      },

      table: {
        borderWidth: 1,
        borderColor: "#ccc",
      },

      row: {
        flexDirection: "row",
      },

      cell: {
      // flex: 1,               // 3 colonnes égales
        padding: 5,
        borderWidth: 1,
        borderColor: "#ccc",
        textAlign: "center",
        fontSize:12
      },
    });



  //*************************************************************** */  

  return (
    <View style={favoritesStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={favoritesStyles.header}>
          <Text style={favoritesStyles.title}>Mon compte</Text>
          {userMail === "serghinerached@yahoo.fr" && (
            <Text style={favoritesStyles.title}>ADMIN</Text>
          )}  
          <TouchableOpacity style={favoritesStyles.logoutButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={favoritesStyles.favoritesSectionCompte}>
          {/* user mail -------------------------------------------------*/}
          <View style={annonceDetailStyles.sectionContainerContact}>
            <View style={annonceDetailStyles.sectionTitleRow}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
                <Ionicons name="person" size={16} color={COLORS.white} />
              </LinearGradient>
              <View>
                <Text style={annonceDetailStyles.countText}>{userMail}</Text> 
              </View>
              <LinearGradient colors={["red", "red"]} style={annonceDetailStyles.sectionIconTrash} >
                <Ionicons name="trash" size={16} color={COLORS.white} />
              </LinearGradient>
            </View>
          </View>
        </View>


        {/* titre et Tableau */}
        <View style={annonceDetailStyles.sectionTitleRow2}>

          <View style={annonceDetailStyles2.sectionTabAnnonces}>
            {userMail !== "serghinerached@yahoo.fr" ? (
              <Text style={annonceDetailStyles2.countText2}>Mes annonces</Text>
            ) : (
              <TouchableOpacity
                onPress={() => setShowFilterModal(true)}
                style={{
                  borderWidth: 1,
                  borderColor: "#ccc",
                  padding: 8,
                  borderRadius: 8,
                  backgroundColor: "#f5f5f5",
                }}
              >
                <Text style={{ fontWeight: "bold" }}>
                  Annonces : {statusFilter}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* LISTE ANNONCES */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton1}
            onPress={() => router.push(`/annonce/editAnnonce`)}
            disabled={null}
          >
  
            <LinearGradient colors={["green", "green"]} style={annonceDetailStyles.sectionIconTrash2} >
              <Ionicons name="add" size={16} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

 
        <View style={favoritesStyles.favoritesSection}>
          <FlatList
            data={annoncesFiltrees}
            renderItem={({ item }) => <AnnonceCard annonce={item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={favoritesStyles.row}
            contentContainerStyle={favoritesStyles.favoritesGrid}
            scrollEnabled={false}
            ListEmptyComponent={<NoAnnoncesFound />}
          />
        </View>

        <Modal
          visible={showFilterModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowFilterModal(false)}
        >
          <View style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "center",
            alignItems: "center",
          }}>
            <View style={{
              backgroundColor: "white",
              padding: 20,
              borderRadius: 12,
              width: "80%",
            }}>
              <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
                Filtrer par statut
              </Text>

              {["Tous", "Valides", "En cours"].map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => {
                    setStatusFilter(item);
                    setShowFilterModal(false);
                  }}
                  style={{
                    padding: 12,
                    borderBottomWidth: 1,
                    borderColor: "#eee",
                  }}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Modal>
        
      </ScrollView>
    </View>

  );
};
export default MonCompteScreen2;
