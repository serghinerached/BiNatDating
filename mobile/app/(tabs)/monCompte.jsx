import { useUser } from "@clerk/clerk-expo";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";
import { useMyProfil } from "../../context/MyProfilContext";

const MonCompteScreen = () => {
  const { user } = useUser();
  const router = useRouter();
  const userId = user?.id;
  const { myProfil, setMyProfil } = useMyProfil();  // à avoir

  console.log("---MonCompteScreen.jsx---");
  console.log("myProfil id : " + myProfil?.id);

  const [formattedDate,setFormatDate] = useState();
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [photosProfil, setPhotosProfil] = useState([]);
  const [isMyProfil,setIsMyProfil] = useState(false);

  // pour edition
  const [isEditing, setIsEditing] = useState(false);
  const [editAge, setEditAge] = useState("");
  const [editDepartement, setEditDepartement] = useState("");
  const [editAttentes, setEditAttentes] = useState("");
  const [deptModalVisible, setDeptModalVisible] = useState(false);

  const optionsDepartement = ["Ariege","Aude","Aveyron","Haute-Garonne","Paris","Tarn","Var","Vaucluse"];

  const toggleEdit = () => {
    if (isEditing) {
      setIsEditing(false); // annule
      return;
    }
    setEditAge(String(myProfil.age ?? ""));
    setEditDepartement(myProfil.departement ?? "");
    setEditAttentes(myProfil.attentes ?? "");
    setIsEditing(true);
  };

  //-------EDIT-------------------

  const [saving, setSaving] = useState(false);

  const handleModifier = async () => {
    const age = Number(editAge);
    if (!age || age < 18 || age > 99) {
      Alert.alert("Âge invalide", "Entre un âge entre 18 et 99.");
      return;
    }
    if (!editDepartement) {
      Alert.alert("Département", "Choisis un département.");
      return;
    }

    try {
      setSaving(true);
      const response = await fetch(`${API_URL}/profils/${myProfil.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age,
          departement: editDepartement,
          attentes: editAttentes,
        }),
      });
      if (!response.ok) throw new Error("Echec de la mise à jour");

      const updated = await response.json();
      setMyProfil(updated);   // le Context est mis à jour : tous les écrans voient la modif
      setIsEditing(false);    // retour en mode normal
      Alert.alert("Profil mis à jour !");
    } catch (error) {
      console.log("Erreur update profil :", error.message);
      Alert.alert("Erreur", "Impossible de modifier le profil.");
    } finally {
      setSaving(false);
    }
  };

  //------------------------------

  const inputStyle = {
    borderWidth: 1, borderColor: "#673AB7", borderRadius: 8, backgroundColor: "white",
    paddingHorizontal: 8, paddingVertical: 4, fontSize: 15, fontWeight: "bold", color: COLORS.black,
  };

  //---------------------------------

  // FORMAT DATE
  useEffect(() => {
    if (!myProfil) return;

    setFormatDate(new Date(myProfil.createdAt).toLocaleDateString("fr-FR"));
    setPhotosProfil(
      Array.isArray(myProfil.photos) ? myProfil.photos : (myProfil.photos ?? "").split(",")
    );
    setIsMyProfil(myProfil.userId === userId);
  }, [myProfil, userId]);
  //--------------------------------------

  // nettoyage URL images
  const cleanImageUrl = (url) => {
    if (!url || typeof url !== "string") return null;

    const cleanUrl = url.trim();

    if (cleanUrl.startsWith("http://") || cleanUrl.startsWith("https://")) {
      return cleanUrl;
    }

    return null;
  };

  const photosProfilClean = photosProfil.map(photo => cleanImageUrl(photo)).filter(photo => photo !== null);
 
 //******************************************* */

  if (!myProfil) return <Text>Profil introuvable</Text>;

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
          <Text style={{fontSize:30,marginLeft:50,marginRight:10,fontWeight:"bold"}}>{myProfil.prenom}</Text>
    
          <Pressable onPress={toggleEdit}>
            <AntDesign name="edit" size={20} color={isEditing ? "red" : "black"} style={{marginLeft:10}} />
          </Pressable>
          <Pressable onPress={() => deleteUser()} hitSlop={10} style={{marginLeft:10}} >
            <AntDesign name="delete" size={20} color="gray"  />
          </Pressable>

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
              <Text>N°{myProfil.id}</Text>   
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionNumber}>Publié le {formattedDate}</Text>   
          </View>

           <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 47, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center"}} >
              <Text style={{color:"white",fontWeight:"bold"}}>Genre</Text>
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionTitle}>{myProfil.genre}</Text>            
          </View>

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 40, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center",}} >
              <Text style={{color:"white",fontWeight:"bold"}}>Age</Text>
            </LinearGradient>
            {isEditing ? (
              <TextInput value={editAge} onChangeText={setEditAge} keyboardType="number-pad"
                maxLength={2} style={[inputStyle, {width:60}]} />
            ) : (
              <Text style={annonceDetailStyles.sectionTitle}>{myProfil.age} ans</Text>
            )}          
          </View>

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 100, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center",padding:5}}  >
              <Text style={{color:"white",fontWeight:"bold"}}>Département</Text>        
            </LinearGradient>
            {isEditing ? (
              <Pressable onPress={() => setDeptModalVisible(true)} style={[inputStyle, {minWidth:140}]}>
                <Text style={{fontWeight:"bold"}}>{editDepartement || "Choisir"} ▾</Text>
              </Pressable>
            ) : (
              <Text style={annonceDetailStyles.sectionTitle}>{myProfil.departement}</Text>
            )}
          </View>       

          <Modal visible={deptModalVisible} transparent animationType="fade">
            <Pressable style={{flex:1, backgroundColor:"rgba(0,0,0,0.5)", justifyContent:"center", alignItems:"center"}}
              onPress={() => setDeptModalVisible(false)}>
              <View style={{backgroundColor:"white", borderRadius:16, minWidth:240, paddingVertical:10}}>
                {optionsDepartement.map((d) => (
                  <TouchableOpacity key={d} style={{paddingVertical:12, paddingHorizontal:20}}
                    onPress={() => { setEditDepartement(d); setDeptModalVisible(false); }}>
                    <Text style={{fontWeight: editDepartement === d ? "700" : "400"}}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Pressable>
          </Modal>

          <View style={annonceDetailStyles.leftBox}>
            <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 110, height: 30, borderRadius: 16,justifyContent: "center",
                alignItems: "center",padding:5}} >
              <Text style={{color:"white",fontWeight:"bold"}}>2de nationalité</Text>        
            </LinearGradient>
            <Text style={annonceDetailStyles.sectionTitle}>{myProfil.secondeNationalite}</Text>
          </View>   

        </View>

          { /* VUE INFORMATIONS ------------------------------------------------*/}
        <View style={{marginLeft:15,marginTop:10,width:"90%",padding:5,borderRadius:12}}>
          <LinearGradient colors={["#9C27B0", "#673AB7"]} style={{ width: 130, height: 30, borderRadius: 16,justifyContent: "center",
              alignItems: "center",padding:5}} >
            <Text style={{color:"white",fontWeight:"bold"}}>Profil et Attentes</Text>        
          </LinearGradient>
          {isEditing ? (
            <TextInput value={editAttentes} onChangeText={setEditAttentes} multiline
              style={[inputStyle, {marginTop:5, minHeight:80, textAlignVertical:"top"}]} />
          ) : (
            <Text style={{ fontSize: 15,fontWeight: "bold",color: COLORS.black, marginTop:5,marginLeft:5}}>{myProfil.attentes}</Text>
          )}        
        </View>   

        {/* BOUTONS ANNULER / MODIFIER, en bas à droite */}
        {isEditing && (
          <View style={{flexDirection:"row", justifyContent:"flex-end", gap:10, marginRight:20, marginTop:20, marginBottom:30}}>

            <TouchableOpacity onPress={() => setIsEditing(false)} disabled={saving}
              style={{backgroundColor:"white", borderWidth:1, borderColor:"#673AB7", paddingVertical:10, paddingHorizontal:25, borderRadius:20, opacity: saving ? 0.5 : 1}}>
              <Text style={{color:"#673AB7", fontWeight:"bold", fontSize:16}}>Annuler</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleModifier} disabled={saving}
              style={{backgroundColor:"#673AB7", paddingVertical:10, paddingHorizontal:25, borderRadius:20, opacity: saving ? 0.5 : 1}}>
              <Text style={{color:"white", fontWeight:"bold", fontSize:16}}>{saving ? "..." : "Modifier"}</Text>
            </TouchableOpacity>

          </View>
        )}
                            
      </ScrollView>

    </View>

  ); // end return

}; // end fonction

export default MonCompteScreen;