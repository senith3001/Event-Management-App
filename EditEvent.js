import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, Platform, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import {db, getFirestore,collection, updateDoc, getDocs, doc} from './Firebase/index.js';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function EditEvent({route, navigation}) {
    const {event} = route.params;


const [eventName, setEventName] = useState(event.name);
const [venue, setVenue] = useState(event.venue);
const [eventDate, setEventDate] = useState(new Date(event.date));
const [eventTime, setEventTime] = useState(new Date(event.time));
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

  async function handleUpdateEvent(){
    try{
    const eventRef = doc(db, 'events', event.id);
      await updateDoc(eventRef, {
        name: eventName,
        venue: venue,
        date: eventDate.toDateString(),
        time: eventTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      alert('Event updated successfully!');
    navigation.goBack(); 
  } catch (error) {
    console.error('Error updating event: ', error);
    alert('Failed to update event.');

  }
}








 return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Event</Text>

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

          <TouchableOpacity style={styles.button} onPress={handleUpdateEvent}>
  <Text style={styles.buttonText}>Update Event</Text>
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