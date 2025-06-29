import React, {useContext, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Button,
  TextInput,
  GestureResponderEvent,
  Pressable,
} from 'react-native';
import {colorStyles, formStyles, layoutStyles, textStyles} from '../../../style';
import {LoaderContext} from '../../../service/LoaderProvider';
import UserService from '../../../service/UserService';

const OtpAuthScreen = ({navigation, route}: any) => {
  const {email} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const [otpValue, setOtpValue] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // handle user input
  const inputHandler = (value: string) => {
    setOtpValue(_prev => value);
  };

  // handle form submit
  const submitInput = async (event: GestureResponderEvent) => {
    event.preventDefault();
    setErrorMessage('');
    switchLoader(true);

    try {
      const response = await UserService.checkOTP({
        email: email,
        otp: otpValue,
      });

      if (response.status === 200) {
        switchLoader(false);
        navigation.replace('NewPassword', {
          email: email,
          otp: otpValue,
        });
      }
    } catch (error: any) {
      switchLoader(false);
      setErrorMessage(error.response.data.message);
    }
  };

  return (
    <View style={layoutStyles.container}>
      <View style={[layoutStyles.boxHCenter, layoutStyles.column]}>
        <Image style={styles.appLogo} source={require('../../../images/logo.png')} />
        <Text style={[textStyles.title, colorStyles.alternate]}>Validate OTP</Text>

        <View style={formStyles.row}>
          <Text style={[textStyles.text1, textStyles.textCenter, colorStyles.info]}>
            Check your inbox for verification pin
          </Text>
        </View>
      </View>

      <View style={formStyles.form}>
        {/* displaying login request error */}
        {errorMessage !== '' ? (
          <View style={[formStyles.row, formStyles.formMessage, colorStyles.errorBg]}>
            <Text>{errorMessage}</Text>
          </View>
        ) : null}

        <View style={formStyles.row}>
          <Text style={formStyles.label}>Enter Verification PIN</Text>
          <TextInput
            style={formStyles.input}
            placeholder="Verification PIN"
            keyboardType="number-pad"
            value={otpValue}
            onChangeText={newText => inputHandler(newText)}
          />
        </View>

        <View style={formStyles.row}>
          <Button
            title="verify otp"
            color={'#754ccd'}
            onPress={event => submitInput(event)}
          />
        </View>

        <View style={formStyles.row}>
          <Button
            title="resend otp"
            color={'#754ccd'}
            onPress={event => console.log(event)}
          />
        </View>

        <View style={[formStyles.row, layoutStyles.row]}>
          <Text style={textStyles.text1}>Go back to </Text>
          <Pressable onPress={() => navigation.replace('Login')}>
            <Text style={textStyles.link}>Login</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  appLogo: {
    marginTop: 40,
    width: 150,
    height: 150,
    borderRadius: 30,
  },
});

export default OtpAuthScreen;
// countdown timer
// validate otp -> done
// redirect to new password screen
