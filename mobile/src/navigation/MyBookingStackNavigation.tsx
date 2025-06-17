import React, {useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ListMyBookingScreen from '../screen/MyBooking/ListMyBookingScreen';
import ViewMyBookingScreen from '../screen/MyBooking/ViewMyBookingScreen';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';

export type MyBookingStackNavParamList = {
  ListMyBooking: undefined;
  ViewMyBooking: undefined;
  UpdateMyBooking: undefined;
};

function MyBookingStackNavigation() {
  const {hasAccess} = useContext(AuthContext);
  const Stack = createNativeStackNavigator<MyBookingStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="ListMyBooking"
      screenOptions={{
        title: 'My Booking',
      }}>
      {hasAccess(['ROLE_MEMBER']) ? (
        <>
          <Stack.Screen name="ListMyBooking" component={ListMyBookingScreen} />
          <Stack.Screen name="ViewMyBooking" component={ViewMyBookingScreen} />
        </>
      ) : (
        <Stack.Screen name="ListMyBooking" component={AccessDeniedScreen} />
      )}
    </Stack.Navigator>
  );
}

export default MyBookingStackNavigation;
