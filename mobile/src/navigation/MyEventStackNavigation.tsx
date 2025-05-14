import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import ListMyEventScreen from '../screen/MyEvent/ListMyEventScreen';
import ViewMyEventScreen from '../screen/MyEvent/ViewMyEventScreen';
import UpdateMyEventScreen from '../screen/MyEvent/UpdateMyEventScreen';

export type MyEventStackNavParamList = {
  ListMyEvent: undefined;
  ViewMyEvent: undefined;
  UpdateMyEvent: undefined;
};

function MyEventStackNavigation() {
  const Stack = createDrawerNavigator<MyEventStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="ListMyEvent"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="ListMyEvent" component={ListMyEventScreen} />
      <Stack.Screen name="ViewMyEvent" component={ViewMyEventScreen} />
      <Stack.Screen name="UpdateMyEvent" component={UpdateMyEventScreen} />
    </Stack.Navigator>
  );
}

export default MyEventStackNavigation;
