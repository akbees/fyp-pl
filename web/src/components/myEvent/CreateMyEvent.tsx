import {Box, Button, Container, Grid, Paper, TextField, Typography} from '@mui/material';
import {FormEvent, useRef, useState} from 'react';
import * as YupFormValidator from 'yup';
import {CKEditorConfig} from '../ckeditor/Editor';
import {CKEditor} from '@ckeditor/ckeditor5-react';
import {ClassicEditor} from 'ckeditor5';

type FormDataType = {
  title: string;
  location: string;
  capacity: string;
  date: string;
  time: string;
  description: string;
};

type FormErrorType = {
  title: {error: boolean; message: string};
  location: {error: boolean; message: string};
  capacity: {error: boolean; message: string};
  date: {error: boolean; message: string};
  time: {error: boolean; message: string};
  description: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const CreateMyEvent = () => {
  const editorRef = useRef<ClassicEditor | null>(null);
  const editorWordCountRef = useRef<number>(0);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    capacity: '',
    date: '',
    time: '',
    description: '',
  });
  const [formError, setFormError] = useState<FormErrorType>({
    title: {error: false, message: ''},
    location: {error: false, message: ''},
    capacity: {error: false, message: ''},
    date: {error: false, message: ''},
    time: {error: false, message: ''},
    description: {error: false, message: ''},
    form: {error: false, message: ''},
  });

  const clearFormError = () => {
    setFormError({
      title: {error: false, message: ''},
      location: {error: false, message: ''},
      capacity: {error: false, message: ''},
      date: {error: false, message: ''},
      time: {error: false, message: ''},
      description: {error: false, message: ''},
      form: {error: false, message: ''},
    });
  };

  const formValidationSchema = YupFormValidator.object({
    title: YupFormValidator.string().required('title is required'),
    location: YupFormValidator.string().required('location is required'),
    capacity: YupFormValidator.string().required('capacity is required'),
    date: YupFormValidator.string().required('date is required'),
    time: YupFormValidator.string().required('time is required'),
    description: YupFormValidator.string()
      .required('a description is required')
      .test('wordCount', 'no of words must not exceed 5000 words', _value => {
        return editorWordCountRef.current <= 50000;
      })
      .test('imageCount', 'only 5 image is allowed', value => {
        const htmlElement = document.createElement('div');
        htmlElement.innerHTML = value;
        const imgCount = htmlElement.querySelectorAll('img').length;

        return imgCount <= 5;
      }),
  });

  const formValidation = async (): Promise<undefined | FormDataType> => {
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

  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearFormError();
    const validFormData = await formValidation();
    console.log(validFormData);
  };

  return (
    <>
      <Container>
        <Box>
          <Typography variant="h4">Create My Event</Typography>
        </Box>

        <Paper elevation={3} sx={{p: 4, maxWidth: 800, mx: 'auto'}}>
          <Typography variant="h5" gutterBottom>
            Create New Event Form
          </Typography>

          <Box
            component="form"
            onSubmit={event => formSubmitHandler(event)}
            autoComplete="off"
            noValidate>
            <Grid container spacing={2}>
              <Grid size={12}>
                <TextField
                  variant="outlined"
                  label="Title"
                  type="text"
                  name="title"
                  value={formData.title}
                  error={formError.title.error}
                  helperText={formError.title.message}
                  onChange={event =>
                    setFormData(prev => ({...prev, title: event.target.value}))
                  }
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={12}>
                <TextField
                  variant="outlined"
                  label="Location"
                  type="text"
                  name="location"
                  value={formData.location}
                  error={formError.location.error}
                  helperText={formError.location.message}
                  onChange={event =>
                    setFormData(prev => ({...prev, location: event.target.value}))
                  }
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={12}>
                <TextField
                  variant="outlined"
                  label="Capacity"
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  error={formError.capacity.error}
                  helperText={formError.capacity.message}
                  onChange={event =>
                    setFormData(prev => ({...prev, capacity: event.target.value}))
                  }
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  variant="outlined"
                  label="Date"
                  slotProps={{inputLabel: {shrink: true}}}
                  type="date"
                  name="date"
                  value={formData.date}
                  error={formError.date.error}
                  helperText={formError.date.message}
                  onChange={event =>
                    setFormData(prev => ({...prev, date: event.target.value}))
                  }
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  variant="outlined"
                  label="Time"
                  slotProps={{inputLabel: {shrink: true}}}
                  type="time"
                  name="time"
                  value={formData.time}
                  error={formError.time.error}
                  helperText={formError.time.message}
                  onChange={event =>
                    setFormData(prev => ({...prev, time: event.target.value}))
                  }
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={12}>
                <div>
                  <CKEditor
                    editor={ClassicEditor}
                    onReady={editor => {
                      editorRef.current = editor;
                    }}
                    onChange={(_event, editor) => {
                      editorRef.current = editor;
                      const wordCount = editor.plugins.get('WordCount');
                      editorWordCountRef.current = wordCount.words;
                      setFormData(prev => ({...prev, description: editor.getData()}));
                    }}
                    data={formData.description}
                    config={CKEditorConfig}
                  />

                  <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
                    <Typography variant="body1" color="secondary">
                      Word limit: 50 000
                    </Typography>
                    <Typography variant="body1" color="secondary">
                      {'No of Words: ' + editorWordCountRef.current}
                    </Typography>
                  </Box>

                  {formError.description.error ? (
                    <Typography variant="body1" color="error" sx={{fontSize: '0.65rem'}}>
                      {formError.description.message}
                    </Typography>
                  ) : (
                    ''
                  )}
                </div>
              </Grid>

              <Grid size={12}>
                <Button type="submit" variant="contained" color="primary" fullWidth>
                  create
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default CreateMyEvent;
// add fields for different ticket types
// add prices for ticket
