import React, {useContext, useState} from 'react';
import {View, Text, StyleSheet, Alert, Button} from 'react-native';
import CustomAlert from '../component/CustomAlert';
import {LoaderContext} from '../service/LoaderProvider';

const HomeScreen = () => {
  const {toggleLoader} = useContext(LoaderContext);
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const showLoader = (val: boolean) => {
    toggleLoader(val);
    setTimeout(() => {
      toggleLoader(!val);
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
    <View style={styles.container}>
      <Text style={[styles.text, styles.textBold]}>HomeScreen</Text>
      <Text style={styles.text}>Find an Event</Text>
      <Text style={styles.text}>Upcoming Events</Text>
      <Text style={styles.text}>Browse By Category</Text>
      <Text style={styles.text}>Why Choose Program Locale</Text>
      <Text style={styles.text}>Our Partners</Text>
      <Button title="Show loader" onPress={() => showLoader(true)} />
      <Button title="Show alert" onPress={() => showAlert()} />

      <CustomAlert
        isVisible={isAlertVisible}
        title={title}
        message={message}
        closeAlert={() => updateAlertVisibility(false)}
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
  textBold: {
    fontWeight: 'bold',
  },
  btn: {
    backgroundColor: '#cd90ee',
  },
});

export default HomeScreen;
