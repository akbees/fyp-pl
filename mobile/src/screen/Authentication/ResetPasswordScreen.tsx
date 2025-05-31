import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';

const ResetPasswordScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ResetPasswordScreen</Text>

      <Button
        title="Member Registration"
        color={'#cd90ee'}
        onPress={() => navigation.replace('MemberRegister')}
      />
      <Button
        title="Organizer Registration"
        color={'#cd90ee'}
        onPress={() => navigation.replace('OrganizerRegister')}
      />
      <Button title="Home" color={'#cd90ee'} onPress={() => navigation.navigate('MainBottomTab')} />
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

export default ResetPasswordScreen;
