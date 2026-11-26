import React, {ChangeEvent, useContext, useState} from 'react';
import {View, Text, StyleSheet, Button, ScrollView, TextInput} from 'react-native';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../style';
import {LoaderContext} from '../service/LoaderProvider';
import AppService from '../service/AppService';
import * as YupFormValidator from 'yup';
import CustomAlert, {AlertMode, CustomAlertProps} from '../component/CustomAlert';

type FormDataType = {
  fullname: string;
  email: string;
  subject: string;
  message: string;
};

const FormDataDefault = {
  fullname: 'Peter Parker',
  email: 'peter.parker@mailto.com',
  subject: 'Account Activation',
  message:
    'I had recently request to delete my account. However i have changed my mind and i wish to have my account back active',
};

type FormErrorType = {
  fullname: {error: boolean; message: string};
  email: {error: boolean; message: string};
  subject: {error: boolean; message: string};
  message: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormErrorDefault = {
  fullname: {error: false, message: ''},
  email: {error: false, message: ''},
  subject: {error: false, message: ''},
  message: {error: false, message: ''},
  form: {error: false, message: ''},
};

const AlertDefaultProps = {
  isVisible: false,
  mode: AlertMode.INFO,
  title: '',
  message: '',
};

const ContactUsScreen = ({navigation}: any) => {
  const {switchLoader} = useContext(LoaderContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState<CustomAlertProps>(AlertDefaultProps);

  const formValidationSchema = YupFormValidator.object({
    fullname: YupFormValidator.string().required('fullname is required'),
    email: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    subject: YupFormValidator.string().required('subject is required'),
    message: YupFormValidator.string().required('message is required'),
  });

  const formValidation = async (): Promise<undefined | FormDataType> => {
    let formErrors = FormErrorDefault;
    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
      .catch(errors => {
        errors.inner.forEach((error: any) => {
          const newError = {error: true, message: error.message};
          formErrors = {...formErrors, [error.path]: newError};
        });

        setFormError(formErrors);
      });

    if (validation === undefined) {
      return;
    }

    return validation;
  };

  const inputHandler = (newValue: string, attribute: string) => {
    setFormData({
      ...formData,
      [attribute]: newValue,
    });
  };

  const submitHandler = async () => {
    try {
      const validFormData = await formValidation();
      if (validFormData === undefined) {
        return;
      }

      switchLoader(true);
      const response = await AppService.sentMessage(validFormData);
      if (response.status === 200) {
        switchLoader(false);
        setFormData({
          fullname: '',
          email: '',
          subject: '',
          message: '',
        });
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
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));
        return;
      }

      setFormError(prev => ({
        ...prev,
        form: {error: true, message: 'an error occurred'},
      }));
    }
  };

  const closeAlert = () => {
    setAlertProps({isVisible: false, mode: AlertMode.INFO, title: '', message: ''});
  };

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            Contact Us
          </Text>
        </View>

        <View style={{marginHorizontal: 20}}>
          <Text style={[textStyles.text1, colorStyles.secondary]}>
            We'd love to hear from you!
          </Text>

          <Text style={[textStyles.text1, colorStyles.primary, {textAlign: 'justify'}]}>
            Have a question, feedback, or need support? Leave us a message and our team
            will get back to you as soon as possible.
          </Text>
        </View>

        <View style={[layoutStyles.row, layoutStyles.boxVCenter, {marginTop: 20}]}>
          <Text style={[textStyles.title, colorStyles.secondary]}>
            Leave us a message
          </Text>
        </View>

        <View style={[layoutStyles.column, layoutStyles.boxHCenter, {paddingBottom: 50}]}>
          <View style={formStyles.row}>
            <Text style={formStyles.label}>Name</Text>
            <TextInput
              style={formError.fullname.error ? formStyles.inputError : formStyles.input}
              placeholder="Name"
              keyboardType="default"
              value={formData.fullname}
              onChangeText={newText => inputHandler(newText, 'fullname')}
            />
            {formError.fullname.error ? (
              <Text style={formStyles.errorMessage}>{formError.fullname.message}</Text>
            ) : null}
          </View>

          <View style={formStyles.row}>
            <Text style={formStyles.label}>Email</Text>
            <TextInput
              style={formError.email.error ? formStyles.inputError : formStyles.input}
              placeholder="Email"
              keyboardType="default"
              value={formData.email}
              onChangeText={newText => inputHandler(newText, 'email')}
            />
            {formError.email.error ? (
              <Text style={formStyles.errorMessage}>{formError.email.message}</Text>
            ) : null}
          </View>

          <View style={formStyles.row}>
            <Text style={formStyles.label}>Subject</Text>
            <TextInput
              style={formError.subject.error ? formStyles.inputError : formStyles.input}
              placeholder="Subject"
              keyboardType="default"
              value={formData.subject}
              onChangeText={newText => inputHandler(newText, 'subject')}
            />
            {formError.subject.error ? (
              <Text style={formStyles.errorMessage}>{formError.subject.message}</Text>
            ) : null}
          </View>

          <View style={formStyles.row}>
            <Text style={formStyles.label}>Message</Text>
            <TextInput
              style={[
                formError.message.error ? formStyles.inputError : formStyles.input,
                {height: 'auto', verticalAlign: 'top'},
              ]}
              placeholder="Message"
              keyboardType="default"
              multiline
              numberOfLines={20}
              value={formData.message}
              onChangeText={newText => inputHandler(newText, 'message')}
            />
            {formError.message.error ? (
              <Text style={formStyles.errorMessage}>{formError.message.message}</Text>
            ) : null}
          </View>

          <View style={formStyles.row}>
            <Button
              title="Send Message"
              color={colors.primary.main}
              onPress={() => submitHandler()}
            />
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

export default ContactUsScreen;
