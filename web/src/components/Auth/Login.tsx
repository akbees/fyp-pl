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
import {UserLoginCredential} from '../../service/UserService';
import {AuthContext} from '../../service/AuthProvider';
import {useNavigate} from 'react-router';
import {LoaderContext} from '../../service/LoaderProvider';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';

type LoginFormErrorType = {
  username: {error: boolean; message: string};
  password: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const Login = () => {
  const {switchLoader} = useContext(LoaderContext);
  const {login} = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<UserLoginCredential>({
    username: 'admin@mailto.com',
    password: 'secretKey',
  });
  const [formError, setFormError] = useState<LoginFormErrorType>({
    username: {error: false, message: ''},
    password: {error: false, message: ''},
    form: {error: false, message: ''},
  });

  const formValidationSchema = YupFormValidator.object({
    username: YupFormValidator.string()
      .required('email is required')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email'),
    password: YupFormValidator.string()
      .required('password is required')
      .min(6, 'at least 6 characters required'),
  });

  const formValidation = async (): Promise<undefined | UserLoginCredential> => {
    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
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

  // update form states on change
  const inputHandler = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value} = event.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  // called when login form is submitted
  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError({
      username: {error: false, message: ''},
      password: {error: false, message: ''},
      form: {error: false, message: ''},
    });

    // validating the form input
    const validCredentials = await formValidation();

    if (validCredentials == undefined) {
      // check if credentials are valid
      return;
    }

    switchLoader(true);
    const response: any = await login(validCredentials);

    if (response.status == 200) {
      switchLoader(false);

      if (response.role == 'ROLE_ADMIN') {
        navigate('/admin', {replace: true});
      } else {
        navigate('/', {replace: true});
      }
    }

    if (response.status == 401) {
      switchLoader(false);
      setFormError(prev => ({
        ...prev,
        form: {error: true, message: response.response.data.message},
      }));

      return;
    }

    if (response.status == 500) {
      switchLoader(false);
      setFormError(prev => ({
        ...prev,
        form: {error: true, message: response.response.data.message},
      }));

      return;
    }

    setFormError(prev => ({
      ...prev,
      form: {error: true, message: 'Internal server error occurred'},
    }));

    switchLoader(false);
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
            <Typography variant="h4" align="center">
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
