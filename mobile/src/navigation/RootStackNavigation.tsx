import React, {useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screen/Authentication/LoginScreen';
import MemberSignUpScreen from '../screen/Authentication/MemberSignUpScreen';
import OrganizerSignUpScreen from '../screen/Authentication/OrganizerSignUpScreen';
import BottomTabNavigation from './BottomTabNavigation';
import {AuthContext} from '../service/AuthProvider';
import ResetPasswordStackNavigation from './ResetPasswordStackNavigation';

export type RootStackNavParamList = {
  MainBottomTab: undefined;
  Login: undefined;
  ResetPassword: undefined;
  MemberSignUp: undefined;
  OrganizerSignUp: undefined;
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
          <Stack.Screen name="MemberSignUp" component={MemberSignUpScreen} />
          <Stack.Screen name="OrganizerSignUp" component={OrganizerSignUpScreen} />
        </>
      ) : null}
    </Stack.Navigator>
  );
}

export default RootStackNavigation;
