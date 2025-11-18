import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, Alert} from 'react-native';
import React, { useEffect, useState } from 'react';
import {db, getFirestore,collection, addDoc, getDocs} from './Firebase/index.js';


export default function MemberConsole({navigation}) {
 
  const [newUser, setNewUser] = useState(undefined);
 
 



  


//function to add New User
    async function addNewUser() {
      /* collection name : users 
         key value pair -> name
       */
      //if (newUser !== 'undefined' && newUser.length > 0 && newUser.trim().length> 0) { 
      if (!newUser.trim()){
        console.log('Username Required')
        Alert.alert('Username Required')
        return;
      }
        try {
          const docRef = await addDoc(collection(db, "users"), {
            //name: "Sam Kaspi",
            name: newUser.trim(),
          });
          console.log("User Added: ", docRef.id);
          setNewUser('');
          navigation.navigate('EventsPage', { userId: docRef.id, userName: newUser.trim() });
        } catch (e) {
          console.error("Error adding user: ", e);
        }
           
        
        
      //}
  }


  
    
     

  
      
 
  return (
    
    <View style={styles.container}>
      <Text style={styles.header}>Member Login  </Text>
      <TextInput style={styles.input} value={newUser} placeholder='Enter email' onChangeText={setNewUser} />
      
       <TouchableOpacity style={styles.button} onPress={addNewUser}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  input: {
    width: 250,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'green',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    width: 200,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});