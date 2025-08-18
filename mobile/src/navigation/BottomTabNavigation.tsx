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

const bookmarkIcon = ({color, size}: any) => {
  return <FontAwesome name="bookmark" size={size} color={color} />;
};

const listIcon = ({color, size}: any) => {
  return <FontAwesome name="list" size={size} color={color} />;
};

const homeIcon = ({color, size}: any) => {
  return <Ionicons name="home-outline" size={size} color={color} />;
};

const userIcon = ({color, size}: any) => {
  return <AntDesign name="user" size={size} color={color} />;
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
        tabBarInactiveTintColor: colors.secondary.light,
        tabBarStyle: {backgroundColor: colors.headerBg},
        animation: 'none',
        // goto initial route of nested navigation on blur
        popToTopOnBlur: true,
      }}>
      {!isLoggedIn || hasAccess(['ROLE_MEMBER']) ? (
        <Tab.Screen
          name="MyBooking"
          component={MyBookingStackNavigation}
          options={{
            title: 'My Booking',
            tabBarIcon: ({focused, color, size}) => bookmarkIcon({focused, color, size}),
          }}
          listeners={({navigation}) => ({
            tabPress: e => {
              e.preventDefault();
              navigation.reset({routes: [{name: 'MyBooking'}]});
            },
          })}
        />
      ) : null}

      {hasAccess(['ROLE_ORGANIZER']) ? (
        <Tab.Screen
          name="MyEventScreens"
          component={MyEventStackNavigation}
          options={{
            title: 'My Events',
            tabBarIcon: ({focused, color, size}) => listIcon({focused, color, size}),
          }}
          listeners={({navigation}) => ({
            tabPress: e => {
              e.preventDefault();
              navigation.reset({routes: [{name: 'MyEventScreens'}]});
            },
          })}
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
        listeners={({navigation}) => ({
          tabPress: e => {
            e.preventDefault();
            navigation.reset({routes: [{name: 'Account'}]});
          },
        })}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigation;
