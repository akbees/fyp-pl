import {
  Box,
  Button,
  Card,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import Container from '@mui/material/Container';
import StyledLink from '../../theme/StyledLink';
import {ChangeEvent, FormEvent, useContext, useState} from 'react';
import * as YupFormValidator from 'yup';
import UserService, {UserLoginCredential} from '../../service/UserService';
import {AuthContext} from '../../service/AuthProvider';
import {LoaderContext} from '../../service/LoaderProvider';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';

type LoginFormErrorType = {
  username: {error: boolean; message: string};
  password: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormDataDefault = {
  username: 'admin@mailto.com',
  password: 'secretKey',
};

const FormErrorDefault = {
  username: {error: false, message: ''},
  password: {error: false, message: ''},
  form: {error: false, message: ''},
};

const Login = () => {
  const {switchLoader} = useContext(LoaderContext);
  const {login} = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [formData, setFormData] = useState<UserLoginCredential>(FormDataDefault);
  const [formError, setFormError] = useState<LoginFormErrorType>(FormErrorDefault);

  const formValidationSchema = YupFormValidator.object({
    username: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    password: YupFormValidator.string()
      .required('password is required')
      .min(8, 'at least 8 characters required'),
  });

  const formValidation = async (): Promise<undefined | UserLoginCredential> => {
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

  // called when login form is submitted
  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      // validating the form input
      const validCredentials = await formValidation();

      if (validCredentials == undefined) {
        // check if credentials are valid
        return;
      }

      switchLoader(true);
      const response = await UserService.userLogin(validCredentials);

      if (response.status === 200) {
        switchLoader(false);
        const token = response.data.token;
        localStorage.setItem('jwt_token', token);
        window.location.replace('/');
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response.status === 401) {
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));

        return;
      }

      if (error.response.status === 500) {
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
      return;
    }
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
              Login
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
              label="Email"
              variant="outlined"
              type="text"
              required
              name="username"
              value={formData.username}
              error={formError.username.error}
              helperText={formError.username.message}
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
              Login
            </Button>

            <Typography variant="body2" sx={{display: 'block'}}>
              {"Don't have an account? "}{' '}
              <StyledLink to="/signup/member">Sign up</StyledLink>
              {' instead!'}
            </Typography>

            <StyledLink to="/reset-password">Forget password?</StyledLink>
          </Card>
        </Box>
      </Container>
    </>
  );
};

export default Login;
