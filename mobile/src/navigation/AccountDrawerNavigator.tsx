import React, {useContext} from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomDrawerLayout from './CustomDrawerLayout';
import MyAccountScreen from '../screen/MyAccount/MyAccountScreen';
import UpdateAccountScreen from '../screen/MyAccount/UpdateAccountScreen';
import DeleteAccountScreen from '../screen/MyAccount/DeleteAccountScreen';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';
import {colors, textStyles} from '../style';

export type AccountDrawerNavParamList = {
  MyAccount: undefined;
  UpdateAccount: undefined;
  DeleteAccount: undefined;
};

function AccountDrawerNavigator() {
  const {hasAccess} = useContext(AuthContext);
  const Drawer = createDrawerNavigator<AccountDrawerNavParamList>();

  return (
    <Drawer.Navigator
      initialRouteName="MyAccount"
      defaultStatus="closed"
      backBehavior="none"
      drawerContent={props => CustomDrawerLayout({...props})}
      screenOptions={{
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: '#0d0d0d',
          height: 55,
        },
        headerTintColor: colors.headerTintColor,
        drawerActiveTintColor: '#EBD3F8',
        drawerLabelStyle: {
          color: colors.secondary.main,
          fontSize: 20,
        },
      }}>
      {hasAccess(['ROLE_MEMBER', 'ROLE_ORGANIZER']) ? (
        <>
          <Drawer.Screen
            name="MyAccount"
            component={MyAccountScreen}
            options={{
              title: 'My Account',
            }}
          />
          <Drawer.Screen
            name="UpdateAccount"
            component={UpdateAccountScreen}
            options={{
              title: 'Update Account',
            }}
          />
          <Drawer.Screen
            name="DeleteAccount"
            component={DeleteAccountScreen}
            options={{
              title: 'Delete Account',
            }}
          />
        </>
      ) : (
        <Drawer.Screen
          name="MyAccount"
          component={AccessDeniedScreen}
          options={{
            title: 'My Account',
          }}
        />
      )}
    </Drawer.Navigator>
  );
}

export default AccountDrawerNavigator;
