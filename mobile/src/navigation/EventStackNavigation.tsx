import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ListEventScreen from '../screen/Event/ListEventScreen';
import ViewEventScreen from '../screen/Event/ViewEventScreen';
import BookingEventScreen from '../screen/Event/BookingEventScreen';
import {colors, textStyles} from '../style';

export type EventStackNavParamList = {
  Events: undefined;
  ViewEvent: undefined;
  BookingEvent: undefined;
};

function EventStackNavigation() {
  const Stack = createNativeStackNavigator<EventStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="Events"
      screenOptions={{
        headerShown: false,
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: colors.headerBg,
        },
        headerTintColor: colors.headerTintColor,
      }}>
      <Stack.Screen name="Events" component={ListEventScreen} />
      <Stack.Screen name="ViewEvent" component={ViewEventScreen} />
      <Stack.Screen name="BookingEvent" component={BookingEventScreen} />
    </Stack.Navigator>
  );
}

export default EventStackNavigation;
