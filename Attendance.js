import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from './Firebase';

export default function Attendance({ route }) {
  const { eventId } = route.params;
  const [members, setMembers] = useState([]);

  useEffect(() => {
    
    fetchMembers();
  }, []);


  async function fetchMembers() {
      const q = query(collection(db, 'registrations'), where('eventId', '==', eventId));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map(doc => doc.data().userName);
      setMembers(list);
    }
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Registered Members</Text>
      <FlatList
        data={members}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    fontSize: 18,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: 'green',
  },
});
  