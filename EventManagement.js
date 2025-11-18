import React, { useEffect, useState, useCallback } from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import { db } from './Firebase/index.js';
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { useFocusEffect } from '@react-navigation/native'

export default function EventsManagement({navigation}) {
  const [events, setEvents] = useState([]);

  async function fetchEvents(){
    try{
      const querySnapshot = await getDocs(collection(db, "events"));
      const eventList = [];
      querySnapshot.forEach((doc) => {
      //  console.log(doc.id, " => ", doc.data());
      eventList.push({
        id: doc.id,
        ...doc.data()
      });
      });
      setEvents(eventList);
      console.log(eventList)

    } catch (error){
      console.error('Error..., ', error);
    }
  }

 
  

 useFocusEffect(
    useCallback(() => {
      fetchEvents();
    }, [])
  );

  async function handleDelete (eventId){
  try {
    await deleteDoc(doc(db, 'events', eventId));
    alert('Event deleted successfully');
    fetchEvents();
  } catch (error) {
    console.error('Error deleting event:', error);
    alert('Failed to delete event');
  }
};
  


const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.detail}>{item.venue}</Text>
      <Text style={styles.detail}>{item.date}</Text>
      <Text style={styles.detail}>{item.time}</Text>

       <View style={styles.actionButtonRow}>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('EditEvent', { event: item })}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleDelete(item.id)}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Attendance', { eventId: item.id })}>
          <Text style={styles.buttonText}>Attendance</Text>
        </TouchableOpacity>
        </View>
    </View>
  );



  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Events</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 8,
  },
  detail: {
    fontSize: 16,
    marginBottom: 4,
    color: '#444',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
  backgroundColor: '#4CAF50',
  paddingVertical: 8,
  paddingHorizontal: 12,
  borderRadius: 6,
  marginHorizontal: 4,
},

  actionButtonRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 10,
},
});
