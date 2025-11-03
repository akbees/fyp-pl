import {RouteProp, useRoute} from '@react-navigation/native';
import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
} from 'react-native';
import {AccountStackNavParamList} from '../../navigation/AccountStackNavigation';
import CustomAlert, {AlertMode, CustomAlertProps} from '../../component/CustomAlert';
import {LoaderContext} from '../../service/LoaderProvider';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import UserService from '../../service/UserService';
import * as YupFormValidator from 'yup';
import {AuthContext} from '../../service/AuthProvider';

type MyBookingRouteProp = RouteProp<AccountStackNavParamList, 'UpdateAccount'>;

type FormDataType = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  mobileNo: string;
};

type FormErrorType = {
  id: {error: boolean; message: string};
  firstname: {error: boolean; message: string};
  lastname: {error: boolean; message: string};
  email: {error: boolean; message: string};
  mobileNo: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormErrorDefault = {
  id: {error: false, message: ''},
  firstname: {error: false, message: ''},
  lastname: {error: false, message: ''},
  email: {error: false, message: ''},
  mobileNo: {error: false, message: ''},
  form: {error: false, message: ''},
};

const FormDataDefault = {
  id: 0,
  firstname: '',
  lastname: '',
  email: '',
  mobileNo: '',
};

const AlertDialogDefault: CustomAlertProps = {
  isVisible: false,
  mode: AlertMode.ERROR,
  title: '',
  message: '',
  closeAlert: () => {},
};

const UpdateAccountScreen = ({navigation}: any) => {
  const route = useRoute<MyBookingRouteProp>();
  const {userDetail} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const {refreshToken} = useContext(AuthContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);
  const [isNewData, setIsNewData] = useState<boolean>(false);

  useEffect(() => {
    if (userDetail.id !== undefined) {
      setFormData({
        id: userDetail.id,
        firstname: userDetail.firstname,
        lastname: userDetail.lastname,
        email: userDetail.email,
        mobileNo: userDetail.mobileNo,
      });
    }
  }, []);

  useEffect(() => {
    setIsNewData(JSON.stringify(userDetail) !== JSON.stringify(formData));
  }, [formData]);

  const clearFormError = (): void => {
    // clearing old errors
    setFormError(FormErrorDefault);
  };

  const formValidationSchema = YupFormValidator.object({
    id: YupFormValidator.number().min(1, 'id is missing'),
    firstname: YupFormValidator.string().required('firstname is required'),
    lastname: YupFormValidator.string().required('lastname is required'),
    mobileNo: YupFormValidator.string()
      .required('mobile no is required')
      .matches(/^\d{8}$/, 'accept 8 numbers only'),
    email: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
  });

  const formValidation = async (): Promise<undefined | FormDataType> => {
    clearFormError();

    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
      .catch((errors: {inner: any[]}) => {
        errors.inner.forEach((error: any) => {
          const newError = {error: true, message: error.message};

          if (error.path === 'id') {
            setFormError(prev => ({...prev, form: newError}));
          }
          setFormError(prev => ({...prev, [error.path]: newError}));
        });
      });

    if (validation === undefined) {
      return;
    }

    return validation as FormDataType;
  };

  // handle user input
  const inputHandler = (value: string, key: string) => {
    setFormData((prev: any) => ({...prev, [key]: value}));
  };

  // handle form submit
  const submitInput = async () => {
    // validating the form input
    const validInput = await formValidation();

    // check if form inputs are valid
    if (validInput === undefined) {
      // stop execution if form has errors
      return;
    }

    try {
      switchLoader(true);
      const response = await UserService.updateUser(validInput);

      if (response.status === 200) {
        switchLoader(false);
        refreshToken(response.data.newToken);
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
        return;
      }

      setFormError(prev => ({
        ...prev,
        form: {error: true, message: 'An error occurred'},
      }));
    }
  };
  const closeAlert = () => {
    if (alertProps.mode === AlertMode.SUCCESS) {
      setAlertProps({isVisible: false, mode: AlertMode.INFO, title: '', message: ''});

      navigation.replace('MyAccount');
    }
  };

  return (
    <>
      <KeyboardAvoidingView behavior="height" style={{flex: 1}}>
        <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'flex-end'}}>
          <View style={layoutStyles.container}>
            <View style={layoutStyles.row}>
              <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
                Update User Data Form
              </Text>
            </View>

            <View style={[layoutStyles.row, layoutStyles.boxVCenter, {marginTop: 15}]}>
              <View style={[formStyles.form, layoutStyles.boxHCenter]}>
                {formError.form.error ? (
                  <View
                    style={[formStyles.row, formStyles.formMessage, colorStyles.errorBg]}>
                    <Text>{formError.form.message}</Text>
                  </View>
                ) : null}

                {formData !== null ? (
                  <>
                    <View style={formStyles.row}>
                      <Text style={formStyles.label}>Firstname</Text>
                      <TextInput
                        style={
                          formError.firstname.error
                            ? formStyles.inputError
                            : formStyles.input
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
                          formError.lastname.error
                            ? formStyles.inputError
                            : formStyles.input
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
                      <Text style={formStyles.label}>Email</Text>
                      <TextInput
                        style={
                          formError.email.error ? formStyles.inputError : formStyles.input
                        }
                        placeholder="Email"
                        keyboardType="email-address"
                        value={formData.email}
                        onChangeText={newText => inputHandler(newText, 'email')}
                      />
                      {formError.email.error ? (
                        <Text style={formStyles.errorMessage}>
                          {formError.email.message}
                        </Text>
                      ) : null}
                    </View>

                    <View style={formStyles.row}>
                      <Text style={formStyles.label}>Mobile No</Text>
                      <TextInput
                        style={
                          formError.mobileNo.error
                            ? formStyles.inputError
                            : formStyles.input
                        }
                        placeholder="Mobile No"
                        keyboardType="number-pad"
                        value={formData.mobileNo}
                        onChangeText={newText => {
                          let value = newText.replace(/\D+/g, '');
                          setFormData(prev => ({...prev, mobileNo: value}));
                        }}
                      />
                      {formError.mobileNo.error ? (
                        <Text style={formStyles.errorMessage}>
                          {formError.mobileNo.message}
                        </Text>
                      ) : null}
                    </View>

                    <View style={formStyles.row}>
                      <Button
                        title="Update"
                        disabled={!isNewData}
                        color={colors.primary.main}
                        onPress={() => submitInput()}
                      />
                    </View>
                  </>
                ) : null}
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
  container: {
    flex: 1,
    backgroundColor: '#191919',
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '700',
    fontSize: 20,
  },
});

export default UpdateAccountScreen;
