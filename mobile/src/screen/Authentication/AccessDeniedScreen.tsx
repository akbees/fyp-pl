import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import {RootStackNavParamList} from '../../navigation/RootStackNavigation';

const AccessDeniedScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Access Denied</Text>
      <Text style={styles.text}>You do not have access permission</Text>
      <Text style={styles.text}>Login required to have access</Text>

      <Button title="Login" color={'#754ccd'} onPress={() => navigation.navigate('Login')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 50,
    backgroundColor: '#191919',
  },
  h1: {
    color: '#bb449d',
    fontSize: 35,
    paddingVertical: 15,
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '500',
    fontSize: 20,
    marginVertical: 5,
  },
});

export default AccessDeniedScreen;
