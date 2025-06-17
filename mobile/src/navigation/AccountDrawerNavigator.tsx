import React, {useContext} from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomDrawerLayout from './CustomDrawerLayout';
import {StyleSheet} from 'react-native';
import MyAccountScreen from '../screen/MyAccount/MyAccountScreen';
import UpdateAccountScreen from '../screen/MyAccount/UpdateAccountScreen';
import DeleteAccountScreen from '../screen/MyAccount/DeleteAccountScreen';
import {AuthContext} from '../service/AuthProvider';
import AccessDeniedScreen from '../screen/Authentication/AccessDeniedScreen';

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
        headerTitleStyle: {fontSize: 23, color: '#d7a6f2'},
        headerStyle: {
          backgroundColor: '#0d0d0d',
        },
        headerTintColor: '#d7a6f2',
        drawerActiveTintColor: '#EBD3F8',
        drawerLabelStyle: {
          color: '#ffffff',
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

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#191919',
  },
  drawerHeader: {
    justifyContent: 'center',
    height: 70,
  },
  headerText: {
    color: '#d7a6f2',
    marginLeft: 20,
    fontSize: 23,
  },
  drawerContent: {
    flex: 1,
    borderWidth: 0,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#222222',
  },
  drawerFooter: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '700',
    fontSize: 20,
  },
});

export default AccountDrawerNavigator;
