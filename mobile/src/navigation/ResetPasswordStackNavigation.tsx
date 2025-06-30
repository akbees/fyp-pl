import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FindAccountScreen from '../screen/Authentication/ResetPassword/FindAccountScreen';
import OtpAuthScreen from '../screen/Authentication/ResetPassword/OtpAuthScreen';
import NewPasswordScreen from '../screen/Authentication/ResetPassword/ResetPasswordScreen';

export type ResetPasswordStackNavParamList = {
  FindAccount: undefined;
  OtpAuth: {email: string};
  NewPassword: {
    email: string;
    otp: string;
  };
};

function RootStackNavigation() {
  const Stack = createNativeStackNavigator<ResetPasswordStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="FindAccount"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="FindAccount" component={FindAccountScreen} />
      <Stack.Screen name="OtpAuth" component={OtpAuthScreen} />
      <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
    </Stack.Navigator>
  );
}

export default RootStackNavigation;
