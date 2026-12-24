import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet, Text,
  TextInput,
  View
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';

//import {io} from 'socket.io-client';
//import axios from 'axios';
import { AntDesign } from '@expo/vector-icons';
import { useLayoutEffect, useState } from 'react';
import { homeStyles } from "../../assets/styles/home.styles";
import { useMyProfil } from '../../context/MyProfilContext';


const ChatRoom = () => {
  const { myProfil, setMyProfil } = useMyProfil();
  const [message, setMessage] = useState('');
  /*
  const route = useRoute();
  console.log(route?.params)
  const socket = io('http://10.0.2.2:8000');
  */
  const [messages, setMessages] = useState([]);

  //------------------------------
/*
  socket.on('connect', () => {
    console.log('Connected to the Socket.IO server');
  });
  socket.on('receiveMessage', newMessage => {
    console.log('new Message', newMessage);

    //update the state to include new message
    setMessages(prevMessages => [...prevMessages, newMessage]);
  });
*/
  //----------------------------
/*
  const sendMessage = async (senderId, receiverId) => {
    socket.emit('sendMessage', {senderId, receiverId, message});

    setMessage('');

    // call the fetchMessages() function to see the UI update
    setTimeout(() => {
      fetchMessages();
    }, 200);
  };
*/
  //---------------------------

  useLayoutEffect(() => {
    return navigation.setOptions({
      headerTitle: '',
      headerLeft: () => (
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} >
            <Ionicons name="arrow-back" size={24} color="black" />
          </Pressable>

          <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
            <Image
              style={{
                width: 40,
                height: 40,
                borderRadius: 35
              }}
              source={{uri: route?.params?.image}}
            />
            <Text style={{fontSize: 16, fontWeight: 'bold'}}>
              {route?.params?.name}
            </Text>
          </View>
          
        </View>
      ),
      
    });
  }, []);

  //--------------------------
/*
  const fetchMessages = async () => {
    try {
      const senderId = route?.params?.senderId;
      const receiverId = route?.params?.receiverId;

      const response = await axios.get(`${API_URL}/messages`, {
        params: {senderId, receiverId},
      });

      setMessages(response.data);
    } catch (error) {
      console.log('Error fetching the messages', error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);
*/
  //--------------------

  const formatTime = time => {
    const options = {hour: 'numeric', minute: 'numeric'};
    return new Date(time).toLocaleString('en-US', options);
  };

  //-------------------------------
  
  return (
    <KeyboardAvoidingView style={{flex: 1}}>

        <View style={homeStyles.container}>
            <ScrollView contentContainerStyle={{flexGrow: 1}}>
        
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
                    <Text style={{fontSize: 25, fontWeight: '500'}}>Chats</Text>
                    <AntDesign name="heart" size={25} color="red" />
                </View>

                {/* 
                {messages?.map((item, index) => (
                    <Pressable
                    key={index}
                    style={[
                        item?.senderId === route?.params?.senderId
                        ? {
                            alignSelf: 'flex-end',
                            backgroundColor: 'pink',
                            padding: 5,
                            maxWidth: '60%',
                            borderRadius: 10,
                            margin: 10,
                            }
                        : {
                            alignSelf: 'flex-start',
                            backgroundColor: '#662d91',
                            padding: 5,
                            margin: 10,
                            borderRadius: 10,
                            maxWidth: '60%',
                            },
                    ]}>
                    <Text
                        style={[
                        item?.senderId === route?.params?.senderId
                        ? {
                            fontSize: 15,
                            color:"black",
                            padding: 8,
                            maxWidth: '60%',
                            borderRadius: 7,
                            textAlign: 'left',
                            fontWeight: 'bold',
                            }
                        : {
                            fontSize: 15,
                            fontWeight:"bold",
                            padding: 8,
                            maxWidth: '60%',
                            borderRadius: 7,
                            textAlign: 'left',
                            color: 'white',
                            },
                    ]}>

                        {item?.message}
                    </Text>
                    <Text
                        style={{
                        fontSize: 9,
                        textAlign: 'right',
                        color: 'gray',
                        fontWeight:"bold",
                        marginTop: 3,
                        }}>
                        {formatTime(item?.timestamp)}
                    </Text>
                    </Pressable>
                ))}
                */}
            </ScrollView>

            <View
                style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 10,
                paddingVertical: 10,
                borderTopWidth: 1,
                borderTopColor: '#dddddd',
                marginBottom: 30,
                }}>
                <Entypo
                style={{marginRight: 7}}
                name="emoji-happy"
                size={24}
                color="gray"
                />
                <TextInput
                value={message}
                onChangeText={text => setMessage(text)}
                style={{
                    flex: 1,
                    height: 40,
                    borderWidth: 1,
                    borderColor: '#dddddd',
                    borderRadius: 20,
                    paddingHorizontal: 10,
                }}
                placeholder="Type your message..."
                />

                <Pressable
                onPress={() =>
                    sendMessage(route?.params?.senderId, route?.params?.receiverId)
                }
                style={{
                    backgroundColor: '#662d91',
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 20,
                }}>
                <Text style={{textAlign: 'center', color: 'white'}}>Envoyer</Text>
                </Pressable>
            </View>

        </View>
    </KeyboardAvoidingView>

  );
};

export default ChatRoom;

const styles = StyleSheet.create({});