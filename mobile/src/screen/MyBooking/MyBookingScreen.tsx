import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const MyBookingScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>MyBookingScreen</Text>
      <Button title="Login" color={'#cd90ee'} onPress={() => navigation.replace('Login')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191919',
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '700',
    fontSize: 20,
  },
});

export default MyBookingScreen;
