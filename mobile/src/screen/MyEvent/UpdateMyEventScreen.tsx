import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const UpdateMyEventScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Update My Owned Event</Text>
      <Button
        title="view my event"
        color={'#cd90ee'}
        onPress={() => navigation.navigate('ViewMyEvent')}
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

export default UpdateMyEventScreen;
