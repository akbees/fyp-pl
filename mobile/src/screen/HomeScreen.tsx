import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={[styles.text, styles.textBold]}>HomeScreen</Text>
      <Text style={styles.text}>Find an Event</Text>
      <Text style={styles.text}>Upcomming Events</Text>
      <Text style={styles.text}>Browse By Category</Text>
      <Text style={styles.text}>Why Choose Program Locale</Text>
      <Text style={styles.text}>Our Partners</Text>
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
  textBold: {
    fontWeight: 'bold',
  },
  btn: {
    backgroundColor: '#cd90ee',
  },
});

export default HomeScreen;
