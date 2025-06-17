import React, {useContext} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MyBookingScreen from '../screen/MyBooking/ListMyBookingScreen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import AccountDrawerNavigator from './AccountDrawerNavigator';
import MainDrawerNavigator from './MainDrawerNavigator';
import MyEventStackNavigation, {MyEventStackNavParamList} from './MyEventStackNavigation';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import MyBookingStackNavigation from './MyBookingStackNavigation';
import {AuthContext} from '../service/AuthProvider';

export type BottomTabNavParamList = {
  Main: undefined;
  Account: undefined;
  MyBooking: undefined;
  MyEventScreens: undefined;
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
        tabBarActiveTintColor: '#d7a6f2',
        tabBarInactiveTintColor: '#333333',
        tabBarStyle: {backgroundColor: '#0d0d0d'},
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
            tabBarIcon: ({focused, color, size}) => {
              return (
                <FontAwesome name="bookmark" size={size} color={focused ? color : '#333333'} />
              );
            },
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
            tabBarIcon: ({focused, color, size}) => {
              return <FontAwesome name="list" size={size} color={focused ? color : '#333333'} />;
            },
          }}
        />
      ) : null}

      <Tab.Screen
        name="Main"
        component={MainDrawerNavigator}
        options={{
          title: 'Home',
          tabBarIcon: ({focused, color, size}) => {
            return <Ionicons name="home-outline" size={size} color={focused ? color : '#333333'} />;
          },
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
          tabBarIcon: ({focused, color, size}) => {
            return <AntDesign name="user" size={size} color={focused ? color : '#333333'} />;
          },
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigation;
