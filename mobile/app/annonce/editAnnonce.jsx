import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, Modal, Pressable, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";
import BoxSelect from "../../components/boxSelect";
import LoadingSpinner from "../../components/LoadingSpinner";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";

const AnnonceEdit = () => {
  const { id: initialAnnonceId } = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();
  const { user } = useUser();
  const userId = user?.id;

  const [loading, setLoading] = useState(false);
  const [annonce, setAnnonce] = useState({ id: initialAnnonceId || null });
  const [formattedDate, setFormatDate] = useState(new Date().toLocaleDateString("fr-FR"));
  const [showPhotoModal, setShowPhotoModal] = useState(false);

  // Champs annonce
  const [type, setType] = useState("Type");
  const [chauffage, setChauffage] = useState("Chauffage");
  const [dpe, setDpe] = useState("DPE");
  const [ges, setGes] = useState("GES");
  const [pieces, setPieces] = useState("");
  const [surface, setSurface] = useState("");
  const [prix, setPrix] = useState("");
  const [infos, setInfos] = useState("");

  // Grille 2x3 pour images
  const [grid, setGrid] = useState([
    [null, null, null],
    [null, null, null],
  ]);

  // -------------------- Création de l'annonce --------------------
  const fValider = async () => {
    try {
      if (!type || !chauffage || !pieces || !surface || !prix || !userId || !dpe || !ges) {
        return Alert.alert("Erreur", "Veuillez remplir tous les champs obligatoires !");
      }

      setLoading(true);

      const response = await fetch(`${API_URL}/annonces`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, chauffage, pieces, surface, prix, userId, dpe, ges, infos }),
      });

      if (!response.ok) throw new Error("Erreur création annonce");

      const newAnnonce = await response.json();
      setAnnonce(newAnnonce);

      //Alert.alert("Annonce créée", "Ajoutez maintenant les photos");

      // 👉 OUVRE LA MODAL PHOTOS
      setShowPhotoModal(true);

    } catch (err) {
      console.log("Erreur création annonce:", err.message,err);
      Alert.alert("Erreur", "Impossible de créer l'annonce.");
    } finally {
      setLoading(false);
    }
  };


  // -------------------- Upload image --------------------
  const pickAndUpload = async (position) => {
    if (!annonce.id) return Alert.alert("Erreur", "Veuillez créer l'annonce avant d'ajouter des images.");

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // fonctionne même si déprécié
        quality: 0.7,
      });

      if (result.canceled || !result.assets?.length) return;

      const uri = result.assets[0].uri;
      const fileName = `photo-${Date.now()}.jpg`;

      const formData = new FormData();
      formData.append("image", {
        uri,
        name: `photo-${Date.now()}.jpg`,
        type: "image/jpeg",
      });
      formData.append("annonceId", annonce.id.toString());
      formData.append("position", position.toString());

      //const res = await fetch(`${API_URL}/photos/upload`, {
      const res = await fetch(`${API_URL}/photos/upload`, {

        method: "POST",
        body: formData,
        // ❌ Ne mets pas Content-Type, Expo le fait automatiquement
      });

      if (!res.ok) throw new Error("Erreur serveur lors de l'upload");

      const data = await res.json();
      if (!data.photo?.url) throw new Error("Réponse invalide du serveur");

      // Mettre à jour la grille
      setGrid(prev => {
        const newGrid = [...prev];
        const row = Math.floor((position - 1) / 3);
        const col = (position - 1) % 3;
        newGrid[row][col] = { url: data.photo.url };
        return newGrid;
      });

      console.log("PHOTO SAUVÉE:", data.photo.url);

    } catch (err) {
      console.error("Erreur upload photo:", err);
      Alert.alert("Erreur", "Impossible de téléverser l'image");
    }
  };

  console.log("---editAnnonce.jsx---");

  //-------------------

  if (loading) return <LoadingSpinner message="Chargement de l'annonce..." />;

  // -------------------- Affichage --------------------
  return (
    <View style={annonceDetailStyles.container}>
      <ScrollView keyboardShouldPersistTaps="always">

        {/* BOUTON RETOUR */}
        <View style={annonceDetailStyles.floatingButtons}>
          <TouchableOpacity style={annonceDetailStyles.floatingButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity> 
        </View>

        {/* DATE */}
        <View style={annonceDetailStyles.numDateBox}>
          <Text style={[annonceDetailStyles.sectionNumber, { paddingLeft: 10 }]}>
            Date : {formattedDate}
          </Text>            
        </View>

        {/* GRILLE 2x3 IMAGES 
        <View style={annonceDetailStyles.gridContainer2}>
          {grid.map((row, rowIndex) => (
            <View key={rowIndex} style={{ flexDirection: 'row' }}>
              {row.map((cell, colIndex) => {
                const photoNumber = rowIndex * row.length + colIndex + 1;
                return (
                  <TouchableOpacity
                    key={colIndex}
                    style={annonceDetailStyles.cell}
                    onPress={() => pickAndUpload(photoNumber)}
                  >
                    {cell ? (
                      <Image source={{ uri: cell.url }} style={annonceDetailStyles.image} />
                    ) : (
                      <Text>Photo {photoNumber}</Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
*/}
        {/* FORMULAIRE ANNONCE */}
        <View style={annonceDetailStyles.containerId}>

          {/* Colonne gauche */}
          <View style={annonceDetailStyles.leftColumn}>
            <BoxSelect numBox={"1"} type={type} setType={setType} chauffage={chauffage} setChauffage={setChauffage} />
            
            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon}>
                <Ionicons name="grid-outline" size={10} color={COLORS.white} />
              </LinearGradient>
              <TextInput style={annonceDetailStyles.styleInput} placeholder="Pieces" value={pieces} onChangeText={setPieces} keyboardType="numeric" />
              {pieces !== "" && (
                <Text style={[{marginTop: 3, fontSize: 14, color: "black",}]}> pieces</Text>
              )}
            </View>      
            
            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon}>
                <Ionicons name="expand-outline" size={10} color={COLORS.white} />
              </LinearGradient>
              <TextInput style={annonceDetailStyles.styleInput} placeholder="Surface" value={surface} onChangeText={setSurface} keyboardType="numeric" />
              {surface !== "" && (
                <Text style={[{marginTop: 3, fontSize: 14, color: "black",}]}> M2</Text>
              )}   
            </View>       

            <View style={annonceDetailStyles.leftBox}>
              <LinearGradient colors={["#9C27B0", "#673AB7"]} style={annonceDetailStyles.sectionIcon}>
                <Ionicons name="logo-euro" size={10} color={COLORS.white} />
              </LinearGradient>
              <TextInput style={annonceDetailStyles.styleInput} placeholder="Prix" value={prix} onChangeText={setPrix} keyboardType="numeric" />
              {prix !== "" && (
                <Text style={[{marginTop: 3, fontSize: 14, color: "black",}]}> €</Text>
              )}    
            </View>   
          </View>

          {/* Colonne droite DPE GES */}
          <View style={annonceDetailStyles.rightColumn}>
            <View style={annonceDetailStyles.rightBox}>
              <BoxSelect numBox={"2"} dpe={dpe} setDpe={setDpe} />
            </View>
            <View style={annonceDetailStyles.rightBox}>
              <BoxSelect numBox={"3"} ges={ges} setGes={setGes} />
            </View>          
          </View>

        </View>

        {/* INFOS SUPPLEMENTAIRES */}
        <View style={annonceDetailStyles.sectionContainer}>
          <View style={annonceDetailStyles.statCardInfos}>
            <LinearGradient colors={["blue", "blue"]} style={annonceDetailStyles.statIconContainer}>
              <Ionicons name="information" size={20} color={COLORS.white} />
            </LinearGradient>
            <TextInput
              style={{ flex: 1, fontSize: 14, color: "#000", textAlignVertical: "top", padding: 8, minHeight: 60 }}
              multiline
              value={infos}
              onChangeText={setInfos}
              placeholder="Entrez + d'informations"
              placeholderTextColor="black"
            />
          </View>
        </View>
        
        {/* BOUTON CREER */}
        <View style={{ margin:10, alignItems:"center" }}>
          <Pressable
            onPress={fValider}
            style={{ backgroundColor: "lightgreen", borderRadius: 8, width: 65, padding: 5, alignItems: "center", borderWidth:1, borderColor:"black" }}
          >
            <Text style={{ color: "black", fontWeight: "bold", fontSize:20 }}>Créer</Text>
          </Pressable>
        </View>


        <Modal visible={showPhotoModal} animationType="slide" transparent>
          <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "center" }}>
            <View style={{ backgroundColor: "white", margin: 20, borderRadius: 10, padding: 15 }}>

              <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
                Ajoutez les photos
              </Text>

              {/* GRILLE IMAGES */}
              <View style={annonceDetailStyles.gridContainer2}>
                {grid.map((row, rowIndex) => (
                  <View key={rowIndex} style={{ flexDirection: 'row' }}>
                    {row.map((cell, colIndex) => {
                      const photoNumber = rowIndex * row.length + colIndex + 1;
                      return (
                        <TouchableOpacity
                          key={colIndex}
                          style={annonceDetailStyles.cell}
                          onPress={() => pickAndUpload(photoNumber)}
                        >
                          {cell ? (
                            <Image source={{ uri: cell.url }} style={annonceDetailStyles.image} />
                          ) : (
                            <Text>Photo {photoNumber}</Text>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                ))}
              </View>

              {/* BOUTONS */}
              <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 15 }}>
                <Pressable
                  onPress={() => setShowPhotoModal(false)}
                  style={{ backgroundColor: "lightgray", padding: 10, borderRadius: 6 }}
                >
                  <Text>Annuler</Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    setShowPhotoModal(false);
                    Alert.alert("Annonce complète !");
                    router.replace("/monCompte");
                  }}
                  style={{ backgroundColor: "lightgreen", padding: 10, borderRadius: 6 }}
                >
                  <Text style={{ fontWeight: "bold" }}>Valider</Text>
                </Pressable>
              </View>

            </View>
          </View>
        </Modal>

      </ScrollView>
    </View>
  );
};

export default AnnonceEdit;
