import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";

import { annonceDetailStyles } from "../../assets/styles/annonce-detail.styles";

const AnnonceDetailScreen = () => {
    console.log("test 1 OK");

  const { id: annonceId } = useLocalSearchParams();
  const router = useRouter();

  const [annonce, setAnnonce] = useState(null);

  useEffect(() => {
    // Fetch réel ou mock temporaire
    const fetchAnnonce = async () => {
      try {
        console.log("test 2 OK");

        const response = await fetch(`http://10.12.5.8:5001/api/annonces/4`);//${annonceId}`);
        if (!response.ok) throw new Error("Failed to fetch annonce");
        const data = await response.json();
        setAnnonce(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAnnonce();
  }, [annonceId]);

  if (!annonce) return null; 

  return (
    <View style={annonceDetailStyles.container}>
      <ScrollView>
        <View style={annonceDetailStyles.headerContainer}>
          <Text>TEST</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default AnnonceDetailScreen;
