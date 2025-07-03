import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const MyBookingScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Booked Event details</Text>
      <Button title="Cancel Booking" color={'#cd90ee'} />
      <Button
        title="back"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('ListMyBooking')}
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

export default MyBookingScreen;
