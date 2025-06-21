import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import CustomDrawerLayout from './CustomDrawerLayout';
import HomeScreen from '../screen/HomeScreen';
import ContactUsScreen from '../screen/ContactUsScreen';
import AboutUsScreen from '../screen/AboutUsScreen';
import EventStackNavigation from './EventStackNavigation';
import {colors, textStyles} from '../style';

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
        headerTitleStyle: textStyles.headerTitle,
        headerStyle: {
          backgroundColor: colors.headerBg,
          height: 55,
        },
        headerTintColor: colors.headerTintColor,
        drawerActiveTintColor: '#EBD3F8',
        drawerLabelStyle: {
          color: colors.secondary.main,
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

export default MainDrawerNavigator;
