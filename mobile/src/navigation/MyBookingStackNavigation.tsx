import React, {useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ListMyBookingScreen from '../screen/MyBooking/ListMyBookingScreen';
import ViewMyBookingScreen from '../screen/MyBooking/ViewMyBookingScreen';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';
import {colors, textStyles} from '../style';

export type MyBookingStackNavParamList = {
  ListMyBooking: undefined;
  ViewMyBooking: {bookingId: number};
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
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: colors.headerBg,
        },
        headerTintColor: colors.headerTintColor,
        headerBackVisible: true,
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
