import {Link, useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React, {useContext, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  TextInput,
  Image,
  GestureResponderEvent,
  Pressable,
} from 'react-native';
import {RootStackNavParamList} from '../../navigation/RootStackNavigation';
import * as YupFormValidator from 'yup';
import {AuthContext} from '../../service/AuthProvider';
import {LoaderContext} from '../../service/LoaderProvider';

type LoginCredentialType = {username: string; password: string};

type LoginFormErrorType = {
  username: {error: boolean; message: string};
  password: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const LoginScreen = () => {
  const [LoginCredential, setLoginCredential] = useState<LoginCredentialType>({
    username: 'member@mailto.com',
    password: 'secretKey',
  });
  const loginValidationSchema = YupFormValidator.object({
    username: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    password: YupFormValidator.string()
      .required('password is required')
      .min(6, 'at least 6 characters required'),
  });
  const [formError, setFormError] = useState<LoginFormErrorType>({
    username: {error: false, message: ''},
    password: {error: false, message: ''},
    form: {error: false, message: ''},
  });
  const {login, userData} = useContext(AuthContext);
  const {switchLoader} = useContext(LoaderContext);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackNavParamList>>();

  // handle user input
  const inputHandler = (value: string, key: string) => {
    setLoginCredential(prev => ({...prev, [key]: value}));
  };

  // handle login submit
  const submitInput = async (event: GestureResponderEvent) => {
    event.preventDefault();

    // validating the form input
    const validCredentials = await loginValidationSchema
      .validate(LoginCredential, {abortEarly: false})
      .catch(errors => {
        errors.inner.forEach((error: any) => {
          const newError = {error: true, message: error.message};
          setFormError(prev => ({...prev, [error.path]: newError}));
        });
      });

    if (validCredentials == undefined) {
      // check if credentials are valid
      return;
    }

    try {
      switchLoader(true);
      const response = await login(validCredentials);

      if (response.status == 200) {
        switchLoader(false);
        console.log('no form error');
        navigation.replace('MainBottomTab');
      }
      switchLoader(false);
    } catch (error: any) {
      switchLoader(false);

      if (error.status == 401) {
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));
      }

      if (error.status == 500) {
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.appLogo}>
        <Image style={styles.logoPlaceholder} source={require('../../images/logo.png')} />
        <Text style={styles.title}>Login</Text>
      </View>

      <View style={styles.form}>
        {formError.form.error ? (
          <View style={[styles.formRow, styles.formError]}>
            <Text>{formError.form.message}</Text>
          </View>
        ) : null}
        {userData.username ? (
          <View style={[styles.formRow, styles.formError]}>
            <Text>{userData.username + ', ' + userData.role}</Text>
          </View>
        ) : null}
        <View style={styles.formRow}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, {borderColor: formError.username.error ? 'red' : '#ffffff'}]}
            placeholder="Email"
            keyboardType="email-address"
            value={LoginCredential.username}
            onChangeText={newText => inputHandler(newText, 'username')}
          />
          {formError.username.error ? (
            <Text style={styles.error}>{formError.username.message}</Text>
          ) : null}
        </View>
        <View style={styles.formRow}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[styles.input, {borderColor: formError.username.error ? 'red' : '#ffffff'}]}
            placeholder="Password"
            secureTextEntry
            value={LoginCredential.password}
            onChangeText={newText => inputHandler(newText, 'password')}
          />
          {formError.password.error ? (
            <Text style={styles.error}>{formError.password.message}</Text>
          ) : null}
        </View>
        <View style={styles.formRow}>
          <Button title="Login" color={'#754ccd'} onPress={event => submitInput(event)} />
        </View>

        <View style={styles.formLink}>
          <Pressable onPress={() => navigation.navigate('ResetPassword')}>
            <Text style={styles.link}>Forget Password?</Text>
          </Pressable>
        </View>

        <View style={styles.formLink}>
          <Pressable onPress={() => navigation.navigate('ResetPassword')}>
            <Text style={styles.link}>Sign in</Text>
          </Pressable>
          <Text style={styles.linkText}> instead?</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#191919',
  },
  form: {
    flexDirection: 'column',
    width: '90%',
    marginVertical: 8,
    textAlign: 'center',
    borderColor: 'teal',
  },
  formRow: {
    width: '80%',
    marginHorizontal: 'auto',
    marginBottom: 15,
  },
  label: {
    paddingLeft: 10,
    color: '#ffffff',
    fontSize: 18,
  },
  title: {
    textAlign: 'center',
    color: '#EBD3F8',
    fontWeight: '800',
    fontSize: 25,
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '700',
    fontSize: 20,
  },
  input: {
    height: 40,
    fontSize: 18,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#ffffff',
    color: '#ffffff',
  },
  appLogo: {
    marginVertical: 40,
  },
  logoPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 30,
  },
  error: {
    color: 'red',
    fontSize: 15,
  },
  formError: {
    alignItems: 'center',
    color: 'red',
    fontSize: 15,
    backgroundColor: 'red',
    borderRadius: 10,
    padding: 4,
  },
  formLink: {
    flexDirection: 'row',
    width: '80%',
    marginHorizontal: 'auto',
    marginBottom: 15,
  },
  link: {
    color: '#bb449d',
    fontSize: 18,
  },
  linkText: {
    color: '#ffffff',
    fontSize: 18,
  },
});

export default LoginScreen;
