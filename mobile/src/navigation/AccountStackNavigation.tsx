import React, {useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {colors, textStyles} from '../style';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';
import MyAccountScreen from '../screen/MyAccount/MyAccountScreen';
import UpdateAccountScreen from '../screen/MyAccount/UpdateAccountScreen';
import {User} from '../service/UserService';

export type AccountStackNavParamList = {
  MyAccount: undefined;
  UpdateAccount: {userDetail: User};
};

function AccountStackNavigation() {
  const {hasAccess} = useContext(AuthContext);
  const Stack = createNativeStackNavigator<AccountStackNavParamList>();

  return (
    <Stack.Navigator
      initialRouteName="MyAccount"
      screenOptions={{
        headerShown: true,
        title: 'My Account',
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: colors.headerBg,
        },
        headerTintColor: colors.headerTintColor,
        animation: 'none',
      }}>
      {hasAccess(['ROLE_MEMBER', 'ROLE_ORGANIZER']) ? (
        <>
          <Stack.Screen name="MyAccount" component={MyAccountScreen} />
          <Stack.Screen name="UpdateAccount" component={UpdateAccountScreen} />
        </>
      ) : (
        <Stack.Screen
          name="MyAccount"
          component={AccessDeniedScreen}
          options={{
            title: 'My Account',
          }}
        />
      )}
    </Stack.Navigator>
  );
}

export default AccountStackNavigation;
