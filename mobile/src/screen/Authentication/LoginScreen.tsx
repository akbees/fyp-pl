import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import {RootStackNavParamList} from '../../navigation/RootStackNavigation';
// import {NativeStackScreenProps} from '@react-navigation/native-stack';

// type LoginScreenProps = NativeStackScreenProps<RootStackNavParamList, 'Login'>;

const LoginScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>LoginScreen</Text>
      <Button
        title="Reset Password"
        color={'#cd90ee'}
        onPress={() => navigation.replace('ResetPassword')}
      />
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
      <Button title="Home" color={'#cd90ee'} onPress={() => navigation.replace('MainBottomTab')} />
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

export default LoginScreen;
