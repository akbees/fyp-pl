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
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../../service/LoaderProvider';
import UserService from '../../../service/UserService';

const FindAccountScreen = ({navigation}: any) => {
  const {switchLoader} = useContext(LoaderContext);
  const [email, setEmail] = useState('member@mailto.com');
  const [inputError, setInputError] = useState('');
  const [apiError, setApiError] = useState('');

  const inputSchema = YupFormValidator.string()
    .required('email is required')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email');

  const emailValidation = async (): Promise<undefined | string> => {
    const validation = await inputSchema
      .validate(email, {abortEarly: true})
      .catch(errors => {
        setInputError(errors.message);
      });

    if (validation === undefined) {
      return;
    }

    return validation;
  };

  // handle user input
  const inputHandler = (value: string) => {
    setEmail(_prev => value);
  };

  // handle form submit
  const submitInput = async (event: GestureResponderEvent) => {
    event.preventDefault();
    setInputError('');
    setApiError('');

    // validating the input email
    const validInput = await emailValidation();

    // check if input email validation
    if (validInput === undefined) {
      // stop execution if form has errors
      return;
    }

    switchLoader(true);
    try {
      const response = await UserService.sentOTP({email: validInput});

      if (response.status === 200) {
        switchLoader(false);
        navigation.replace('OtpAuth', {email: validInput});
      }
    } catch (error: any) {
      switchLoader(false);
      setApiError(error.response.data.message);
    }
  };

  return (
    <View style={layoutStyles.container}>
      <View style={[layoutStyles.boxHCenter, layoutStyles.column]}>
        <Image style={styles.appLogo} source={require('../../../images/logo.png')} />
        <Text style={[textStyles.title, colorStyles.alternate]}>Find your account</Text>
      </View>

      <View style={formStyles.form}>
        {/* displaying login request error */}
        {apiError !== '' ? (
          <View style={[formStyles.row, formStyles.formMessage, colorStyles.errorBg]}>
            <Text>{apiError}</Text>
          </View>
        ) : null}

        <View style={formStyles.row}>
          <Text style={formStyles.label}>Enter your email or mobile number</Text>
          <TextInput
            style={inputError !== '' ? formStyles.inputError : formStyles.input}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={newText => inputHandler(newText)}
          />
          {inputError !== '' ? (
            <Text style={formStyles.errorMessage}>{inputError}</Text>
          ) : null}
        </View>

        <View style={formStyles.row}>
          <Button
            title="Find Account"
            color={'#754ccd'}
            onPress={event => submitInput(event)}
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

export default FindAccountScreen;
// request otp
// response otp sent
// countdown timer
// validate otp
// enter new password
