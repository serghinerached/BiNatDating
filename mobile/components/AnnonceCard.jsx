import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { annonceCardStyles } from "../assets/styles/home.styles";
import { useMyProfil } from "../context/MyProfilContext";

export default function RecipeCard({ profils: profilProp, myProfil }) {
 const { profilsMaj } = useMyProfil();
  const profils = profilsMaj[profilProp.id] ?? profilProp;
  // ... tout le reste identique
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

  const contientId = (champ, id) => id != null && String(champ ?? "").split(",").map((s) => s.trim()).includes(String(id));
  const isMatch = contientId(profils.matches, myProfil?.id)
  const isIlike = contientId(profils.jesuislikepar, myProfil?.id)
  const isImliked = contientId(profils.jailike, myProfil?.id)
  const isIBlock = contientId(myProfil.jaibloque, profils?.id)

  //***************************************************************************** */

  return (
    <TouchableOpacity style={annonceCardStyles.container}
    //  onPress={() => router.push(`/profils/${profils.id}`)}
     onPress={() =>
      router.push({
        pathname: "/profils/[id]",
        params: {
          id: profils.id,                        // exigé par la route [id]
          profilData: JSON.stringify(profils),   // tout son profil
          myProfilId: myProfil?.id, 
          myProfilEmail: myProfil?.email             // ton id seulement
        },
      })
    }
      activeOpacity={0.8}
    >
      <View style={[annonceCardStyles.imageContainer]}>
        {/*  <View style={[annonceCardStyles.imageContainer,profils.valide == true && { backgroundColor: "yellow" }]}>   */} 
       
        <View style={{flexDirection:"row"}}>
          {profils.valide !== true && ( 
            <Text style={{marginLeft:10,fontWeight:"bold",color:"red"}}>En cours</Text>    
          )}
          
          <Text style={annonceCardStyles.title} numberOfLines={1}>
            {profils.prenom}         {profils.age} ans     
          </Text>
          {isMatch ? <AntDesign name="heart" size={17} color="red" style={{alignSelf:"center",marginLeft:30}}/>
            : isIlike ? <AntDesign name="like" size={17} color="red" style={{alignSelf:"center",marginLeft:30}} />
            : isImliked ? <AntDesign name="like" size={17} color="blue" style={{alignSelf:"center",marginLeft:30}} />
            : isIBlock ? <MaterialIcons name="block" size={17} color="black" style={{alignSelf:"center",marginLeft:30}}/>
            : null  
          }
        </View>

        <Image
          source={JSON.stringify(profils.photos).split(",")[0].repeat(1).replace(/[\[\]"]+/g, '') || require("../assets/images/default.png")}
          style={annonceCardStyles.image}
          contentFit="cover"
          transition={300}
        />
      </View>

      <View style={annonceCardStyles.content}>
        <Text style={annonceCardStyles.departementText}>
          {profils.departement}
        </Text>
      
        <Image style={{width: 50,height: 20,marginTop:17 }}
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
