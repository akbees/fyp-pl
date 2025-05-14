import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomDrawerLayout from './CustomDrawerLayout';
import {StyleSheet} from 'react-native';
import HomeScreen from '../screen/HomeScreen';
import ContactUsScreen from '../screen/ContactUsScreen';
import AboutUsScreen from '../screen/AboutUsScreen';
import EventStackNavigation from './EventStackNavigation';

export type MainDrawerNavParamList = {
  Home: undefined;
  EventScreens: undefined;
  ContactUs: undefined;
  AboutUs: undefined;
};

function MainDrawerNavigator() {
  const Drawer = createDrawerNavigator<MainDrawerNavParamList>();
  return (
    <Drawer.Navigator
      initialRouteName="Home"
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
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen
        name="EventScreens"
        component={EventStackNavigation}
        options={{
          title: 'Events',
        }}
      />
      <Drawer.Screen
        name="ContactUs"
        component={ContactUsScreen}
        options={{
          title: 'Contact Us',
        }}
      />
      <Drawer.Screen
        name="AboutUs"
        component={AboutUsScreen}
        options={{
          title: 'About Us',
        }}
      />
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

export default MainDrawerNavigator;
