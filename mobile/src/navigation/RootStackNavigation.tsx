import React, {useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screen/Authentication/LoginScreen';
import MemberRegisterScreen from '../screen/Authentication/MemberRegisterScreen';
import OrganizerRegisterScreen from '../screen/Authentication/OrganizerRegisterScreen';
import BottomTabNavigation from './BottomTabNavigation';
import {AuthContext} from '../service/AuthProvider';
import ResetPasswordStackNavigation from './ResetPasswordStackNavigation';

export type RootStackNavParamList = {
  MainBottomTab: undefined;
  Login: undefined;
  ResetPassword: undefined;
  MemberRegister: undefined;
  OrganizerRegister: undefined;
};

function RootStackNavigation() {
  const {isLoggedIn} = useContext(AuthContext);
  const Stack = createNativeStackNavigator<RootStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="MainBottomTab"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="MainBottomTab" component={BottomTabNavigation} />
      {!isLoggedIn ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordStackNavigation} />
          <Stack.Screen name="MemberRegister" component={MemberRegisterScreen} />
          <Stack.Screen name="OrganizerRegister" component={OrganizerRegisterScreen} />
        </>
      ) : null}
    </Stack.Navigator>
  );
}

export default RootStackNavigation;
