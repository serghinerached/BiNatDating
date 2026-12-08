import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";
import LoadingSpinner from "../../components/LoadingSpinner";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";


const AnnonceDetailScreen = () => {
  const { id: annonceId } = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();

  const [annonce, setAnnonce] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formattedDate,setFormatDate] = useState();
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const { user } = useUser();
  const userId = user?.id;
  const [userMail, setUserMail] = useState([]);
  const [photosAnnonce, setPhotosAnnonce] = useState([]);
  const [isMyAnnonce,setIsMyAnnonce] = useState(false);



  useEffect(() => {

    // is annonce favori ?
    const checkIfSaved = async () => {
      try {

        const response = await fetch(`${API_URL}/favorites/${userId}`);
        const favoritesJson = await response.json();

        const isAnnonceSaved = favoritesJson.some((fav) => fav.annonceId === parseInt(annonceId));

        setIsSaved(isAnnonceSaved);
      } catch (error) {
        console.error("Erreur controle favori ! : ", error);
      }

    };
    
    const loadAnnonceDetail = async () => {
      setLoading(true);

      try {
        const response = await fetch(`${API_URL}/annonces/${annonceId}`);
        if (!response.ok) throw new Error("Failed to fetch favorites annonces");

        const annonceJson = await response.json(); // ERRORr
        setAnnonce(annonceJson);
        console.log("-----------------------");
        console.log("loadAnnonceDetail annonceJson =", annonceJson);

      } catch (error) {
        console.error("Error loading annonce detail:", error);
        console.log("Error loading annonce detail : ", error.message)
      } finally {
        setLoading(false);
      }
    };

    checkIfSaved();
    loadAnnonceDetail();

  }, [annonceId, userId]); // fin useeffect


  // FORMAT DATE
  useEffect(() => {

    if (annonce?.length > 0) {

      // format date
      setFormatDate(new Date(annonce[0].createdAt).toLocaleDateString("fr-FR"));

      // get mail user
      const getMailUser = async () => {
        try {
          const res = await fetch(`${API_URL}/users/${annonce[0].userId}`);
          const userJson = await res.json();

          if (userJson.length > 0 && userJson[0].email) {
            setUserMail(userJson[0].email)
          }
        } catch (error) {
          console.log("Erreur chargement email", error);
        }
      };
      getMailUser();

      // get mail user
      const getPhotosAnnonce = async () => {
        try {
          const res = await fetch(`${API_URL}/photos/${annonce[0].id}`);
          const photosJson = await res.json();

          if (photosJson.length > 0) {
            setPhotosAnnonce(photosJson);
            //console.log(photosJson)
          }
        } catch (error) {
          console.log("Erreur chargement email", error);
        }
      };

      getPhotosAnnonce();

      console.log("userId     : " + annonce[0].userId);
      console.log("My user Id : " + user.id);
      if(annonce[0].userId !== user.id) {
        setIsMyAnnonce(true);
      }
    }

  }, [annonce]); // fin useeffect

  //  IMAGES DPE/GES
  const dpeImages = {
    A: require("../../assets/images/DPE/DPE-A.png"),
    B: require("../../assets/images/DPE/DPE-B.png"),
    C: require("../../assets/images/DPE/DPE-C.png"),
    D: require("../../assets/images/DPE/DPE-D.png"),
    E: require("../../assets/images/DPE/DPE-E.png"),
    F: require("../../assets/images/DPE/DPE-F.png"),
    G: require("../../assets/images/DPE/DPE-G.png"),
    "": require("../../assets/images/DPE/inconnu.png"),
  };

  const gesImages = {
      A: require("../../assets/images/GES/GES-A.png"),
      B: require("../../assets/images/GES/GES-B.png"),
      C: require("../../assets/images/GES/GES-C.png"),
      D: require("../../assets/images/GES/GES-D.png"),
      E: require("../../assets/images/GES/GES-E.png"),
      F: require("../../assets/images/GES/GES-F.png"),
      G: require("../../assets/images/GES/GES-G.png"),
      "": require("../../assets/images/GES/inconnu.png"),
  };

  //--------------------------------------

  const handleToggleSave = async () => {
    setIsSaving(true);

    try {
      if (isSaved) {
        // remove from favorites
        const response = await fetch(`${API_URL}/favorites/${userId}/${annonce[0].id}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Echec de suppression comme favori !");
        console.log(userId + " , " + annonce[0].id + " = Favori supprime");
        
        setIsSaved(false);

      } else {
        // add to favorites
        const response = await fetch(`${API_URL}/favorites`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId,
            annonceId: parseInt(annonceId),
          }),
        });

        if (!response.ok) throw new Error("Erreur suppression favori");
        
        setIsSaved(true);

      }
    } catch (error) {
      console.error("Erreur suppression favori:", error);
      Alert.alert("Error", `Erreur suppression favori`);
    } finally {
      setIsSaving(false);
    }
  }; // fin save

  //-----------------------------------------------------------

  const handleDelete = async () => {
    try {
      // remove from annonces
      const response = await fetch(`${API_URL}/annonces/${annonce[0].id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Echec de suppression comme annonce !");   
      Alert.alert("Annonce supprimé !")             
      router.replace("/monCompte"); 
    } catch (error) {
      console.error("Erreur suppression annonce:", error);
      Alert.alert("Error", `Erreur suppression annonce`);
    } 
  }; // fin delete

  //--------------------------------------

  const handleUpdate = async () => {};

  //---------------------------------------------------------

  // nettoyage URL images
  const cleanImageUrl = (url) => {
    if (!url || typeof url !== "string") return null;

    // Si c’est déjà une URL Render (uploads)
    if (url.startsWith("https://recipe-app-api-albiimmobilier-1.onrender.com/uploads")) {
      return url;
    }

    // Déjà format Drive OK
    if (url.startsWith("https://drive.google.com/uc?id=")) {
      return url;
    }

    // Format partage Drive
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match?.[1]) {
      return `https://drive.google.com/uc?id=${match[1]}`;
    }

    return null;
  };

  const isAdmin = userMail === "serghinerached@yahoo.fr";
  const photosAnnonceClean = photosAnnonce.map(photo => ({...photo,url: cleanImageUrl(photo.url),})); // convertit URL si possible

  console.log("---[id].jsx---");

 //******************************************* */

  if (loading) return <LoadingSpinner message="Chargement de l'annonce..." />;


  return (
    
    <View style={annonceDetailStyles.container}>
      <ScrollView>

        {/* VUE BOUTON HAUT ------------------------------------------------------- */}
        <View style={annonceDetailStyles.floatingButtons}>

          {/* icone retour */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity> 

           {/* icone modif */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton1}
            onPress={handleUpdate}
            disabled={isMyAnnonce}
          >
            <Ionicons
              name={!isMyAnnonce ? "pencil" : null}
              size={25}
              color={"black"}
            />     
          </TouchableOpacity>  

           {/* icone supp */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton1}
            onPress={handleDelete}
            disabled={isMyAnnonce}
          >
            <Ionicons
              name={!isMyAnnonce ? "trash" : null}
              size={25}
              color={"black"}
            />     
          </TouchableOpacity>  

          {/* icone fav */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton1}
            onPress={handleToggleSave}
            disabled={isSaving}
          >
            <Ionicons
              name={isSaving ? "hourglass" : isSaved ? "heart" : "heart-outline"}
              size={27}
              color={"red"}
            />
          </TouchableOpacity>
        
        </View>

        {/* Vue Num et date */}
        <View style={annonceDetailStyles.numDateBox}>
          <LinearGradient colors={["yellow", "yellow"]} style={annonceDetailStyles.sectionIcon} >
            <Text>N°{annonce[0].id}</Text>   
          </LinearGradient>
          <Text style={annonceDetailStyles.sectionNumber}>Publié le {formattedDate}</Text>   
          
           {isAdmin && ( 
              <Pressable
                style={{
                  backgroundColor: annonce?.[0]?.valide ? "orange" : "green",
                  padding: 5,
                  borderRadius: 6,
                  marginLeft: 10,
                }}
              >
                <Text style={{ fontWeight: "bold", color: annonce?.[0]?.valide ? "black" : "white" }}>
                  {annonce?.[0]?.valide ? "Suspendre" : "Publier"}
                </Text>
              </Pressable>
            )} 

        </View>

        {/* IMAGE */}
        <View style={annonceDetailStyles.gridContainer}>
          {photosAnnonceClean.map((photo, index) => (
            <Pressable key={index} style={annonceDetailStyles.imageContainer} 
              onPress={() => { setSelectedImage(photo.url); setVisible(true); }}>
              
              {photo?.url ? (
                <Image
                  source={{ uri: photo.url }}
                  style={annonceDetailStyles.gridImage}
                  contentFit="cover"
                />
              ) : (
                <View style={[annonceDetailStyles.gridImage,{ backgroundColor: '#e0e0e0' },  ]} /> //gris si pas d'image
              )}
            </Pressable>
          ))}

        </View>

        {/* Pour agrandir l'image */}
        <Modal visible={visible} transparent animationType="fade">
          <Pressable
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.9)",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setVisible(false)}
          >
            <Image
              source={{uri:selectedImage}}
              style={{
                width: "90%",
                height: "70%",
              }}
              contentFit="contain"
            />
          </Pressable>
        </Modal>


        {/* VUE DONNEES  -------------------------------------------------------------*/}
        <View style={annonceDetailStyles.containerId}>
          {/* Colonne gauche */}
          <View style={annonceDetailStyles.leftColumn}>

            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
                <Ionicons name="home" size={10} color={COLORS.white} />
              </LinearGradient>
              <Text style={annonceDetailStyles.sectionTitle}>{annonce[0].type}</Text>            
            </View>

            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
                <Ionicons name="flame-outline" size={10} color={COLORS.white} />
              </LinearGradient>
              <Text style={annonceDetailStyles.sectionTitle}>{annonce[0].chauffage}</Text>
            </View>       

             <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
                <Ionicons name="grid-outline" size={10} color={COLORS.white} />
              </LinearGradient>
              <Text style={annonceDetailStyles.sectionTitle}>{annonce[0].pieces} pieces</Text>
            </View>   
            
            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
                <Ionicons name="expand-outline" size={10} color={COLORS.white} />
              </LinearGradient>
              <Text style={annonceDetailStyles.sectionTitle}>{annonce[0].surface} m2</Text>         
            </View>

            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
                <Ionicons name="logo-euro" size={10} color={COLORS.white} />
              </LinearGradient>
              <Text style={annonceDetailStyles.sectionTitle}>{Number(annonce[0].prix).toLocaleString("fr-FR")}</Text>        
            </View>                        

          </View>

          {/* Colonne droite DPE GES */}
          <View style={annonceDetailStyles.rightColumn}>

            <View style={annonceDetailStyles.rightBox}>

              <LinearGradient
                colors={["orange", "orange"]}
                style={annonceDetailStyles.sectionIcon}
              >
                <Text style={{ color: COLORS.black, fontSize: 10, fontWeight: "bold" }}>
                  DPE
                </Text>
              </LinearGradient>

              <Pressable
                onPress={() => {
                  setSelectedImage(dpeImages[annonce[0].dpe] ?? dpeImages[""]);
                  setVisible(true);
                }}
              >
                <Image
                  source={dpeImages[annonce[0].dpe] ?? dpeImages[""]}
                  style={annonceDetailStyles.imageContainerDpeGes}
                  contentFit="contain"
                />
              </Pressable>
            </View>

            <View style={annonceDetailStyles.rightBox}>
              <LinearGradient
                colors={["orange", "orange"]}
                style={annonceDetailStyles.sectionIcon}
              >
                <Text style={{ color: COLORS.black, fontSize: 10, fontWeight: "bold" }}>
                  GES
                </Text>
              </LinearGradient>

              <Pressable
                onPress={() => {
                  setSelectedImage(dpeImages[annonce[0].ges] ?? gesImages[""]);
                  setVisible(true);
                }}
              >
                <Image
                  source={dpeImages[annonce[0].ges] ?? gesImages[""]}
                  style={annonceDetailStyles.imageContainerDpeGes}
                  contentFit="contain"
                />
              </Pressable>
            </View>

          </View>
        </View>


        {/* -------------------------------------- */}

        { /* VUE INFORMATIONS ------------------------------------------------*/}
        <View style={annonceDetailStyles.sectionContainer}>
          <View style={annonceDetailStyles.statCardInfos}>
            <LinearGradient colors={["blue", "blue"]} style={annonceDetailStyles.statIconContainer}>
              <Ionicons name="information" size={20} color={COLORS.white} />
            </LinearGradient>
            <Text style={annonceDetailStyles.statValueInfos}>{annonce[0].infos}</Text>
          </View>
        </View>
          
        {/* INSTRUCTIONS CONTACT -------------------------------------------------*/}
        <View style={annonceDetailStyles.sectionContainerContact}>
          <View style={annonceDetailStyles.sectionTitleRow}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon} >
              <Ionicons name="mail" size={16} color={COLORS.white} />
            </LinearGradient>
            <View>
              <Text style={annonceDetailStyles.countText}>{userMail}</Text> 
            </View>
          </View>
        </View>
        
      </ScrollView>

    </View>

  ); // end return

}; // end fonction

export default AnnonceDetailScreen;
