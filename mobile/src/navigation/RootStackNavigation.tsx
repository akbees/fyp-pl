import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screen/Authentication/LoginScreen';
// import HomeScreen from '../screen/HomeScreen';
import RegisterScreen from '../screen/Authentication/RegisterScreen';
import BottomTabNavigation from './BottomTabNavigation';

export type RootStackNavParamList = {
  Main: undefined;
  Login: undefined;
  Register: undefined;
};

function RootStackNavigation() {
  const Stack = createNativeStackNavigator<RootStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Main" component={BottomTabNavigation} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

export default RootStackNavigation;

/**
 * root:
 * login, register, reset passwrd
 * main navigation
 */
/**
 * main navigation:
 * home
 * account
 * my events
 * my booking
 */
