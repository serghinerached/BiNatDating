import { AntDesign } from '@expo/vector-icons';
import 'core-js/stable/atob';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { homeStyles } from "../../assets/styles/home.styles";
import { API_URL } from "../../constants/api";
import { useMyProfil } from '../../context/MyProfilContext';


const ChatScreen = () => {
    console.log("")
    console.log("*****ChatScreen*******");

    const router = useRouter();
    const { myProfil, setMyProfil } = useMyProfil();
    const [profilsMatched, setprofilsMatched] = useState([]);

    //-------------------------Vérifie si un champ du type "3,4" contient exactement l'id donné

    const contientId = (champ, id) =>
    id != null && String(champ ?? "").split(",").map((s) => s.trim()).includes(String(id));

    //---------------------  
    
    const loadData = async () => {
        try {
            const response = await fetch(API_URL + "/profils/all");
            const result = await response.json();
            // recup nb profils valides
            const validprofils = result.filter((profils) => profils.valide === true);
            const validprofilsMatched = validprofils.filter(
                (p) => contientId(p.matches, myProfil?.id) );
            
            setprofilsMatched(validprofilsMatched);
        } catch (error) {
          console.log("Erreur loadData :", error);
        } 
    };

    useEffect(() => {
        loadData();
    }, []);

    console.log("profilsMatched : " , profilsMatched.length);// , " : ", profilsMatched[0].prenom);

  //*********************** */

  return (

    <View style={homeStyles.container}>
        <ScrollView>       

            {/* ENTETE */}
            <View style={[homeStyles.featuredImageContainer, { height: undefined, minHeight: 100,marginLeft:10  }]}>
                <View style={{ borderWidth: 0 }}>
                    <Image
                        source={require('../../assets/images/coeur2.png')}
                        style={{ width: 90, height: 90}}
                        contentFit="contain"
                    />
                    <View style={[homeStyles.featuredBadge, { position: "relative", top: 0, left: 0, right: 0, bottom: 0, marginTop: -6 }]}>
                        <Text style={homeStyles.featuredBadgeText}>BiNatDating</Text>
                    </View>
                </View>
                <Text style={{fontSize:20,fontWeight:"bold"}}>Bonjour {myProfil?.prenom}</Text>
            </View>
           

            <View style={{flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10,marginLeft:20}}>
                <Text style={{fontSize: 25, fontWeight: '500'}}>Your Matches</Text>
                <AntDesign name="heart" size={25} color="red" />
            </View>

            <View style={{marginVertical:10,padding:5}}>
            {profilsMatched?.map((item) => (
                <View key={item.id} style={{borderWidth: 2, borderColor: 'black', padding: 5, borderRadius: 20, marginBottom: 15}}>
                    <Pressable
                        onPress={() =>
                            router.push({
                                pathname: "/profils/chatRoom",
                                params: {
                                image: String(item?.photos ?? "").split(",")[0].trim(),                        // exigé par la route [id]
                                name: item?.prenom,   // tout son profil
                                receiverId: profilsMatched?.id, 
                                senderId: myProfil?.id             // ton id seulement
                                },
                            })
                            }
                        /*
                            onPress={() => null
                                navigation.navigate('ChatRoom', {
                                    image: item?.imageUrls[0],
                                    name: item?.firstName,
                                    receiverId: item?._id,
                                    senderId: userId,
                                })
                            }
                        */
                            style={{flexDirection: 'row',alignItems: 'center',gap: 12,marginVertical: 12}}>
                        <View>
                            <Image
                                style={{width: 70, height: 70, borderRadius: 35}}
                                source={{uri: String(item?.photos ?? "").split(",")[0].trim()}}
                            />
                        </View>

                        <View>
                            <Text
                                style={{
                                fontWeight: 'bold',
                                fontSize: 16,
                                fontFamily: 'GeezaPro-Bold',
                                }}>
                                {item?.prenom}
                            </Text>
                            <Text
                                style={{
                                fontSize: 16,
                                fontWeight: '400',
                                marginTop: 3,
                                }}>
                                {`Start Chat...`}
                            </Text>
                        </View>
                    </Pressable>
                </View>
            ))}
            </View>

        </ScrollView>
    </View>

  );
};

export default ChatScreen;

const styles = StyleSheet.create({});