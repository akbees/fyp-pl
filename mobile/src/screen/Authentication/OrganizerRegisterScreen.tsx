import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const OrganizerRegisterScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Organizer Register Screen</Text>
      <Button
        title="Home"
        color={'#cd90ee'}
        onPress={() => navigation.replace('MainBottomTab')}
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

export default OrganizerRegisterScreen;
