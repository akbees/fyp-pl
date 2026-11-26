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
import StyledLink from '../../theme/StyledLink';
import {ChangeEvent, FormEvent, useContext, useState} from 'react';
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../service/LoaderProvider';
import {useNavigate} from 'react-router';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import UserService from '../../service/UserService';
import AlertDialog, {AlertDialogProps} from '../alert/AlertDialog';

type SignUpFormErrorType = {
  firstname: {error: boolean; message: string};
  lastname: {error: boolean; message: string};
  mobileNo: {error: boolean; message: string};
  email: {error: boolean; message: string};
  password: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

type FormInputType = {
  firstname: string;
  lastname: string;
  mobileNo: string;
  email: string;
  password: string;
};

const FormDataDefault = {
  firstname: 'Jim',
  lastname: 'Holding',
  mobileNo: '59258224',
  email: 'geekweb97@gmail.com',
  password: 'secretKey',
};

const FormErrorDefault = {
  firstname: {error: false, message: ''},
  lastname: {error: false, message: ''},
  mobileNo: {error: false, message: ''},
  email: {error: false, message: ''},
  password: {error: false, message: ''},
  form: {error: false, message: ''},
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

const SignUpMember = () => {
  const {switchLoader} = useContext(LoaderContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [alertProps, setAlertProps] = useState<AlertDialogProps>(AlertDialogDefault);
  const [formData, setFormData] = useState<FormInputType>(FormDataDefault);
  const [formError, setFormError] = useState<SignUpFormErrorType>(FormErrorDefault);

  const formValidationSchema = YupFormValidator.object({
    firstname: YupFormValidator.string().required(),
    lastname: YupFormValidator.string().required(),
    mobileNo: YupFormValidator.string()
      .required()
      .matches(/^\d{8}$/, 'accept 8 numbers only'),
    email: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    password: YupFormValidator.string()
      .required('password is required')
      .min(8, 'at least 8 characters required'),
  });

  const formValidation = async (): Promise<undefined | FormInputType> => {
    let newFormErrors = FormErrorDefault;
    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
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

  // update form states on change
  const inputHandler = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value} = event.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  // handle form submit
  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      // validating the form input
      const validInput = await formValidation();

      // check if form inputs are valid
      if (validInput == undefined) {
        // stop execution if form has errors
        return;
      }

      switchLoader(true);
      const response: any = await UserService.registerMember(validInput);

      if (response.status == 200) {
        switchLoader(false);
        setAlertProps({
          isVisible: true,
          mode: 'success',
          title: 'Alert',
          message: response.data.message,
        });
        return;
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
      return;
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
              Member Sign Up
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
              helperText={formError.firstname?.message}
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
              helperText={formError.lastname?.message}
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
              label="Password"
              variant="outlined"
              type={showPassword ? 'text' : 'password'}
              required
              name="password"
              value={formData.password}
              error={formError.password.error}
              helperText={formError.password.message}
              onChange={event => inputHandler(event)}
              autoComplete="off"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        color="primary"
                        aria-label={
                          showPassword ? 'hide the password' : 'display the password'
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

            <Button type="submit" variant="contained" color="primary">
              Sign Up
            </Button>

            <Typography variant="body2" sx={{display: 'block'}}>
              <StyledLink to="/signup/organizer" replace>
                Sign up
              </StyledLink>
              {' as Organizer'}
            </Typography>

            <Typography variant="body2" sx={{display: 'block'}}>
              {'Already have an account? '}
              <StyledLink to="/login" replace>
                Login
              </StyledLink>
              {' instead!'}
            </Typography>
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

export default SignUpMember;
