import {Box, Button, Card, Container, TextField, Typography} from '@mui/material';
import {ChangeEvent, FormEvent, useContext, useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router';
import {LoaderContext} from '../../../service/LoaderProvider';
import * as YupFormValidator from 'yup';
import AlertDialog, {AlertDialogProps} from '../../alert/AlertDialog';
import EventService from '../../../service/EventService';
import CircularLoader from '../../shared/CircularLoader';

type FormDataType = {
  id: number;
  type: string;
  description: string;
};

type FormErrorType = {
  id: {error: boolean; message: string};
  type: {error: boolean; message: string};
  description: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormErrorDefault = {
  id: {error: false, message: ''},
  type: {error: false, message: ''},
  description: {error: false, message: ''},
  form: {error: false, message: ''},
};

const FormDataDefault = {
  id: 0,
  type: '',
  description: '',
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

const EventTypeUpdate = () => {
  let {typeId} = useParams();
  const navigate = useNavigate();
  const {switchLoader} = useContext(LoaderContext);
  const [formData, setFormData] = useState<FormDataType | null>(null);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);
  const [apiErrorMessage, setApiErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (typeId !== undefined) {
      getTypeById(Number(typeId));
    }
  }, []);

  const getTypeById = async (typeId: number) => {
    try {
      setIsLoading(true);
      const response = await EventService.getEventType(typeId);

      if (response.status === 200) {
        setIsLoading(false);
        setFormData(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response.status === 500) {
        setApiErrorMessage(error.response.data.message);
        return;
      }

      setApiErrorMessage('Internal error occurred');
    }
  };

  const formValidationSchema = YupFormValidator.object({
    id: YupFormValidator.number().min(1, 'id is missing'),
    type: YupFormValidator.string().required('firstname is required'),
    description: YupFormValidator.string().required('lastname is required'),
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

    setFormError(newErrors);

    if (validation === undefined) {
      return;
    }

    return validation as FormDataType;
  };

  // update form states on change
  const inputHandler = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {name, value} = event.target;
    let data = formData === null ? FormDataDefault : formData;
    data = {...data, [name]: value};
    setFormData(data);
  };

  const formSubmitHandler = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const validFormData = await formValidation();

      if (validFormData === undefined) {
        return;
      }

      switchLoader(true);
      const response = await EventService.updateEventType(validFormData.id, {
        type: validFormData.type,
        description: validFormData.description,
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

    navigate('/admin/event-type', {replace: true});
  };

  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">Event Type Update</Typography>
        </Box>

        {apiErrorMessage !== null ? (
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
              {apiErrorMessage}
            </Typography>
          </Box>
        ) : null}

        {isLoading ? <CircularLoader /> : null}

        {formData && formData.id !== undefined ? (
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
        ) : null}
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

export default EventTypeUpdate;
