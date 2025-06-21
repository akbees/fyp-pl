import React, {useContext, useState} from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import CustomAlert from '../component/CustomAlert';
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
    <View style={styles.container}>
      <Text style={[styles.text, styles.textBold]}>HomeScreen</Text>
      <Text style={styles.text}>Find an Event</Text>
      <Text style={styles.text}>Upcoming Events</Text>
      <Text style={styles.text}>Browse By Category</Text>
      <Text style={styles.text}>Why Choose Program Locale</Text>
      <Text style={styles.text}>Our Partners</Text>
      <Button title="Show loader" onPress={() => showLoader(true)} />
      <Button title="Show alert" onPress={() => showAlert()} />

      <View style={[layoutStyles.boxHCenter]}>
        <Text style={[textStyles.text1, colorStyles.primary]}>primary</Text>
        <Text style={[textStyles.text1, colorStyles.secondary]}>secondary</Text>
        <Text style={[textStyles.text1, colorStyles.alternate]}>alternate</Text>
        <Text style={[textStyles.text1, colorStyles.info]}>info</Text>
        <Text style={[textStyles.text1, colorStyles.success]}>success</Text>
        <Text style={[textStyles.text1, colorStyles.warning]}>warning</Text>
        <Text style={[textStyles.text1, colorStyles.error]}>error</Text>
      </View>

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
  glass: {
    width: 250,
    padding: 20,
    borderRadius: 20,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default HomeScreen;
