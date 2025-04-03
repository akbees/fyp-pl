import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MyBookingScreen from '../screen/MyBooking/MyBookingScreen';
import MyAccountScreen from '../screen/MyAccount/MyAccountScreen';
import MainStackNavigation from './MainStackNavigation';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

const bookIcon = ({focused, color, size}: any) => {
  return <AntDesign name="book" size={size} color={focused ? color : '#333333'} />;
};

const homeIcon = ({focused, color, size}: any) => {
  return <Ionicons name="home-outline" size={size} color={focused ? color : '#333333'} />;
};

const userIcon = ({focused, color, size}: any) => {
  return <AntDesign name="user" size={size} color={focused ? color : '#333333'} />;
};

export type BottomTabNavParamList = {
  MyBooking: undefined;
  Home: undefined;
  MyAccount: undefined;
};

function BottomTabNavigation() {
  const Tab = createBottomTabNavigator<BottomTabNavParamList>();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: 400,
        },
        tabBarActiveTintColor: '#d7a6f2',
        tabBarInactiveTintColor: '#333333',
        tabBarStyle: {backgroundColor: '#0d0d0d'},
        animation: 'none',
      }}>
      <Tab.Screen
        name="MyBooking"
        component={MyBookingScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => bookIcon({focused, color, size}),
        }}
      />
      <Tab.Screen
        name="Home"
        component={MainStackNavigation}
        options={{
          tabBarIcon: ({focused, color, size}) => homeIcon({focused, color, size}),
        }}
        listeners={({navigation}) => ({
          tabPress: e => {
            e.preventDefault();
            navigation.reset({routes: [{name: 'Home'}]});
          },
        })}
      />
      <Tab.Screen
        name="MyAccount"
        component={MyAccountScreen}
        options={{
          tabBarIcon: ({focused, color, size}) => userIcon({focused, color, size}),
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigation;
