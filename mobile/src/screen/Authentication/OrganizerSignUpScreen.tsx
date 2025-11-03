import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React, {useContext, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  TextInput,
  Image,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {RootStackNavParamList} from '../../navigation/RootStackNavigation';
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../service/LoaderProvider';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import UserService from '../../service/UserService';
import CustomAlert, {AlertMode, CustomAlertProps} from '../../component/CustomAlert';
import Feather from 'react-native-vector-icons/Feather';

type FormInputType = {
  firstname: string;
  lastname: string;
  mobileNo: string;
  email: string;
  password: string;
};

type FormErrorType = {
  firstname: {error: boolean; message: string};
  lastname: {error: boolean; message: string};
  mobileNo: {error: boolean; message: string};
  email: {error: boolean; message: string};
  password: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const OrganizerSignUpScreen = () => {
  const {switchLoader} = useContext(LoaderContext);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();
  const [formData, setFormData] = useState<FormInputType>({
    firstname: 'John',
    lastname: 'Murphy',
    mobileNo: '59258224',
    email: 'tiparess17@gmail.com',
    password: 'secretKey',
  });
  const [formError, setFormError] = useState<FormErrorType>({
    firstname: {error: false, message: ''},
    lastname: {error: false, message: ''},
    mobileNo: {error: false, message: ''},
    email: {error: false, message: ''},
    password: {error: false, message: ''},
    form: {error: false, message: ''},
  });
  const [alertProps, setAlertProps] = useState<CustomAlertProps>({
    isVisible: false,
    mode: AlertMode.INFO,
    title: '',
    message: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const formValidationSchema = YupFormValidator.object({
    firstname: YupFormValidator.string().required('firstname is required'),
    lastname: YupFormValidator.string().required('lastname is required'),
    mobileNo: YupFormValidator.string()
      .required('mobile no is required')
      .matches(/^\d{8}$/, 'accept 8 numbers only'),
    email: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    password: YupFormValidator.string()
      .required('password is required')
      .min(8, 'at least 8 characters required'),
  });

  const formValidation = async (): Promise<undefined | FormInputType> => {
    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
      .catch(errors => {
        errors.inner.forEach((error: any) => {
          const newError = {error: true, message: error.message};
          setFormError(prev => ({...prev, [error.path]: newError}));
        });
      });

    if (validation === undefined) {
      return;
    }

    return validation;
  };

  const clearFormError = (): void => {
    // clearing old errors
    setFormError(_prev => ({
      firstname: {error: false, message: ''},
      lastname: {error: false, message: ''},
      mobileNo: {error: false, message: ''},
      email: {error: false, message: ''},
      password: {error: false, message: ''},
      form: {error: false, message: ''},
    }));
  };

  // handle user input
  const inputHandler = (value: string, key: string) => {
    setFormData((prev: any) => ({...prev, [key]: value}));
  };

  // handle form submit
  const submitInput = async () => {
    clearFormError();

    // validating the form input
    const validInput = await formValidation();

    // check if form inputs are valid
    if (validInput === undefined) {
      // stop execution if form has errors
      return;
    }

    try {
      switchLoader(true);
      const response = await UserService.registerMember(validInput);

      if (response.status === 200) {
        switchLoader(false);
        setAlertProps({
          isVisible: true,
          mode: AlertMode.SUCCESS,
          title: 'Success Alert',
          message: response.data.message,
        });
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 500) {
        switchLoader(false);
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));
      }

      setFormError(prev => ({
        ...prev,
        form: {error: true, message: 'Internal server error occurred'},
      }));
    }
  };

  const closeAlert = () => {
    setAlertProps({isVisible: false, mode: AlertMode.INFO, title: '', message: ''});
    navigation.replace('Login');
  };

  return (
    <>
      <KeyboardAvoidingView behavior="height" style={{flex: 1}}>
        <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-end'}}>
          <View
            style={[
              layoutStyles.container,
              layoutStyles.boxHCenter,
              layoutStyles.boxVLeft,
            ]}>
            <View style={[layoutStyles.boxHCenter, layoutStyles.column]}>
              <Image style={styles.appLogo} source={require('../../images/logo.png')} />
              <Text style={[textStyles.title, colorStyles.alternate]}>
                Organizer Sign Up
              </Text>
            </View>

            <View style={formStyles.form}>
              {/* displaying login request error */}
              {formError.form.error ? (
                <View
                  style={[formStyles.row, formStyles.formMessage, colorStyles.errorBg]}>
                  <Text>{formError.form.message}</Text>
                </View>
              ) : null}

              <View style={formStyles.row}>
                <Text style={formStyles.label}>Firstname</Text>
                <TextInput
                  style={
                    formError.firstname.error ? formStyles.inputError : formStyles.input
                  }
                  placeholder="Firstname"
                  keyboardType="default"
                  value={formData.firstname}
                  onChangeText={newText => inputHandler(newText, 'firstname')}
                />
                {formError.firstname.error ? (
                  <Text style={formStyles.errorMessage}>
                    {formError.firstname.message}
                  </Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Text style={formStyles.label}>Lastname</Text>
                <TextInput
                  style={
                    formError.lastname.error ? formStyles.inputError : formStyles.input
                  }
                  placeholder="Lastname"
                  keyboardType="default"
                  value={formData.lastname}
                  onChangeText={newText => inputHandler(newText, 'lastname')}
                />
                {formError.lastname.error ? (
                  <Text style={formStyles.errorMessage}>
                    {formError.lastname.message}
                  </Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Text style={formStyles.label}>Mobile No</Text>
                <TextInput
                  style={
                    formError.mobileNo.error ? formStyles.inputError : formStyles.input
                  }
                  placeholder="Mobile No"
                  keyboardType="number-pad"
                  value={formData.mobileNo}
                  onChangeText={newText => inputHandler(newText, 'mobileNo')}
                />
                {formError.mobileNo.error ? (
                  <Text style={formStyles.errorMessage}>
                    {formError.mobileNo.message}
                  </Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Text style={formStyles.label}>Email</Text>
                <TextInput
                  style={formError.email.error ? formStyles.inputError : formStyles.input}
                  placeholder="Email"
                  keyboardType="email-address"
                  value={formData.email}
                  onChangeText={newText => inputHandler(newText, 'email')}
                />
                {formError.email.error ? (
                  <Text style={formStyles.errorMessage}>{formError.email.message}</Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Text style={formStyles.label}>Password</Text>
                <View
                  style={
                    formError.password.error
                      ? formStyles.passwordErrorWrap
                      : formStyles.passwordWrap
                  }>
                  <TextInput
                    style={
                      formError.password.error
                        ? formStyles.inputPasswordError
                        : formStyles.inputPassword
                    }
                    placeholder="Password"
                    secureTextEntry={!showPassword}
                    value={formData.password}
                    onChangeText={newText => inputHandler(newText, 'password')}
                  />
                  <TouchableOpacity
                    style={layoutStyles.boxVCenter}
                    onPress={() => setShowPassword(!showPassword)}>
                    <Feather
                      name={showPassword ? 'eye' : 'eye-off'}
                      style={formStyles.passwordIcon}
                    />
                  </TouchableOpacity>
                </View>
                {formError.password.error ? (
                  <Text style={formStyles.errorMessage}>
                    {formError.password.message}
                  </Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Button
                  title="Sign up"
                  color={colors.primary.main}
                  onPress={() => submitInput()}
                />
              </View>

              <View style={[formStyles.row, layoutStyles.row]}>
                <Pressable onPress={() => navigation.replace('ResetPassword')}>
                  <Text style={textStyles.link}>Forget Password?</Text>
                </Pressable>
              </View>

              <View style={[formStyles.row, layoutStyles.row]}>
                <Pressable onPress={() => navigation.replace('MemberSignUp')}>
                  <Text style={textStyles.link}>Sign Up</Text>
                </Pressable>
                <Text style={[textStyles.text1, colorStyles.primary]}>
                  {' as member instead?'}
                </Text>
              </View>
            </View>
          </View>

          <CustomAlert
            isVisible={alertProps.isVisible}
            mode={alertProps.mode}
            title={alertProps.title}
            message={alertProps.message}
            closeAlert={() => closeAlert()}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

const styles = StyleSheet.create({
  appLogo: {
    marginTop: 40,
    width: 150,
    height: 150,
    borderRadius: 30,
  },
  title: {
    textAlign: 'center',
    color: '#EBD3F8',
    fontWeight: '800',
    fontSize: 25,
    marginVertical: 20,
  },
});

export default OrganizerSignUpScreen;
