import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './HomePage.js';
import AdminConsole from './AdminConsole.js';
import CreateEvent from './CreateEvent';
import MemberConsole from './MemberConsole';
import EventsPage from './EventsPage.js';
import EventManagement from './EventManagement';
import EditEvent from './EditEvent.js';
import Attendance from './Attendance.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomePage">
        <Stack.Screen name="HomePage" component={HomePage} />
        <Stack.Screen name="MemberConsole" component={MemberConsole} /> 
        <Stack.Screen name="EventsPage" component={EventsPage} /> 
        <Stack.Screen name="AdminConsole" component={AdminConsole} />        
        <Stack.Screen name="CreateEvent" component={CreateEvent} />
        <Stack.Screen name="EventManagement" component={EventManagement}/>
        <Stack.Screen name="EditEvent" component={EditEvent}/>
        <Stack.Screen name="Attendance" component={Attendance} />
        {/* <Stack.Screen name="CreateEvent" component={CreateEvent} options={{ title: 'Create Event' }} /> 
        <Stack.Screen name="MemberConsole" component={MemberConsole} options={{ title: 'Member Console' }} />
         */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}