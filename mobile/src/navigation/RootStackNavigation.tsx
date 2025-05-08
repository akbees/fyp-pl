import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screen/Authentication/LoginScreen';
// import HomeScreen from '../screen/HomeScreen';
import MemberRegisterScreen from '../screen/Authentication/MemberRegisterScreen';
import OrganizerRegisterScreen from '../screen/Authentication/OrganizerRegisterScreen';
import BottomTabNavigation from './BottomTabNavigation';
import ResetPasswordScreen from '../screen/Authentication/ResetPasswordScreen';

export type RootStackNavParamList = {
  Main: undefined;
  Login: undefined;
  ResetPassword: undefined;
  MemberRegister: undefined;
  OrganizerRegister: undefined;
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
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="MemberRegister" component={MemberRegisterScreen} />
      <Stack.Screen name="OrganizerRegister" component={OrganizerRegisterScreen} />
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
