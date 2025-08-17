import React, {useContext, useState} from 'react';
import {View, Text, Button, Image, StyleSheet} from 'react-native';
import CustomAlert, {AlertMode} from '../component/CustomAlert';
import {LoaderContext} from '../service/LoaderProvider';
import {colorStyles, layoutStyles, textStyles} from '../style';

const HomeScreen = () => {
  const {switchLoader} = useContext(LoaderContext);
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const showLoader = (val: boolean) => {
    switchLoader(val);
    setTimeout(() => {
      switchLoader(!val);
    }, 5000);
  };

  const updateAlertVisibility = (value: boolean) => {
    setAlertVisible(value);
  };

  const showAlert = () => {
    setTitle('Warning');
    setMessage('This is a warning alert!');
    setAlertVisible(true);
  };

  return (
    <View style={layoutStyles.container}>
      <View style={[layoutStyles.column, layoutStyles.boxHCenter]}>
        <Image style={styles.appLogo} source={require('../images/logo.png')} />
        <Text style={[textStyles.title, colorStyles.primary]}>Welcome to</Text>
        <Text style={[textStyles.title, colorStyles.primary]}>Program Locale</Text>
        <Text style={[textStyles.title, colorStyles.primary]}>Event Booking App</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  appLogo: {
    marginTop: 40,
    width: 150,
    height: 150,
  },
});

export default HomeScreen;
