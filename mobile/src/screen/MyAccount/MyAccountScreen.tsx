import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const MyAccountScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>MyAccountScreen</Text>
      <Text style={styles.text}>Card Details</Text>
      <Text style={styles.text}>Change Password</Text>
      <Text style={styles.text}>Request Account Removal</Text>
      <Button
        title="Login"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('Login')}
      />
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

export default MyAccountScreen;
