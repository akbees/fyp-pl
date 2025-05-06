import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const ContactUsScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ContactUsScreen</Text>
      <Button title="Login" onPress={() => navigation.navigate('Login')} />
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

export default ContactUsScreen;
