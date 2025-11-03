import {Box, Button, Card, Container, TextField, Typography} from '@mui/material';
import {FormEvent, useContext, useState} from 'react';
import {ResetPasswordContext} from '../../../service/ResetPasswordProvider';
import {LoaderContext} from '../../../service/LoaderProvider';
import {useNavigate} from 'react-router';

type FormErrorType = {
  otp: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const OTPVerificationForm = () => {
  const {validateOTP, setStep, email, setOtp} = useContext(ResetPasswordContext);
  const {switchLoader} = useContext(LoaderContext);
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>('');
  const [formError, setFormError] = useState<FormErrorType>({
    otp: {error: false, message: ''},
    form: {error: false, message: ''},
  });

  const inputHandler = (value: string) => {
    setInputValue(value);
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (inputValue === '') {
      setFormError(prev => ({...prev, otp: {error: true, message: 'OTP is required'}}));
      return;
    }

    try {
      switchLoader(true);
      const response: any = await validateOTP({email: email, otp: inputValue});

      if (response.status === 200) {
        switchLoader(false);
        setOtp(inputValue);
        setStep(2);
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
              Validate OTP
            </Typography>
            <Typography variant="body1" align="center" color="info">
              verification code was sent via SMS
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
              label="Verification PIN"
              variant="outlined"
              type="text"
              required
              name="otp"
              value={inputValue}
              error={formError.otp.error}
              helperText={formError.otp.message}
              onChange={event => inputHandler(event.target.value)}
            />

            <Button type="submit" variant="contained" color="primary">
              Validate OTP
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

export default OTPVerificationForm;
