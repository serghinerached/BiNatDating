import { useUser } from "@clerk/clerk-expo";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";


const AnnonceDetailScreen = () => {
  const { id, profilData, myProfilId } = useLocalSearchParams();

  // profil reçu du fichier 1 : aucune lecture de la table
  const [profil, setProfil] = useState(() =>
    profilData ? [JSON.parse(profilData)] : []
  );

  console.log("---[id].jsx---");
  console.log("profil[Id] et myProfilId : " + id + " - " + myProfilId )

  const router = useRouter();

  const [formattedDate,setFormatDate] = useState();
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const { user } = useUser();
  const userId = user?.id;
  const [userMail, setUserMail] = useState([]);
  const [photosProfil, setPhotosProfil] = useState([]);
  const [isMyProfil,setIsMyProfil] = useState(false);


  // FORMAT DATE
  useEffect(() => {

    if (!profil?.length) return;
    const p = profil[0];

    // format date
    setFormatDate(new Date(p.createdAt).toLocaleDateString("fr-FR"));

    // get mail user
    setUserMail(p.email);

    // get photos
    setPhotosProfil(
      Array.isArray(p.photos) ? p.photos : (p.photos ?? "").split(",")
    );

    console.log("My clerck user Id : " + userId);

    setIsMyProfil(p.userId === userId);

  }, [profil, userId]); // fin useeffect

  //-----------------------------------------------------------

  const handleDelete = async () => {
    try {
      // remove from profils
      const response = await fetch(`${API_URL}/profils/${profil[0].id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Echec de suppression comme profil !");   
      Alert.alert("profil supprimé !")             
      router.replace("/monCompte"); 
    } catch (error) {
      console.error("Erreur suppression profil:", error);
      Alert.alert("Error", `Erreur suppression profil`);
    } 
  }; // fin delete

  //--------------------------------------

  const handleUpdate = async () => {};

  //--------------------------------------

  const blockUser = async () => {
    Alert.alert("Blocage", "Pas encore implémenté");
  };

  //---------------------------------------------------------

  // nettoyage URL images
  const cleanImageUrl = (url) => {
    if (!url || typeof url !== "string") return null;

    const cleanUrl = url.trim();

    if (cleanUrl.startsWith("http://") || cleanUrl.startsWith("https://")) {
      return cleanUrl;
    }

    return null;
  };

  const isAdmin = userMail === "serghinerached@yahoo.fr";
  const photosProfilClean = photosProfil.map(photo => cleanImageUrl(photo)).filter(photo => photo !== null);

  //----------------------------
  // for test
  const contientId = (champ, id) => id != null && String(champ ?? "").split(",").map((s) => s.trim()).includes(String(id));
  const isUserBlocked = contientId(profil[0]?.jesuisbloquepar, myProfilId)
  const isUserLikedByMe = contientId(profil[0]?.jesuislikepar, myProfilId)
  const isMatched = contientId(profil[0]?.matches, myProfilId)

  console.log(profil[0]?.jesuisbloquepar,isUserBlocked);
 //******************************************* */

  if (!profil[0]) return <Text>Profil introuvable</Text>;


  return (
    
    <View style={annonceDetailStyles.container}>
      <ScrollView>

        {/* VUE BOUTON HAUT ------------------------------------------------------- */}
        <View style={annonceDetailStyles.floatingButtons}>

          {/* icone retour */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.white} />
          </TouchableOpacity> 
          <Text style={{fontSize:30,marginLeft:50,fontWeight:"bold"}}>{profil[0].prenom}</Text>
        </View>

        {/* Vue Num et date */}
        <View style={annonceDetailStyles.numDateBox}>
          <LinearGradient colors={["yellow", "yellow"]} style={{width: 45,height: 20,borderRadius: 16,justifyContent: "center",
              alignItems: "center",}} >
            <Text>N°{profil[0].id}</Text>   
          </LinearGradient>
          <Text style={annonceDetailStyles.sectionNumber}>Publié le {formattedDate}</Text>   
        </View>

        {/* IMAGE */}
        <View style={annonceDetailStyles.gridContainer}>
          {photosProfilClean.map((photo, index) => (
            <Pressable
              key={index}
              style={annonceDetailStyles.imageContainer}
              onPress={() => {
                setSelectedImage(photo);
                setVisible(true);
              }}
            >
              <Image
                source={{ uri: photo}}
                style={annonceDetailStyles.gridImage}
                contentFit="cover"
              />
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
        <View style={annonceDetailStyles.leftColumn}>

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 40, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center",}} >
              <Text style={{color:"white",fontWeight:"bold"}}>Age</Text>
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionTitle}>{profil[0].age} ans</Text>            
          </View>

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 100, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center",padding:5}}  >
              <Text style={{color:"white",fontWeight:"bold"}}>Département</Text>        
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionTitle}>{profil[0].departement}</Text>
          </View>       

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 110, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center",padding:5}} >
              <Text style={{color:"white",fontWeight:"bold"}}>2de nationalité</Text>        
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionTitle}>{profil[0].secondeNationalite}</Text>
          </View>   

        </View>

          { /* VUE INFORMATIONS ------------------------------------------------*/}
        <View style={{marginLeft:25,marginTop:20,borderWidth:1,width:"90%",padding:5,borderRadius:12}}>
          <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 110, height: 30, borderRadius: 16,justifyContent: "center",
              alignItems: "center",padding:5}} >
            <Text style={{color:"white",fontWeight:"bold"}}>Mon profil et Mes attentes</Text>        
          </LinearGradient>
          <Text style={{ fontSize: 15,fontWeight: "bold",color: COLORS.black, marginTop:5,marginLeft:5}}>{profil[0].attentes}</Text>
        </View>   
                    
        {/* ACTIONS -------------------------------------------------*/}

        {!isUserBlocked ?
        <Pressable onPress={() => blockUser()}
            style={{borderWidth:1,backgroundColor:"white",padding:10,flexDirection:"row",
            alignItems:'center',borderRadius:20,width:90,gap:5,marginLeft:15,marginTop:20}}>
          <Text style={{fontSize:14,fontWeight:"bold",color:"black"}}>Bloquer</Text>
          <MaterialIcons name="block" size={20} color="black" />
        </Pressable>
        :
        <Pressable onPress={() => blockUser()}
            style={{borderWidth:1,backgroundColor:"black",padding:7,flexDirection:"row",
            alignItems:'center',borderRadius:20,width:105,gap:5,marginLeft:15,marginTop:20}}>
          <Text style={{fontSize:14,fontWeight:"bold",color:"white"}}>Debloquer</Text>
          <MaterialIcons name="block" size={20} color="white" />
        </Pressable>
        }
        
      </ScrollView>

    </View>

  ); // end return

}; // end fonction

export default AnnonceDetailScreen;