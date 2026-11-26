import React, {useContext, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Button,
  TextInput,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../../style';
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../../service/LoaderProvider';
import UserService from '../../../service/UserService';
import CustomAlert, {AlertMode, CustomAlertProps} from '../../../component/CustomAlert';
import Feather from 'react-native-vector-icons/Feather';

type FormInputType = {password: string; confirmPassword: string};

type RPasswordFormErrorType = {
  password: {error: boolean; message: string};
  confirmPassword: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const DefaultAlertProps: CustomAlertProps = {
  isVisible: false,
  mode: AlertMode.INFO,
  title: '',
  message: '',
  closeAlert: () => {},
};

const ResetPasswordScreen = ({navigation, route}: any) => {
  const {email, otp} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const [alertProps, setAlertProps] = useState<CustomAlertProps>(DefaultAlertProps);
  const [formInput, setFormInput] = useState<FormInputType>({
    password: 'secretKey',
    confirmPassword: 'secretKey',
  });

  const [formError, setFormError] = useState<RPasswordFormErrorType>({
    password: {error: false, message: ''},
    confirmPassword: {error: false, message: ''},
    form: {error: false, message: ''},
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formValidationSchema = YupFormValidator.object({
    password: YupFormValidator.string()
      .required('password is required')
      .min(8, 'at least 8 characters required'),
    confirmPassword: YupFormValidator.string()
      .required('Please confirm your password')
      .oneOf([YupFormValidator.ref('password')], 'Passwords must match'),
  });

  const closeAlertHandler = (visibility: boolean) => {
    setAlertProps(prev => ({...prev, isVisible: visibility}));
    navigation.replace('Login');
  };

  const formValidation = async (): Promise<undefined | FormInputType> => {
    const validation = await formValidationSchema
      .validate(formInput, {abortEarly: false})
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

  const clearFormMessage = (): void => {
    // clearing old errors
    setFormError(_prev => ({
      password: {error: false, message: ''},
      confirmPassword: {error: false, message: ''},
      form: {error: false, message: ''},
    }));
  };

  // handle user input
  const inputHandler = (value: string, key: string) => {
    setFormInput(prev => ({...prev, [key]: value}));
  };

  // handle form submit
  const submitInput = async () => {
    clearFormMessage();

    // validating the form input
    const validFormData = await formValidation();

    // check if credentials are valid
    if (validFormData === undefined) {
      // stop execution if form has errors
      return;
    }

    switchLoader(true);

    try {
      const response = await UserService.resetPassword({
        email: email,
        password: validFormData.password,
        otp: otp,
      });

      if (response.status === 200) {
        switchLoader(false);
        setAlertProps(prev => ({
          ...prev,
          isVisible: true,
          mode: AlertMode.INFO,
          title: 'Success Alert',
          message: response.data.message,
        }));
      }
    } catch (error: any) {
      switchLoader(false);

      if (error.response) {
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));
        return;
      }

      setFormError(prev => ({
        ...prev,
        form: {error: true, message: error.message},
      }));
    }
  };

  return (
    <>
      <View
        style={[layoutStyles.container, layoutStyles.boxHCenter, layoutStyles.boxVLeft]}>
        <View style={[layoutStyles.boxHCenter, layoutStyles.column]}>
          <Image style={styles.appLogo} source={require('../../../images/logo.png')} />
          <Text style={[textStyles.title, colorStyles.alternate]}>New Password</Text>
        </View>

        <View style={formStyles.form}>
          {/* displaying request error */}
          {formError.form.error ? (
            <View style={[formStyles.row, formStyles.formMessage, colorStyles.errorBg]}>
              <Text>{formError.form.message}</Text>
            </View>
          ) : null}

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
                value={formInput.password}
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
              <Text style={formStyles.errorMessage}>{formError.password.message}</Text>
            ) : null}
          </View>

          <View style={formStyles.row}>
            <Text style={formStyles.label}>Confirm Password</Text>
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
                placeholder="Confirm Password"
                secureTextEntry={!showConfirmPassword}
                value={formInput.confirmPassword}
                onChangeText={newText => inputHandler(newText, 'confirmPassword')}
              />
              <TouchableOpacity
                style={layoutStyles.boxVCenter}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Feather
                  name={showPassword ? 'eye' : 'eye-off'}
                  style={formStyles.passwordIcon}
                />
              </TouchableOpacity>
            </View>
            {formError.confirmPassword.error ? (
              <Text style={formStyles.errorMessage}>
                {formError.confirmPassword.message}
              </Text>
            ) : null}
          </View>

          <View style={formStyles.row}>
            <Button
              title="Reset Password"
              color={colors.primary.main}
              onPress={() => submitInput()}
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

      <CustomAlert
        isVisible={alertProps.isVisible}
        mode={alertProps.mode}
        title={alertProps.title}
        message={alertProps.message}
        closeAlert={() => closeAlertHandler(false)}
      />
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
});

export default ResetPasswordScreen;
