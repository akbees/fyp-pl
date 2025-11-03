import {Box, Button, Container, Paper, TextField, Typography} from '@mui/material';
import {ChangeEvent, FormEvent, useContext, useState} from 'react';
import * as YupFormValidator from 'yup';
import AppService from '../../service/AppService';
import {LoaderContext} from '../../service/LoaderProvider';
import AlertDialog, {AlertDialogProps} from '../alert/AlertDialog';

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

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

const ContactUs = () => {
  const {switchLoader} = useContext(LoaderContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);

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
      });

    setFormError(formErrors);
    if (validation === undefined) {
      return;
    }

    return validation;
  };

  const inputHandler = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    event.preventDefault();

    const {name, value} = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const submitHandler = async (event: FormEvent) => {
    event.preventDefault();

    try {
      const validFormData = await formValidation();
      if (validFormData === undefined) {
        return;
      }

      switchLoader(true);
      const response = await AppService.sentMessage(validFormData);
      if (response.status === 200) {
        switchLoader(false);
        setFormData(FormDataDefault);
        setAlertProps({
          isVisible: true,
          mode: 'success',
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

  const closeAlertDialog = () => {
    setAlertProps({
      isVisible: false,
      mode: 'success',
      title: '',
      message: '',
    });
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">Contact Us</Typography>
        </Box>

        <Box>
          <Typography
            variant="body1"
            fontWeight={'bold'}
            color="secondary.main"
            sx={{mb: 2}}>
            We’d love to hear from you!
          </Typography>

          <Typography
            variant="body1"
            fontWeight={'bold'}
            color="primary.light"
            sx={{mb: 2}}>
            Have a question, feedback, or need support? Leave us a message and our team
            will get back to you as soon as possible.
          </Typography>
        </Box>

        <Box sx={{display: 'flex', justifyContent: 'center'}}>
          <Box component="form" autoComplete="off" noValidate onSubmit={submitHandler}>
            <Paper
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                width: 500,
                p: 4,
              }}>
              <Typography variant="h5" gutterBottom align="center">
                Leave us a message
              </Typography>

              {formError.form.error ? (
                <Box sx={{backgroundColor: 'error.main', borderRadius: 8}}>
                  <Typography
                    variant="body1"
                    sx={{color: '#141414', textAlign: 'center', fontWeight: 'bold'}}>
                    {formError.form.message}
                  </Typography>
                </Box>
              ) : null}

              <TextField
                label="Full Name"
                variant="outlined"
                type="text"
                required
                name="fullname"
                value={formData.fullname}
                error={formError.fullname.error}
                helperText={formError.fullname.message}
                onChange={inputHandler}
                fullWidth
              />
              <TextField
                label="Email Address"
                variant="outlined"
                type="text"
                required
                name="email"
                value={formData.email}
                error={formError.email.error}
                helperText={formError.email.message}
                onChange={inputHandler}
                fullWidth
              />
              <TextField
                label="Subject"
                variant="outlined"
                type="text"
                required
                name="subject"
                value={formData.subject}
                error={formError.subject.error}
                helperText={formError.subject.message}
                onChange={inputHandler}
                fullWidth
              />
              <TextField
                label="Message"
                variant="outlined"
                type="text"
                multiline
                rows={4}
                required
                name="message"
                value={formData.message}
                error={formError.message.error}
                helperText={formError.message.message}
                onChange={inputHandler}
                fullWidth
              />

              <Button type="submit" variant="contained" color="primary" fullWidth>
                Send Message
              </Button>
            </Paper>
          </Box>
        </Box>

        <AlertDialog
          isVisible={alertProps.isVisible}
          mode={alertProps.mode}
          title={alertProps.title}
          message={alertProps.message}
          closeAlert={closeAlertDialog}
        />
      </Container>
    </>
  );
};

export default ContactUs;

// Thank you for reaching out! Our support team will contact you shortly
