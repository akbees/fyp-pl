import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const ListMyEventScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>List of my Owned Events (Organizer's)</Text>
      <Button
        title="view my event"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('ViewMyEvent')}
      />
      <Button
        title="update my event"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('UpdateMyEvent')}
      />
      <Button
        title="back to list"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('ListMyEvent')}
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

export default ListMyEventScreen;
