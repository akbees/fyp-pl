import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const ViewMyEventScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>View My Owned Event</Text>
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

export default ViewMyEventScreen;
