import React, {useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ListEventScreen from '../screen/Event/ListEventScreen';
import ViewEventScreen from '../screen/Event/ViewEventScreen';
import BookingEventScreen from '../screen/Event/BookingEventScreen';
import {colors, textStyles} from '../style';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';

export type EventStackNavParamList = {
  Events: undefined;
  ViewEvent: undefined;
  BookingEvent: {eventId: number};
};

function EventStackNavigation() {
  const {hasAccess} = useContext(AuthContext);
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
      {hasAccess(['ROLE_MEMBER']) ? (
        <Stack.Screen name="BookingEvent" component={BookingEventScreen} />
      ) : (
        <Stack.Screen name="BookingEvent" component={AccessDeniedScreen} />
      )}
    </Stack.Navigator>
  );
}

export default EventStackNavigation;
