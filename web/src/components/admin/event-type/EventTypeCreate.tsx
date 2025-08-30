import {Box, Button, Card, Container, TextField, Typography} from '@mui/material';
import {ChangeEvent, FormEvent, useContext, useState} from 'react';
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../../service/LoaderProvider';
import AlertDialog, {AlertDialogProps} from '../../alert/AlertDialog';
import {useNavigate} from 'react-router';
import EventService from '../../../service/EventService';

type FormDataType = {
  type: string;
  description: string;
};

type FormErrorType = {
  type: {error: boolean; message: string};
  description: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormErrorDefault = {
  type: {error: false, message: ''},
  description: {error: false, message: ''},
  form: {error: false, message: ''},
};

const FormDataDefault = {
  type: '',
  description: '',
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

const EventTypeCreate = () => {
  const navigate = useNavigate();
  const {switchLoader} = useContext(LoaderContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);

  const formValidationSchema = YupFormValidator.object({
    type: YupFormValidator.string().required('Event Type is required'),
    description: YupFormValidator.string().required('Description is required'),
  });

  const formValidation = async (): Promise<undefined | FormDataType> => {
    let newErrors = FormErrorDefault;
    const validation = await formValidationSchema
      .validate(formData, {abortEarly: false})
      .catch(errors => {
        errors.inner.forEach((error: any) => {
          const newError = {error: true, message: error.message};

          newErrors = {...newErrors, [error.path]: newError};
        });
      });

    setFormError({...newErrors});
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
      const response = await EventService.createEventType(validFormData);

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

    if (alertProps.mode === 'success') {
      navigate('/admin/event-type');
    }
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">Create New Event Type</Typography>
        </Box>

        <Box
          component="form"
          onSubmit={event => formSubmitHandler(event)}
          autoComplete="off"
          noValidate
          sx={{display: 'flex', justifyContent: 'center', mt: 5}}>
          <Card
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              width: '450px',
              paddingY: '20px',
              paddingX: '15px',
            }}>
            <Typography variant="h5" align="center">
              Create Event Type Form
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
              label="Event Type"
              variant="outlined"
              type="text"
              required
              name="type"
              value={formData.type}
              error={formError.type.error}
              helperText={formError.type.message}
              onChange={event => inputHandler(event)}
            />

            <TextField
              label="Description"
              variant="outlined"
              type="text"
              required
              name="description"
              value={formData.description}
              error={formError.description.error}
              helperText={formError.description.message}
              onChange={event => inputHandler(event)}
            />

            <Button type="submit" variant="contained" color="primary">
              Update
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

export default EventTypeCreate;
