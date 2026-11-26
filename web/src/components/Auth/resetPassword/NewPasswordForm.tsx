import {
  Box,
  Button,
  Card,
  Container,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import {FormEvent, useContext, useState} from 'react';
import * as YupFormValidator from 'yup';
import {ResetPasswordContext} from '../../../service/ResetPasswordProvider';
import {LoaderContext} from '../../../service/LoaderProvider';
import {useNavigate} from 'react-router';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import AlertDialog, {AlertDialogProps} from '../../alert/AlertDialog';

type FormInputType = {password: string; confirmPassword: string};

type FormErrorType = {
  password: {error: boolean; message: string};
  confirmPassword: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormDataDefault = {
  password: 'secretKey',
  confirmPassword: 'secretKey',
};

const FormErrorDefault = {
  password: {error: false, message: ''},
  confirmPassword: {error: false, message: ''},
  form: {error: false, message: ''},
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

const NewPasswordForm = () => {
  const {resetPassword, email, otp} = useContext(ResetPasswordContext);
  const {switchLoader} = useContext(LoaderContext);
  const navigate = useNavigate();
  const [alertProps, setAlertProps] = useState<AlertDialogProps>(AlertDialogDefault);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showCPassword, setShowCPassword] = useState<boolean>(false);
  const [formInput, setFormInput] = useState<FormInputType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);

  const formValidationSchema = YupFormValidator.object({
    password: YupFormValidator.string()
      .required('password is required')
      .min(8, 'at least 8 characters required'),
    confirmPassword: YupFormValidator.string()
      .required('Please confirm your password')
      .oneOf([YupFormValidator.ref('password')], 'Passwords must match'),
  });

  const formValidation = async (): Promise<undefined | FormInputType> => {
    let newFormErrors = FormErrorDefault;
    const validation = await formValidationSchema
      .validate(formInput, {abortEarly: false})
      .catch(errors => {
        errors.inner.forEach((error: any) => {
          const newError = {error: true, message: error.message};
          newFormErrors = {...newFormErrors, [error.path]: newError};
        });
      });

    if (validation === undefined) {
      setFormError(newFormErrors);
      return;
    }

    setFormError(newFormErrors);
    return validation;
  };

  // handle user input
  const inputHandler = (value: string, key: string) => {
    setFormInput(prev => ({...prev, [key]: value}));
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const validInput = await formValidation();

      if (validInput === undefined) {
        return;
      }

      switchLoader(true);
      const response: any = await resetPassword({
        email: email,
        otp: otp,
        password: validInput.password,
      });

      if (response.status === 200) {
        switchLoader(false);
        setAlertProps({
          isVisible: true,
          mode: 'success',
          title: 'Success Alert',
          message: response.data.message,
        });
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status == 500) {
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
    navigate('/login', {replace: true});
  };

  return (
    <>
      <Container sx={{display: 'flex', justifyContent: 'center', mt: 5}}>
        <Box
          component="form"
          onSubmit={event => handleFormSubmit(event)}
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
              New Password
            </Typography>
            <Typography variant="body1" align="center" color="info">
              Choose a new Password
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
              label="New Password"
              variant="outlined"
              type={showPassword ? 'text' : 'password'}
              required
              name="password"
              autoComplete="off"
              value={formInput.password}
              error={formError.password.error}
              helperText={formError.password.message}
              onChange={event => inputHandler(event.target.value, 'password')}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        color="primary"
                        aria-label={
                          showCPassword ? 'hide the password' : 'display the password'
                        }
                        onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? (
                          <VisibilityOffOutlinedIcon />
                        ) : (
                          <VisibilityOutlinedIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              label="Confirm Password"
              variant="outlined"
              type={showCPassword ? 'text' : 'password'}
              required
              name="confirmPassword"
              autoComplete="off"
              value={formInput.confirmPassword}
              error={formError.confirmPassword.error}
              helperText={formError.confirmPassword.message}
              onChange={event => inputHandler(event.target.value, 'confirmPassword')}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        color="primary"
                        aria-label={
                          showCPassword ? 'hide the password' : 'display the password'
                        }
                        onClick={() => setShowCPassword(!showCPassword)}>
                        {showCPassword ? (
                          <VisibilityOffOutlinedIcon />
                        ) : (
                          <VisibilityOutlinedIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button type="submit" variant="contained" color="primary">
              Reset Password
            </Button>

            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/login', {replace: true})}>
              Cancel
            </Button>
          </Card>
        </Box>
      </Container>

      <AlertDialog
        isVisible={alertProps.isVisible}
        mode={alertProps.mode}
        title={alertProps.title}
        message={alertProps.message}
        closeAlert={closeAlertDialog}
      />
    </>
  );
};

export default NewPasswordForm;
