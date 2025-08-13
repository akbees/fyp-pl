import React, {useContext, useState} from 'react';
import {View, Text, Button} from 'react-native';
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
      <Text style={[textStyles.text1]}>HomeScreen</Text>
      <Text style={textStyles.text1}>Find an Event</Text>
      <Text style={textStyles.text1}>Upcoming Events</Text>
      <Text style={textStyles.text1}>Browse By Category</Text>
      <Text style={textStyles.text1}>Why Choose Program Locale</Text>
      <Text style={textStyles.text1}>Our Partners</Text>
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
        mode={AlertMode.SUCCESS}
        title={title}
        message={message}
        closeAlert={() => updateAlertVisibility(false)}
      />
    </View>
  );
};

export default HomeScreen;
