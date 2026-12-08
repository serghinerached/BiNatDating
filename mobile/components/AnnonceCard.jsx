import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { annonceCardStyles } from "../assets/styles/home.styles";
import { API_URL } from "../constants/api";

export default function RecipeCard({ annonce }) {
  const router = useRouter();

  // URL de fallback si annonce.image est vide ou invalide
  const [imageUri, setImageUri] = useState(
    require("../assets/images/default.png")
  );

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const res = await fetch(`${API_URL}/photos/${annonce.id}/1`);

        const photos = await res.json();

        if (photos.length > 0 && photos[0].url) {
          setImageUri({ uri: photos[0].url });
        }
      } catch (error) {
        console.log("Erreur chargement image", error);
      }
    };

    fetchPhoto();
  }, [annonce.id]);

  //----------------------------------------------------

  return (
    <TouchableOpacity
      style={annonceCardStyles.container}
      onPress={() => router.push(`/annonce/${annonce.id}`)}

      activeOpacity={0.8}
    >
      <View
        style={[
          annonceCardStyles.imageContainer,
          annonce.valide !== true && { backgroundColor: "yellow" },
        ]}
      >    
       
        {annonce.valide !== true && ( 
          <Text style={{marginLeft:10,fontWeight:"bold",color:"red"}}>En cours</Text>    
        )}
        <Text style={annonceCardStyles.title} numberOfLines={1}>
          {annonce.id} - {annonce.type}    {annonce.prix} €
        </Text>

        <Image
          source={imageUri}
          style={annonceCardStyles.image}
          contentFit="cover"
          transition={300}
        />
      </View>

      <View style={annonceCardStyles.content}>
        <View style={annonceCardStyles.footer}>
          {annonce.surface && (
            <View style={annonceCardStyles.superficieContainer}>
              <Text style={annonceCardStyles.superficeText}>
                {annonce.surface} m²
              </Text>
            </View>
          )}
          {annonce.pieces && (
            <View style={annonceCardStyles.piecesContainer}>
              <Text style={annonceCardStyles.piecesText}>
                {annonce.pieces} pieces
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
