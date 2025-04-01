import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const ResetPasswordScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ResetPasswordScreen</Text>
      <Button title="Register" onPress={() => navigation.navigate('Register')} />
      <Button title="Home" color={'#cd90ee'} onPress={() => navigation.navigate('Home')} />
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

export default ResetPasswordScreen;
