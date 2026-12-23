import { useUser } from "@clerk/clerk-expo";
import { AntDesign, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";
import { useMyProfil } from "../../context/MyProfilContext";

const AnnonceDetailScreen = () => {
  const { id, profilData } = useLocalSearchParams();
  const { myProfil,setMyProfil, majProfil  } = useMyProfil();

  // profil reçu du fichier 1 : aucune lecture de la table
  const [profil, setProfil] = useState(() =>
    profilData ? [JSON.parse(profilData)] : []
  );

  console.log("---[id].jsx---");
  console.log("profil[Id] et myProfilId : " + id + " - " + myProfil?.id )

  const router = useRouter();

  const [formattedDate,setFormatDate] = useState();
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const { user } = useUser();
  const userId = user?.id;
  const [photosProfil, setPhotosProfil] = useState([]);
  const [isMyProfil,setIsMyProfil] = useState(false);


  // FORMAT DATE
  useEffect(() => {

    if (!profil?.length) return;
    const p = profil[0];

    // format date
    setFormatDate(new Date(p.createdAt).toLocaleDateString("fr-FR"));
    // get photos
    setPhotosProfil(
      Array.isArray(p.photos) ? p.photos : (p.photos ?? "").split(",")
    );

    console.log("My clerck user Id : " + userId);

    setIsMyProfil(p.userId === userId);

  }, [profil, userId]); // fin useeffect

  //--------------------------------------

  const blockUser = async (v) => {
    if (!myProfil?.id) return;
    try {
      const response = await fetch(`${API_URL}/profils/${id}/block`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          myId: myProfil.id,
          action: v === "yes" ? "block" : "unblock",
        }),
      });
      if (!response.ok) throw new Error("Echec du blocage");

      const data = await response.json();
      setMyProfil(data.me);      // mon profil à jour dans le Context
      setProfil([data.other]);   // l'effet recalcule Bloqué / Liker / Match
      majProfil(data.other);     // la carte de l'accueil verra la version à jour
    } catch (error) {
      console.log("Erreur blocage :", error.message);
      Alert.alert("Erreur", "Impossible de modifier le blocage.");
    }
  };

  //----------------------------------------------

  const likerUser = async (v) => {
    try {
      const response = await fetch(`${API_URL}/profils/${id}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          myId: myProfil.id,
          action: v === "yes" ? "like" : "unlike",
        }),
      });
      if (!response.ok) throw new Error("Echec du like");

      const data = await response.json();
      setMyProfil(data.me);        // mon profil à jour dans le Context
      setProfil([data.other]);     // son profil à jour : l'effet recalcule Liker / Match
      majProfil(data.other); 
    } catch (error) {
      console.log("Erreur like :", error.message);
      Alert.alert("Erreur", "Impossible de liker ce profil.");
    }
  };

  const chaterUser = async () => {
    Alert.alert("chat");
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

  const isAdmin = myProfil?.email === "serghinerached81@gmail.com";
  //const isAdmin = myProfilEmail === "serghinerached@yahoo.fr";

  const photosProfilClean = photosProfil.map(photo => cleanImageUrl(photo)).filter(photo => photo !== null);

  //----------------------------  
  const contientId = (champ, id) => id != null && String(champ ?? "").split(",").map((s) => s.trim()).includes(String(id));
  const [isUserBlocked, setUserBlocked] = useState(false);
  const [isUserLikedByMe, setUserLikedByMe] = useState(false);
  const [isMatched, setUserMatched] = useState(false);
  const [isUserLikeMe, setUserLikeMe] = useState(false);

  useEffect(() => {
    if (!myProfil?.id || !profil[0]) return;
    const p = profil[0];
    setUserBlocked(contientId(p.jesuisbloquepar, myProfil.id));
    setUserLikedByMe(contientId(p.jesuislikepar, myProfil.id));
    setUserMatched(contientId(p.matches, myProfil.id));
    setUserLikeMe(contientId(p.jailike, myProfil.id));
  }, [profil, myProfil?.id]);

  console.log("Mon mail et isAdmin : " + myProfil?.email + " = " + isAdmin);
  console.log(id + " bloqué par " + myProfil?.id + " (moi) = " + isUserBlocked );
  console.log(id + " liké par " + myProfil?.id + " (moi) = " + isUserLikedByMe );
  console.log(id + " a liké " + myProfil?.id + " (moi) = " + isUserLikeMe );
  console.log(id + " et " + myProfil?.id + " (moi) Match = " + isMatched );

 //******************************************* */

  if (!profil[0]) return <Text>Profil introuvable</Text>;

  return (
    
    <View style={annonceDetailStyles.container}>
      <ScrollView>

        {/* VUE PARTIE HAUT ------------------------------------------------------- */}
        <View style={annonceDetailStyles.floatingButtons}>

          {/* icone retour */}
          <TouchableOpacity style={annonceDetailStyles.floatingButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={COLORS.white} />
          </TouchableOpacity> 
          <Text style={{fontSize:30,marginLeft:50,marginRight:10,fontWeight:"bold"}}>{profil[0].prenom}</Text>

          { isAdmin ? ( // si Admin
            <>
            <Pressable onPress={() => navigation.navigate('EditFormulaire1',{myProfile:myProfil,currentProfile: profileUser}) } >
              <AntDesign name="edit" size={20} color="black" marginLeft={10} />
            </Pressable>
            <Pressable onPress={() => deleteUser()} hitSlop={10} style={{marginLeft:10}} >
              <AntDesign name="delete" size={20} color="gray"  />
            </Pressable>
            </>
            ) : null 
          }

          {!isUserBlocked ? 
            (
              isMatched ? 
              (
                <View style={{marginLeft:5,flexDirection: '1',borderWidth:1,borderColor:"black",borderRadius:20,padding:5,alignItems:"center",backgroundColor:"white"}}>
                  <Text style={{fontSize: 16,fontweight:"bold"}}>Match</Text>
                  <AntDesign name="heart" size={25} color="red" />
                </View>
              ) : (
                isUserLikeMe ?
                    <View style={{marginLeft:5,flexDirection: '1',borderWidth:1,borderColor:"black",borderRadius:20,padding:5,alignItems:"center",backgroundColor:"white"}}>
                      <Text style={{fontSize: 16,fontweight:"bold"}}>m'a liké</Text>
                      <AntDesign name="like" size={20} color="blue" />
                    </View>
                : null
              )
            ) : 
            null
          }
    
        </View>

        {/* ACTIONS -------------------------------------------------*/}
        <View style={{flexDirection:"row"}}>
          {isUserBlocked ? 
            (
             <Pressable onPress={() => blockUser("no")}
                style={{borderWidth:1,backgroundColor:"black",padding:5,flexDirection:"row",
                alignItems:'center',borderRadius:20,width:105,gap:5,marginLeft:15,marginTop:10}}>
              <Text style={{fontSize:14,fontWeight:"bold",color:"white"}}>Debloquer</Text>
              <MaterialIcons name="block" size={20} color="white" />
            </Pressable>
            ) : (
              <>
                <Pressable onPress={() => blockUser("yes")}
                    style={{borderWidth:1,backgroundColor:"white",padding:7,flexDirection:"row",
                    alignItems:'center',borderRadius:20,width:90,gap:5,marginLeft:15,marginTop:10}}>
                  <Text style={{fontSize:14,fontWeight:"bold",color:"black"}}>Bloquer</Text>
                  <MaterialIcons name="block" size={20} color="black" />
                </Pressable>

                {!isUserLikedByMe ? (
                  <Pressable onPress={() => likerUser("yes")}
                      style={{borderWidth:1,backgroundColor:"white",padding:8,flexDirection:"row",
                      alignItems:'center',borderRadius:20,width:75,gap:5,marginLeft:15,marginTop:10}}>
                    <Text style={{fontSize:14,fontWeight:"bold",color:"black"}}>Liker</Text>
                    <AntDesign name="like" size={20} color="red" />
                  </Pressable>
                ) : (
                  <Pressable onPress={() => likerUser("no")}
                      style={{borderWidth:1,backgroundColor:"red",padding:5,flexDirection:"row",
                      alignItems:'center',borderRadius:20,width:85,gap:5,marginLeft:15,marginTop:10}}>
                    <Text style={{fontSize:14,fontWeight:"bold",color:"white"}}>Deliker</Text>
                    <AntDesign name="like" size={20} color="white" />
                  </Pressable>
                )}

                 {isMatched ? (
                  <Pressable onPress={() => chaterUser()}
                      style={{borderWidth:1,backgroundColor:"white",padding:8,flexDirection:"row",
                      alignItems:'center',borderRadius:20,width:75,gap:5,marginLeft:15,marginTop:10}}>
                    <Text style={{fontSize:14,fontWeight:"bold",color:"black"}}>Chat</Text>
                    <MaterialIcons name="chat-bubble-outline" size={20} color="red" />
                  </Pressable>
                ) : (
                  null
                )}


              </>
            )
          }
          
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

          {/* Vue Num et date */}
          <View style={annonceDetailStyles.numDateBox}>
            <LinearGradient colors={["yellow", "yellow"]} style={{width: 45,height: 17,borderRadius: 16,justifyContent: "center",
                alignItems: "center",}} >
              <Text>N°{id}</Text>   
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionNumber}>Publié le {formattedDate}</Text>   
          </View>

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 47, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center"}} >
              <Text style={{color:"white",fontWeight:"bold"}}>Genre</Text>
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionTitle}>{profil[0].genre}</Text>            
          </View>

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
        <View style={{marginLeft:15,marginTop:10,width:"90%",padding:5,borderRadius:12}}>
          <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 130, height: 30, borderRadius: 16,justifyContent: "center",
              alignItems: "center",padding:5}} >
            <Text style={{color:"white",fontWeight:"bold"}}>Profil et Attentes</Text>        
          </LinearGradient>
          <Text style={{ fontSize: 15,fontWeight: "bold",color: COLORS.black, marginTop:5,marginLeft:5}}>{profil[0].attentes}</Text>
        </View>   
                            
      </ScrollView>

    </View>

  ); // end return

}; // end fonction

export default AnnonceDetailScreen;