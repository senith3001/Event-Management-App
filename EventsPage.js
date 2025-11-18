import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { db } from './Firebase/index.js';
import { collection, getDocs, addDoc, deleteDoc, query, where } from 'firebase/firestore';

export default function EventsPage({ route }) {
  const [events, setEvents] = useState([]);
  const { userId, userName } = route.params;
  const [registeredEventIds, setRegisteredEventIds] = useState([]);

  async function fetchEvents() {
    try {
      const querySnapshot = await getDocs(collection(db, "events"));
      const eventList = [];
      querySnapshot.forEach((doc) => {
        eventList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      setEvents(eventList);
    } catch (error) {
      console.error('Error fetching events: ', error);
    }
  }

  async function fetchRegistrations() {
    try {
      const q = query(collection(db, 'registrations'), where('userId', '==', userId));
      const snapshot = await getDocs(q);
      const registeredIds = snapshot.docs.map(doc => doc.data().eventId);
      setRegisteredEventIds(registeredIds);
    } catch (error) {
      console.error('Error fetching registrations: ', error);
    }
  }

  async function handleRegistration(eventId) {
    const isRegistered = registeredEventIds.includes(eventId);
    if (isRegistered) {
      const q = query(
        collection(db, 'registrations'),
        where('eventId', '==', eventId),
        where('userId', '==', userId)
      );
      const snapshot = await getDocs(q);
      snapshot.forEach(doc => deleteDoc(doc.ref));
    } else {
      await addDoc(collection(db, 'registrations'), {
        eventId,
        userId,
        userName
      });
    }
    fetchRegistrations();
  }

  useEffect(() => {
    fetchEvents();
    fetchRegistrations();
  }, []);

  const renderItem = ({ item }) => {
    const isRegistered = registeredEventIds.includes(item.id);
    return (
      <View style={styles.card}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.detail}>{item.venue}</Text>
        <Text style={styles.detail}>{item.date}</Text>
        <Text style={styles.detail}>{item.time}</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: isRegistered ? 'red' : 'green' }]}
          onPress={() => handleRegistration(item.id)}
        >
          <Text style={styles.buttonText}>
            {isRegistered ? 'Unregister' : 'Register'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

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
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: 'green',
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
  button: {
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
