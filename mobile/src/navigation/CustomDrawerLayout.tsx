import {DrawerContentScrollView, DrawerItemList} from '@react-navigation/drawer';
import React, {useContext} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AuthContext} from '../service/AuthProvider';
import {RootStackNavParamList} from './RootStackNavigation';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {colors} from '../style';

// props = {state, navigation, descriptors}
const CustomDrawerLayout = (props: any) => {
  const {isLoggedIn, userData, logout} = useContext(AuthContext);
  const rootNavigation =
    useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();

  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <Text style={styles.headerText}>
          <AntDesign name="user" size={30} color={colors.primary.light} />{' '}
          {userData.email !== '' ? userData.email : 'Guest'}
        </Text>
      </View>
      <View style={styles.drawerContent}>
        <DrawerContentScrollView {...props}>
          <DrawerItemList {...props} />
        </DrawerContentScrollView>
      </View>
      <View style={styles.drawerFooter}>
        {isLoggedIn ? (
          <Pressable onPress={() => logout()}>
            <Text style={styles.logout}>Logout</Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => rootNavigation.navigate('Login')}>
            <Text style={styles.logout}>Login</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#191919',
  },
  drawerHeader: {
    justifyContent: 'center',
    height: 55,
    paddingHorizontal: 15,
    backgroundColor: colors.headerBg,
  },
  headerText: {
    color: colors.primary.light,
    fontSize: 23,
    fontWeight: 800,
  },
  drawerContent: {
    flex: 1,
    borderWidth: 0,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#222222',
    color: '#ffd900',
  },
  drawerFooter: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '700',
    fontSize: 25,
  },
  logout: {
    color: colors.secondary.main,
    fontWeight: '700',
    fontSize: 23,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
});

export default CustomDrawerLayout;
