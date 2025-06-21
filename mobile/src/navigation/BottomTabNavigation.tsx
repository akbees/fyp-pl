import React, {useContext} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import AccountDrawerNavigator from './AccountDrawerNavigator';
import MainDrawerNavigator from './MainDrawerNavigator';
import MyEventStackNavigation from './MyEventStackNavigation';
import MyBookingStackNavigation from './MyBookingStackNavigation';
import {AuthContext} from '../service/AuthProvider';
import {colors} from '../style';

export type BottomTabNavParamList = {
  Main: undefined;
  Account: undefined;
  MyBooking: undefined;
  MyEventScreens: undefined;
};

const bookmarkIcon = ({focused, color, size}: any) => {
  return <FontAwesome name="bookmark" size={size} color={focused ? color : '#333333'} />;
};

const listIcon = ({focused, color, size}: any) => {
  return <FontAwesome name="list" size={size} color={focused ? color : '#333333'} />;
};

const homeIcon = ({focused, color, size}: any) => {
  return <Ionicons name="home-outline" size={size} color={focused ? color : '#333333'} />;
};

const userIcon = ({focused, color, size}: any) => {
  return <AntDesign name="user" size={size} color={focused ? color : '#333333'} />;
};

function BottomTabNavigation() {
  const {isLoggedIn, hasAccess} = useContext(AuthContext);
  const Tab = createBottomTabNavigator<BottomTabNavParamList>();

  return (
    <Tab.Navigator
      initialRouteName="Main"
      backBehavior="none"
      screenOptions={{
        headerShown: false,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: 400,
        },
        tabBarActiveTintColor: colors.secondary.main,
        tabBarInactiveTintColor: '#333333',
        tabBarStyle: {backgroundColor: colors.headerBg},
        animation: 'none',
      }}>
      {!isLoggedIn || hasAccess(['ROLE_MEMBER']) ? (
        <Tab.Screen
          name="MyBooking"
          component={MyBookingStackNavigation}
          options={{
            title: 'My Booking',
            // goto initial route of nested navigation on blur
            popToTopOnBlur: true,
            tabBarIcon: ({focused, color, size}) => bookmarkIcon({focused, color, size}),
          }}
        />
      ) : null}

      {hasAccess(['ROLE_ORGANIZER']) ? (
        <Tab.Screen
          name="MyEventScreens"
          component={MyEventStackNavigation}
          options={{
            title: 'My Events',
            // goto initial route of nested navigation on blur
            popToTopOnBlur: true,
            tabBarIcon: ({focused, color, size}) => listIcon({focused, color, size}),
          }}
        />
      ) : null}

      <Tab.Screen
        name="Main"
        component={MainDrawerNavigator}
        options={{
          title: 'Home',
          tabBarIcon: ({focused, color, size}) => homeIcon({focused, color, size}),
        }}
        listeners={({navigation}) => ({
          tabPress: e => {
            e.preventDefault();
            navigation.reset({routes: [{name: 'Main'}]});
          },
        })}
      />
      <Tab.Screen
        name="Account"
        component={AccountDrawerNavigator}
        options={{
          tabBarIcon: ({focused, color, size}) => userIcon({focused, color, size}),
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigation;
