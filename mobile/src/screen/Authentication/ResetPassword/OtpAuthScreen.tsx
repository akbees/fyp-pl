import React, {useContext, useState} from 'react';
import {View, Text, StyleSheet, Image, Button, TextInput, Pressable} from 'react-native';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../../style';
import {LoaderContext} from '../../../service/LoaderProvider';
import UserService from '../../../service/UserService';

const OtpAuthScreen = ({navigation, route}: any) => {
  const {email} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const [otpValue, setOtpValue] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [otpMessage, setOtpMessage] = useState('Check your inbox for verification code');

  // handle user input
  const inputHandler = (value: string) => {
    setOtpValue(_prev => value);
  };

  // resend otp
  const reSendOtp = async () => {
    setErrorMessage('');
    setOtpMessage('');

    switchLoader(true);
    try {
      const response = await UserService.sentOTP({email: email});

      if (response.status === 200) {
        switchLoader(false);
        setOtpMessage('Check your inbox for verification code');
      }
    } catch (error: any) {
      switchLoader(false);
      setErrorMessage(error.response.data.message);
    }
  };

  // handle form submit
  const submitInput = async () => {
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
    <View
      style={[layoutStyles.container, layoutStyles.boxHCenter, layoutStyles.boxVLeft]}>
      <View style={[layoutStyles.boxHCenter, layoutStyles.column]}>
        <Image style={styles.appLogo} source={require('../../../images/logo.png')} />
        <Text style={[textStyles.title, colorStyles.alternate]}>Validate OTP</Text>

        {otpMessage ? (
          <View style={formStyles.row}>
            <Text style={[textStyles.text1, textStyles.textCenter, colorStyles.info]}>
              {otpMessage}
            </Text>
          </View>
        ) : null}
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
            color={colors.primary.main}
            onPress={() => submitInput()}
          />
        </View>

        <View style={formStyles.row}>
          <Button
            title="resend otp"
            color={colors.primary.main}
            onPress={() => reSendOtp()}
          />
        </View>

        <View style={[formStyles.row, layoutStyles.row]}>
          <Text style={[textStyles.text1, colorStyles.primary]}>Go back to </Text>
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
