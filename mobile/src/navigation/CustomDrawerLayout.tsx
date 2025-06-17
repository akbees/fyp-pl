import {DrawerContentScrollView, DrawerItemList} from '@react-navigation/drawer';
import {useContext} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AuthContext} from '../service/AuthProvider';
import {RootStackNavParamList} from './RootStackNavigation';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {BottomTabNavParamList} from './BottomTabNavigation';

// props = {state, navigation, descriptors}
const CustomDrawerLayout = (props: any) => {
  const {isLoggedIn, logout} = useContext(AuthContext);
  const bottomTabNavigation = useNavigation<BottomTabNavigationProp<BottomTabNavParamList>>();
  const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();

  const logoutHandler = () => {
    const isLogout = logout();

    if (isLogout) {
      console.log('logging out');

      bottomTabNavigation.navigate('Main');
      // remove all nav history and nav to login / home
    }
  };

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
        {isLoggedIn ? (
          <Pressable onPress={() => logoutHandler()}>
            <Text style={styles.logout}>Logout</Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => rootNavigation.replace('Login')}>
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
    fontSize: 25,
  },
  logout: {
    color: '#bb449d',
    fontWeight: '700',
    fontSize: 23,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
});

export default CustomDrawerLayout;
