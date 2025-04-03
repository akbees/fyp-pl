import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const EventBookingScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Event Booking Screen</Text>
      <Text style={styles.text}>Event booking form</Text>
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

export default EventBookingScreen;
