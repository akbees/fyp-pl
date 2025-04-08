import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import EventListScreen from '../screen/Event/EventListScreen';
import EventDetailScreen from '../screen/Event/EventDetailScreen';
import EventBookingScreen from '../screen/Event/EventBookingScreen';
import HomeScreen from '../screen/HomeScreen';

export type MainStackNativeNavParamList = {
  Main: undefined;
  Events: undefined;
  EventDetails: undefined;
  EventBooking: undefined;
};

function MainStackNavigation() {
  const Stack = createNativeStackNavigator<MainStackNativeNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{
        headerStyle: {backgroundColor: '#0d0d0d'},
        headerTitleStyle: {fontSize: 23, color: '#d7a6f2'},
        headerTitleAlign: 'center',
        headerTintColor: '#d7a6f2',
        animationTypeForReplace: 'push',
        animation: 'fade_from_bottom',
      }}>
      <Stack.Screen
        name="Main"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen name="Events" component={EventListScreen} />
      <Stack.Screen
        name="EventDetails"
        component={EventDetailScreen}
        options={{
          title: 'Event Details',
        }}
      />
      <Stack.Screen
        name="EventBooking"
        component={EventBookingScreen}
        options={{
          title: 'Event Booking',
        }}
      />
    </Stack.Navigator>
  );
}

export default MainStackNavigation;
