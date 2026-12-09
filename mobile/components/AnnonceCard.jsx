import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { annonceCardStyles } from "../assets/styles/home.styles";

export default function RecipeCard({ profils }) {
  const router = useRouter();

  // URL de fallback si profils.image est vide ou invalide
  const [imageUri, setImageUri] = useState(
    require("../assets/images/default.png")
  );
/*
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
*/
  //----------------------------------------------------

  console.log("profils photos: " + profils.prenom + "-"+ profils.photos[0]) ;

  return (
    <TouchableOpacity
      style={annonceCardStyles.container}
      onPress={() => router.push(`/profils/${profils.id}`)}
      activeOpacity={0.8}
    >
      <View style={[annonceCardStyles.imageContainer,profils.valide == true && { backgroundColor: "yellow" }]}>    
       
        {profils.valide !== true && ( 
          <Text style={{marginLeft:10,fontWeight:"bold",color:"red"}}>En cours</Text>    
        )}

        <Text style={annonceCardStyles.title} numberOfLines={1}>
          {profils.id} - {profils.prenom}                      {profils.age} ans
        </Text>

        <Image
          source={JSON.stringify(profils.photos).split(",")[0].repeat(1).replace(/[\[\]"]+/g, '') || require("../assets/images/default.png")}
          style={annonceCardStyles.image}
          contentFit="cover"
          transition={300}
        />
      </View>

      <View style={annonceCardStyles.content}>
          {profils.departement && (
            <View style={annonceCardStyles.superficieContainer}>
              <Text style={annonceCardStyles.superficeText}>
                {profils.departement}
              </Text>
            </View>
          )}
        
          <Image
            style={{
              width: 50,
              height: 22,
            }}
            source={
             profils.secondeNationalite === "Tunisienne"
                ? require('../assets/images/franceTunisie.png')
                : profils.secondeNationalite === "Marocaine"
                ? require('../assets/images/franceMaroc.png')
                : require('../assets/images/franceAlgerie.png')
            }
          />


      </View>
    </TouchableOpacity>
  );
}
