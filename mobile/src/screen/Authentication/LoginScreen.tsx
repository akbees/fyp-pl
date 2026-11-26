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
  TouchableOpacity,
} from 'react-native';
import {RootStackNavParamList} from '../../navigation/RootStackNavigation';
import * as YupFormValidator from 'yup';
import {AuthContext} from '../../service/AuthProvider';
import {LoaderContext} from '../../service/LoaderProvider';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import Feather from 'react-native-vector-icons/Feather';

type LoginCredentialType = {username: string; password: string};

type LoginFormErrorType = {
  username: {error: boolean; message: string};
  password: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const LoginScreen = () => {
  const {login} = useContext(AuthContext);
  const {switchLoader} = useContext(LoaderContext);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();
  const [LoginCredential, setLoginCredential] = useState<LoginCredentialType>({
    username: 'member@mailto.com',
    password: 'secretKey',
  });
  const [formError, setFormError] = useState<LoginFormErrorType>({
    username: {error: false, message: ''},
    password: {error: false, message: ''},
    form: {error: false, message: ''},
  });
  const [showPassword, setShowPassword] = useState(false);

  const loginValidationSchema = YupFormValidator.object({
    username: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    password: YupFormValidator.string()
      .required('password is required')
      .min(8, 'at least 8 characters required'),
  });

  const formValidation = async (): Promise<undefined | LoginCredentialType> => {
    const validation = await loginValidationSchema
      .validate(LoginCredential, {abortEarly: false})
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
      username: {error: false, message: ''},
      password: {error: false, message: ''},
      form: {error: false, message: ''},
    }));
  };

  // handle user input
  const inputHandler = (value: string, key: string) => {
    setLoginCredential(prev => ({...prev, [key]: value}));
  };

  // handle login submit
  const submitInput = async () => {
    clearFormError();

    // validating the form input
    const validCredentials = await formValidation();

    // check if credentials are valid
    if (validCredentials === undefined) {
      // stop execution if form has errors
      return;
    }

    switchLoader(true);
    const response = await login(validCredentials);

    if (response.status === 200) {
      switchLoader(false);
      navigation.replace('MainBottomTab');
    }

    if (response.status === 401) {
      switchLoader(false);
      setFormError(prev => ({
        ...prev,
        form: {error: true, message: response.response.data.message},
      }));

      return;
    }

    if (response.status === 500) {
      switchLoader(false);
      setFormError(prev => ({
        ...prev,
        form: {error: true, message: 'Internal server error occurred'},
      }));

      return;
    }

    switchLoader(false);
    setFormError(prev => ({
      ...prev,
      form: {error: true, message: 'An error occurred'},
    }));

    return;
  };

  return (
    <View
      style={[layoutStyles.container, layoutStyles.boxHCenter, layoutStyles.boxVLeft]}>
      <View style={[layoutStyles.boxHCenter, layoutStyles.column]}>
        <Image style={styles.appLogo} source={require('../../images/logo.png')} />
        <Text style={[textStyles.title, colorStyles.alternate]}>Login</Text>
      </View>

      <View style={formStyles.form}>
        {/* displaying login request error */}
        {formError.form.error ? (
          <View style={[formStyles.row, formStyles.formMessage, colorStyles.errorBg]}>
            <Text>{formError.form.message}</Text>
          </View>
        ) : null}

        <View style={formStyles.row}>
          <Text style={formStyles.label}>Email</Text>
          <TextInput
            style={formError.username.error ? formStyles.inputError : formStyles.input}
            placeholder="Email"
            keyboardType="email-address"
            value={LoginCredential.username}
            onChangeText={newText => inputHandler(newText, 'username')}
          />
          {formError.username.error ? (
            <Text style={formStyles.errorMessage}>{formError.username.message}</Text>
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
              value={LoginCredential.password}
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
          <Button
            title="Login"
            color={colors.primary.main}
            onPress={() => submitInput()}
          />
        </View>

        <View style={[formStyles.row, layoutStyles.row]}>
          <Pressable onPress={() => navigation.navigate('ResetPassword')}>
            <Text style={textStyles.link}>Forget Password?</Text>
          </Pressable>
        </View>

        <View style={[formStyles.row, layoutStyles.row]}>
          <Pressable onPress={() => navigation.navigate('MemberSignUp')}>
            <Text style={textStyles.link}>Sign Up</Text>
          </Pressable>
          <Text style={[textStyles.text1, colorStyles.primary]}> instead?</Text>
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
  title: {
    textAlign: 'center',
    color: '#EBD3F8',
    fontWeight: '800',
    fontSize: 25,
    marginVertical: 20,
  },
});

export default LoginScreen;
