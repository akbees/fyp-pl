import {Box, Button, Card, Container, TextField, Typography} from '@mui/material';
import CircularLoader from '../shared/CircularLoader';
import {ChangeEvent, FormEvent, useContext, useEffect, useState} from 'react';
import UserService, {User} from '../../service/UserService';
import {LoaderContext} from '../../service/LoaderProvider';
import * as YupFormValidator from 'yup';
import AlertDialog, {AlertDialogProps} from '../alert/AlertDialog';
import {AuthContext} from '../../service/AuthProvider';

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

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

type UpdateAccountFormProps = {
  userData: User;
};

const UpdateAccountForm = ({userData}: UpdateAccountFormProps) => {
  const {switchLoader} = useContext(LoaderContext);
  const {refreshToken} = useContext(AuthContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);
  const [isNewData, setIsNewData] = useState<boolean>(false);

  useEffect(() => {
    if (userData.id !== undefined) {
      setFormData({
        id: userData.id,
        firstname: userData.firstname,
        lastname: userData.lastname,
        email: userData.email,
        mobileNo: userData.mobileNo,
      });
    }
  }, []);

  useEffect(() => {
    setIsNewData(JSON.stringify(userData) !== JSON.stringify(formData));
  }, [formData]);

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
    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
      .catch(errors => {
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

  // update form states on change
  const inputHandler = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value} = event.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  const formSubmitHandler = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const validFormData = await formValidation();

      if (validFormData === undefined) {
        return;
      }

      switchLoader(true);

      const response = await UserService.updateUser(validFormData);

      if (response.status === 200) {
        switchLoader(false);
        refreshToken(response.data.newToken);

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

    window.location.replace('/account');
  };

  return (
    <Container sx={{display: 'flex', justifyContent: 'center', mt: 5}}>
      <Box
        component="form"
        onSubmit={event => formSubmitHandler(event)}
        autoComplete="off"
        noValidate>
        <Card
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: '400px',
            paddingY: '20px',
            paddingX: '15px',
          }}>
          <Typography variant="h5" align="center">
            Update User Data Form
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
            label="Firstname"
            variant="outlined"
            type="text"
            required
            name="firstname"
            value={formData.firstname}
            error={formError.firstname.error}
            helperText={formError.firstname.message}
            onChange={event => inputHandler(event)}
          />

          <TextField
            label="Lastname"
            variant="outlined"
            type="text"
            required
            name="lastname"
            value={formData.lastname}
            error={formError.lastname.error}
            helperText={formError.lastname.message}
            onChange={event => inputHandler(event)}
          />

          <TextField
            label="Email"
            variant="outlined"
            type="text"
            required
            name="email"
            value={formData.email}
            error={formError.email.error}
            helperText={formError.email.message}
            onChange={event => inputHandler(event)}
          />

          <TextField
            label="Mobile No"
            variant="outlined"
            type="text"
            required
            name="mobileNo"
            value={formData.mobileNo}
            error={formError.mobileNo.error}
            helperText={formError.mobileNo.message}
            onChange={event => {
              let value = event.target.value.replace(/\D+/g, '');
              setFormData(prev => ({...prev, mobileNo: value}));
            }}
          />

          <Button type="submit" variant="contained" color="primary" disabled={!isNewData}>
            Update
          </Button>
        </Card>
      </Box>

      <AlertDialog
        isVisible={alertProps.isVisible}
        mode={alertProps.mode}
        title={alertProps.title}
        message={alertProps.message}
        closeAlert={closeAlertDialog}
      />
    </Container>
  );
};

const UpdateAccount = () => {
  const [userData, setUserData] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (userData === null) {
      getUserData();
    }
  }, []);

  const getUserData = async () => {
    try {
      setIsLoading(true);
      const response = await UserService.getUserData();

      if (response.status === 200) {
        setIsLoading(false);
        setUserData(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('Internal error occurred');
    }
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">Update My Account</Typography>
        </Box>

        {error !== null ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
            }}>
            <Typography
              variant="body1"
              sx={{
                color: '#141414',
                backgroundColor: 'error.main',
                borderRadius: 8,
                textAlign: 'center',
                fontWeight: 'bold',
                px: 1,
              }}>
              {error}
            </Typography>
          </Box>
        ) : null}

        {isLoading ? <CircularLoader /> : null}
      </Container>

      {userData !== null ? <UpdateAccountForm userData={userData} /> : null}
    </>
  );
};

export default UpdateAccount;
