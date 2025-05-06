import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import EventBookingScreen from '../screen/Event/EventBookingScreen';
import MyEventsScreen from '../screen/MyEvent/MyEventsScreen';
import MyAccountScreen from '../screen/MyAccount/MyAccountScreen';

import {DrawerContentScrollView, DrawerItemList} from '@react-navigation/drawer';
import {StyleSheet, Text, View} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';

export type MainDrawerNavParamList = {
  EventBooking: undefined;
  MyEvents: undefined;
  MyAccount: undefined;
};

// props = {state, navigation, descriptors}
const CustomDrawerContent = (props: any) => {
  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <Text style={styles.headerText}>
          <AntDesign name="user" size={30} color="#d7a6f2" /> Akshaye Kumar Beeso
        </Text>
      </View>
      <View style={styles.drawerContent}>
        <DrawerContentScrollView {...props}>
          <DrawerItemList {...props} />
        </DrawerContentScrollView>
      </View>
      <View style={styles.drawerFooter}>
        <Text style={styles.text}>Sign Out</Text>
      </View>
    </View>
  );
};

function AccountDrawerNavigator() {
  const Drawer = createDrawerNavigator<MainDrawerNavParamList>();
  return (
    <Drawer.Navigator
      initialRouteName="MyAccount"
      defaultStatus="closed"
      backBehavior="none"
      drawerContent={props => CustomDrawerContent({...props})}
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
      <Drawer.Screen name="MyAccount" component={MyAccountScreen} />
      <Drawer.Screen name="EventBooking" component={EventBookingScreen} />
      <Drawer.Screen name="MyEvents" component={MyEventsScreen} />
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
