import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { annonceDetailStyles } from "../assets/styles/annonce-detail.styles";
import { COLORS } from "../constants/colors";

const BoxSelect = ({ numBox, type, setType, chauffage, setChauffage, dpe, setDpe, ges, setGes }) => {

  const [openIndex, setOpenIndex] = useState(null);
  const [imageModal, setImageModal] = useState(null); // modal pour image agrandie

  const tabGeneral = [
    ["Appartement", "Maison"],
    ["Bois", "Electrique", "Fioul", "Gaz", "PAC"]
  ];

  const tabDpeGes = ["A", "B", "C", "D", "E", "F", "G","En cours"];

  const dataToRender = numBox === "1" ? tabGeneral : [tabDpeGes];

  const dpeImages = {
    A: require("../assets/images/DPE/DPE-A.png"),
    B: require("../assets/images/DPE/DPE-B.png"),
    C: require("../assets/images/DPE/DPE-C.png"),
    D: require("../assets/images/DPE/DPE-D.png"),
    E: require("../assets/images/DPE/DPE-E.png"),
    F: require("../assets/images/DPE/DPE-F.png"),
    G: require("../assets/images/DPE/DPE-G.png"),
    "En cours": require("../assets/images/DPE/inconnu.png"),
  };

  const gesImages = {
    A: require("../assets/images/GES/GES-A.png"),
    B: require("../assets/images/GES/GES-B.png"),
    C: require("../assets/images/GES/GES-C.png"),
    D: require("../assets/images/GES/GES-D.png"),
    E: require("../assets/images/GES/GES-E.png"),
    F: require("../assets/images/GES/GES-F.png"),
    G: require("../assets/images/GES/GES-G.png"),
    "En cours": require("../assets/images/GES/inconnu.png"),
  };

  const imageMap = numBox === "2" ? dpeImages : gesImages;

  return (
    <>
      {dataToRender.map((item1, index) => (
        <View key={index} style={annonceDetailStyles.leftBox1}>

          {/* Icône dynamique */}
          <LinearGradient
            colors={numBox === "1" ? ["#9C27B0", "#673AB7"] : ["orange", "orange"]}
            style={annonceDetailStyles.sectionIcon}
          >
            <Ionicons
              name={numBox === "1" ? "home" : "leaf-outline"}
              size={10}
              color={COLORS.white}
            />
          </LinearGradient>

          <View>
            {/* Bouton select */}
            <Pressable
              style={annonceDetailStyles.selectBox}
              onPress={() => setOpenIndex(index)}
            >
              <Text>
                {numBox === "1"
                  ? (index === 0 ? type : chauffage)
                  : numBox === "2" ? dpe
                  : numBox === "3" ? ges
                  : null}
              </Text>
            </Pressable>

            {/* Image du choix sélectionné (après sélection) */}
            {(numBox === "2" && dpeImages[dpe]) && (
              <Pressable onPress={() => setImageModal(dpeImages[dpe])}>
                <Image
                  source={dpeImages[dpe]}
                  style={annonceDetailStyles.imageContainerDpeGes}
                />
              </Pressable>
            )}
            {(numBox === "3" && gesImages[ges]) && (
              <Pressable onPress={() => setImageModal(gesImages[ges])}>
                <Image
                  source={gesImages[ges]}
                  style={annonceDetailStyles.imageContainerDpeGes}
                />
              </Pressable>
            )}

            {/* Modal de sélection */}
            <Modal transparent visible={openIndex === index} animationType="fade">
              <Pressable
                style={annonceDetailStyles.modalOverlay}
                onPress={() => setOpenIndex(null)}
              >
                <View style={annonceDetailStyles.modalContent}>

                  {item1.map((item2) => (
                    <Pressable
                      key={item2}
                      style={annonceDetailStyles.option}
                      onPress={() => {
                        if (numBox === "1") {
                          index === 0 ? setType(item2) : setChauffage(item2);
                        } else if (numBox === "2") {
                          setDpe(item2);
                        } else if (numBox === "3") {
                          setGes(item2);
                        }
                        setOpenIndex(null);
                      }}
                    >
                      <Text>{item2}</Text>

                      {/* Image dans la liste (toujours petite) */}
                      {(numBox === "2" || numBox === "3") && (
                        <Image
                          source={imageMap[item2]}
                          style={annonceDetailStyles.imageContainerDpeGes}
                        />
                      )}
                    </Pressable>
                  ))}

                </View>
              </Pressable>
            </Modal>

          </View>

        </View>
      ))}

      {/* Modal pour agrandir l'image sélectionnée */}
      <Modal transparent visible={!!imageModal} animationType="fade">
        <Pressable style={styles.imageModalOverlay} onPress={() => setImageModal(null)}>
          <Image source={imageModal} style={styles.imageModalContent} />
        </Pressable>
      </Modal>

    </>
  );
};

export default BoxSelect;

const styles = StyleSheet.create({
  imageModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageModalContent: {
    width: '90%',
    height: '70%',
    resizeMode: 'contain',
    borderRadius: 10,
  },
});
