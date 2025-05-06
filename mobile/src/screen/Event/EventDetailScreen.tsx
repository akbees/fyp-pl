import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';

const EventDetailScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Event Detail Screen</Text>
      <Text style={styles.text}>Event Description</Text>

      <Pressable onPress={() => navigation.navigate('EventBooking')}>
        <Text style={styles.btn}>Book Event</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191919',
  },
  text: {
    color: '#e1bcf5',
    fontSize: 22,
  },
  btn: {
    color: '#660066',
    backgroundColor: '#ffccff',
    fontWeight: '700',
    fontSize: 20,
    width: 90,
    textAlign: 'center',
  },
});

export default EventDetailScreen;
