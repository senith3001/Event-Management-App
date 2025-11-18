import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, Platform, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import {db, getFirestore,collection, addDoc, getDocs} from './Firebase/index.js';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function CreateEvent({navigation}) {


const [eventName, setEventName] = useState('');
const [venue, setVenue] = useState('');
const [eventDate, setEventDate] = useState(new Date());
const [eventTime, setEventTime] = useState(new Date());
const [showDatePicker, setShowDatePicker] = useState(false);
const [showTimePicker, setShowTimePicker] = useState(false);

const handleDateChange = (event, selectedDate) => {
  if(event.type == 'set'){
    const currentDate = selectedDate || eventDate 
    const adjustedDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate()
      );
    console.log(adjustedDate.toDateString())
    
    setEventDate(currentDate)
    if (Platform.OS === 'android') {
        setShowDatePicker(false);
      }
    } else {
      // Handle dismissal (e.g., clicking outside on Android)
      if (Platform.OS === 'android') {
        setShowDatePicker(false);
      }
    
    
    
  }

}

const handleTimeChange = (event, selectedTime) => {
    if (event.type === 'set') {
      const currentTime = selectedTime || eventTime;
      setEventTime(currentTime);
      if (Platform.OS === 'android') {
        setShowTimePicker(false);
      }
    } else {
      // Handle dismissal (e.g., clicking outside on Android)
      if (Platform.OS === 'android') {
        setShowTimePicker(false);
      }
    }
  }

  async function handleCreateEvent(){
    try{
      await addDoc(collection(db, 'events'),{
        name: eventName,
        venue: venue,
        date: eventDate.toDateString(),
        time: eventTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      alert('Event created successfully!');
    navigation.goBack(); 
  } catch (error) {
    console.error('Error adding document: ', error);
    alert('Failed to create event.');

  }
}








 return (
    <View style={styles.container}>
      <Text style={styles.header}>Create Event</Text>

       <Text style={styles.text}>Event Name</Text>
       <TextInput 
        style={styles.input}
        placeholder="Event Name"
        value={eventName}
        onChangeText={setEventName}
      />

       <Text style={styles.text}>Venue</Text>
       <TextInput
        style={styles.input}
        placeholder="Venue"
        value={venue}
        onChangeText={setVenue}
      />
      
       <Text style={styles.text}>Date</Text>
      <Pressable style={styles.input} onPress={() => setShowDatePicker(true)}>
  <Text>{eventDate.toDateString()}</Text>
</Pressable>

      {showDatePicker && (
        <DateTimePicker
          value={eventDate}
          mode="date"
          display={Platform.OS === 'android' ? 'calendar' : 'default'}
          onChange={handleDateChange} 
          editable={false}/>  
                  
      ) 
      
          }

        <Text style={styles.text}>Time</Text>  
       <Pressable style={styles.input} onPress={() => setShowTimePicker(true)}>
        <Text>{eventTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
      </Pressable>

      {showTimePicker && (
        <DateTimePicker
          value={eventTime}
          mode="time"
          display={Platform.OS === 'android' ? 'clock' : 'default'}
          onChange={handleTimeChange} />  
                  
      ) 
      
          }

          <TouchableOpacity style={styles.button} onPress={handleCreateEvent}>
  <Text style={styles.buttonText}>Create Event</Text>
</TouchableOpacity>

          </View>
 );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
   header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    width: 250,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
  },
  button: {
    backgroundColor: 'green',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    width: 200,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});