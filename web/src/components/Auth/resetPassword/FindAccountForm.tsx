import {Box, Button, Card, Container, TextField, Typography} from '@mui/material';
import {FormEvent, useContext, useState} from 'react';
import * as YupFormValidator from 'yup';
import {ResetPasswordContext} from '../../../service/ResetPasswordProvider';
import {LoaderContext} from '../../../service/LoaderProvider';
import {useNavigate} from 'react-router';

type FormErrorType = {
  email: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FindAccountForm = () => {
  const {findAccount, setStep, setEmail} = useContext(ResetPasswordContext);
  const {switchLoader} = useContext(LoaderContext);
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>('organizer@mailto.com');
  const [emailError, setEmailError] = useState<string>('');
  const [formError, setFormError] = useState<FormErrorType>({
    email: {error: false, message: ''},
    form: {error: false, message: ''},
  });

  const inputSchema = YupFormValidator.string()
    .required('email is required')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalid email');

  const emailValidation = async (): Promise<undefined | string> => {
    const validation = await inputSchema
      .validate(inputValue, {abortEarly: true})
      .catch(errors => {
        setEmailError(errors.message);
      });

    if (validation === undefined) {
      return;
    }

    setEmailError('');
    return validation;
  };

  const inputHandler = (value: string) => {
    setInputValue(value);
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const validInput = await emailValidation();

      if (validInput === undefined) {
        return;
      }

      switchLoader(true);
      const response: any = await findAccount({email: validInput});

      if (response.status === 200) {
        switchLoader(false);
        setEmail(validInput);
        setStep(1);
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
              Find Account
            </Typography>
            <Typography variant="body1" align="center" color="info">
              Enter your email to find your account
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
              name="email"
              value={inputValue}
              error={emailError !== ''}
              helperText={emailError}
              onChange={event => inputHandler(event.target.value)}
            />

            <Button type="submit" variant="contained" color="primary">
              Find Account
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
    </>
  );
};

export default FindAccountForm;
