import React, {useContext} from 'react';
import ListMyEventScreen from '../screen/MyEvent/ListMyEventScreen';
import ViewMyEventScreen from '../screen/MyEvent/ViewMyEventScreen';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {colors, textStyles} from '../style';
import TicketScanner from '../screen/MyEvent/TicketScanner';
import TicketDetail from '../screen/MyEvent/TicketDetail';
type AttendeeType = {id: number; firstname: string; lastname: string};

export type TicketDataType = {
  bookingId: number;
  eventId: number;
  ticketId: number;
  ticketType: string;
  quantity: number;
  ticketPrice: string;
  totalCost: string;
  status: string;
  ticketHolder: string;
  attendees: AttendeeType[];
};

export type MyEventStackNavParamList = {
  ListMyEvent: undefined;
  ViewMyEvent: {eventId: number};
  TicketScanner: {eventId: number};
  TicketDetails: {ticket: TicketDataType};
};

function MyEventStackNavigation() {
  const {hasAccess} = useContext(AuthContext);
  const Stack = createNativeStackNavigator<MyEventStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="ListMyEvent"
      screenOptions={{
        title: 'My Event',
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: colors.headerBg,
        },
        headerTintColor: colors.headerTintColor,
        headerBackVisible: true,
      }}>
      {hasAccess(['ROLE_ORGANIZER']) ? (
        <>
          <Stack.Screen name="ListMyEvent" component={ListMyEventScreen} />
          <Stack.Screen name="ViewMyEvent" component={ViewMyEventScreen} />
          <Stack.Screen
            name="TicketScanner"
            component={TicketScanner}
            options={{
              title: 'Ticket Scanner',
            }}
          />
          <Stack.Screen
            name="TicketDetails"
            component={TicketDetail}
            options={{
              title: 'Ticket Details',
            }}
          />
        </>
      ) : (
        <Stack.Screen name="ListMyEvent" component={AccessDeniedScreen} />
      )}
    </Stack.Navigator>
  );
}

export default MyEventStackNavigation;
