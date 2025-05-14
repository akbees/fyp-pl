import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ListMyBookingScreen from '../screen/MyBooking/ListMyBookingScreen';
import ViewMyBookingScreen from '../screen/MyBooking/ViewMyBookingScreen';

export type MyBookingStackNavParamList = {
  ListMyBooking: undefined;
  ViewMyBooking: undefined;
  UpdateMyBooking: undefined;
};

function MyBookingStackNavigation() {
  const Stack = createNativeStackNavigator<MyBookingStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="ListMyBooking"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="ListMyBooking" component={ListMyBookingScreen} />
      <Stack.Screen name="ViewMyBooking" component={ViewMyBookingScreen} />
    </Stack.Navigator>
  );
}

export default MyBookingStackNavigation;
