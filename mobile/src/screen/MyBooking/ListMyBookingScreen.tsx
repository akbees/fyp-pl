import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const ListMyBookingScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>List of My Booking (Member's)</Text>
      <Button
        title="View booking"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('ViewMyBooking')}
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

export default ListMyBookingScreen;
