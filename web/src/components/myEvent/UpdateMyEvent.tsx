import {
  Box,
  Button,
  Container,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import {ChangeEvent, FormEvent, useContext, useEffect, useRef, useState} from 'react';
import * as YupFormValidator from 'yup';
import {CKEditorConfig} from '../ckeditor/Editor';
import {CKEditor} from '@ckeditor/ckeditor5-react';
import {ClassicEditor} from 'ckeditor5';
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import MyEventService from '../../service/EventService';
import {LoaderContext} from '../../service/LoaderProvider';
import EventService from '../../service/EventService';
import CircularLoader from '../shared/CircularLoader';
import AlertDialog, {AlertDialogProps} from '../alert/AlertDialog';
import {useNavigate, useParams} from 'react-router';
import {
  AdvancedMarker,
  APIProvider,
  Map,
  MapMouseEvent,
  Pin,
} from '@vis.gl/react-google-maps';

const VITE_GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const VITE_GOOGLE_MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_ID;
const LocationDefault = {lat: -20.26444, lng: 57.568343};

type EventType = {id: string; type: string; description: string};
type TicketType = {ticketId: number; ticketType: string; price: string; quantity: number};
type LocationType = {lat: number; lng: number};

type MyEventType = {
  id: string;
  userId: string;
  title: string;
  status: boolean;
  type: string;
  address: string;
  location: LocationType;
  date: string;
  capacity: number;
  tickets: TicketType[];
  banner: string;
  description: string;
};

type UpdateMyEventFormProps = {
  myEvent: MyEventType;
  eventTypeList: EventType[];
};

type FormDataType = {
  id: number;
  userId: number;
  title: string;
  status: boolean;
  type: number;
  address: string;
  location: LocationType;
  date: string;
  time: string;
  capacity: number;
  tickets: Array<TicketType>;
  banner: string;
  description: string;
};

type FormErrorType = {
  id: {error: boolean; message: string};
  userId: {error: boolean; message: string};
  title: {error: boolean; message: string};
  status: {error: boolean; message: string};
  type: {error: boolean; message: string};
  address: {error: boolean; message: string};
  location: {error: boolean; message: string};
  date: {error: boolean; message: string};
  time: {error: boolean; message: string};
  capacity: {error: boolean; message: string};
  tickets: Array<{
    ticketId: {error: boolean; message: string};
    ticketType: {error: boolean; message: string};
    price: {error: boolean; message: string};
    quantity: {error: boolean; message: string};
  }>;
  banner: {error: boolean; message: string};
  description: {error: boolean; message: string};
  form: {error: boolean; message: string};
};

const FormDataDefault = {
  id: 0,
  userId: 0,
  title: '',
  status: false,
  type: 0,
  address: '',
  location: {lat: -20.26444, lng: 57.568343},
  date: '',
  time: '',
  capacity: 0,
  tickets: [{ticketId: 0, ticketType: '', price: '', quantity: 0}],
  banner: '',
  description: '',
};

const FormErrorDefault = {
  id: {error: false, message: ''},
  userId: {error: false, message: ''},
  title: {error: false, message: ''},
  status: {error: false, message: ''},
  type: {error: false, message: ''},
  address: {error: false, message: ''},
  location: {error: false, message: ''},
  date: {error: false, message: ''},
  time: {error: false, message: ''},
  capacity: {error: false, message: ''},
  tickets: [
    {
      ticketId: {error: false, message: ''},
      ticketType: {error: false, message: ''},
      price: {error: false, message: ''},
      quantity: {error: false, message: ''},
    },
  ],
  banner: {error: false, message: ''},
  description: {error: false, message: ''},
  form: {error: false, message: ''},
};

const AlertDialogDefault: AlertDialogProps = {
  isVisible: false,
  mode: 'success',
  title: '',
  message: '',
};

const UpdateMyEventForm = ({myEvent, eventTypeList}: UpdateMyEventFormProps) => {
  const editorRef = useRef<ClassicEditor | null>(null);
  const editorWordCountRef = useRef<number>(0);
  const imageUploaderRef = useRef<HTMLInputElement | null>(null);
  const imageNameRef = useRef<string | null>(null);
  const navigate = useNavigate();
  const {switchLoader} = useContext(LoaderContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [alertProps, setAlertProps] = useState(AlertDialogDefault);

  useEffect(() => {
    const date = myEvent.date.substring(0, 10);
    const time = myEvent.date.substring(11, 16);
    const typeIndex = eventTypeList.findIndex(
      event => event.type.toLowerCase() === myEvent.type.toLowerCase()
    );
    const type = typeIndex + 1; // because array starts with 0

    setFormData({
      ...myEvent,
      id: Number(myEvent.id),
      userId: Number(myEvent.userId),
      title: myEvent.title,
      status: myEvent.status,
      type: type,
      address: myEvent.address,
      location: {...myEvent.location},
      date: date,
      time: time,
      capacity: myEvent.capacity,
      tickets: [...myEvent.tickets],
      banner: myEvent.banner,
      description: myEvent.description,
    });
  }, [myEvent]);

  const formSchema = YupFormValidator.object().shape({
    id: YupFormValidator.number().required('id is missing'),
    userId: YupFormValidator.number().required('user id is missing'),
    title: YupFormValidator.string().required('Title is required'),
    status: YupFormValidator.boolean(),
    type: YupFormValidator.number().min(1, 'Type is required'),
    address: YupFormValidator.string().required('Address is required'),
    location: YupFormValidator.object()
      .shape({
        lat: YupFormValidator.number().required('Map location required'),
        lng: YupFormValidator.number().required('Map location required'),
      })
      .test('mapCoordinates', 'Invalid map location', location => {
        const {lat, lng} = location;

        return lat !== 0 && lng !== 0 && !Number.isNaN(lat) && !Number.isNaN(lng);
      }),
    date: YupFormValidator.string().required('Date is required'),
    time: YupFormValidator.string().required('Time is required'),
    capacity: YupFormValidator.number()
      .required('Capacity is required')
      .min(1, 'Capacity is required')
      .test('ticketCount', 'Tickets quantity does not match capacity', capacity => {
        let list = [...formData.tickets];
        const totalQuantity = list.reduce((sum, ticket) => sum + ticket.quantity, 0);

        return totalQuantity === capacity;
      }),
    tickets: YupFormValidator.array()
      .of(
        YupFormValidator.object().shape({
          ticketId: YupFormValidator.number().required('ticket id is missing'),
          ticketType: YupFormValidator.string().required('Ticket type is required'),
          price: YupFormValidator.string().matches(
            /^[0-9]+[\.]?[0-9]{2}$/,
            'Invalid price'
          ),
          quantity: YupFormValidator.number()
            .required('Quantity is required')
            .min(1, 'Quantity is required'),
        })
      )
      .min(1, 'At least one ticket is required'),
    banner: YupFormValidator.string().required('Banner is required'),
    description: YupFormValidator.string()
      .required('Description is required')
      .test('wordCount', 'no of words must not exceed 1000 words', _value => {
        return editorWordCountRef.current <= 1000;
      })
      .test('imageCount', 'only 5 image is allowed', value => {
        const htmlElement = document.createElement('div');
        htmlElement.innerHTML = value;
        const imgCount = htmlElement.querySelectorAll('img').length;

        return imgCount <= 5;
      }),
  });

  const resetErrorData = (): FormErrorType => {
    const ticketTypeCount = formData.tickets.length;
    let ticketErrorList = [];

    for (let index = 0; index < ticketTypeCount; index++) {
      ticketErrorList.push({
        ticketId: {error: false, message: ''},
        ticketType: {error: false, message: ''},
        price: {error: false, message: ''},
        quantity: {error: false, message: ''},
      });
    }

    return {
      id: {error: false, message: ''},
      userId: {error: false, message: ''},
      title: {error: false, message: ''},
      status: {error: false, message: ''},
      type: {error: false, message: ''},
      address: {error: false, message: ''},
      location: {error: false, message: ''},
      date: {error: false, message: ''},
      time: {error: false, message: ''},
      capacity: {error: false, message: ''},
      tickets: ticketErrorList,
      banner: {error: false, message: ''},
      description: {error: false, message: ''},
      form: {error: false, message: ''},
    };
  };

  const validateForm = async (): Promise<FormDataType | undefined> => {
    let newErrors = resetErrorData();

    try {
      const result = await formSchema.validate(formData, {
        abortEarly: false,
      });

      if (result !== undefined) {
        return result as FormDataType;
      }
    } catch (e: any) {
      const errors = e.inner;

      errors.forEach((error: any) => {
        if (!error.path.includes('tickets')) {
          newErrors = {
            ...newErrors,
            [error.path]: {error: true, message: error.message},
          };
        }

        if (error.path.includes('tickets')) {
          const target = error.path.split('.');
          const ticketIndex = Number(target[0].replace(/\D+/g, ''));
          const ticketProp = target[1];
          const ticketList = [...newErrors.tickets];
          ticketList[ticketIndex] = {
            ...ticketList[ticketIndex],
            [ticketProp]: {error: true, message: error.message},
          };

          newErrors = {...newErrors, tickets: ticketList};
        }
      });

      setFormError({...newErrors, tickets: [...newErrors.tickets]});
      return;
    }
  };

  const onMapClickHandler = (event: MapMouseEvent) => {
    if (event.detail.latLng) {
      const newLat = event.detail.latLng.lat;
      const newLng = event.detail.latLng.lng;

      setFormData(prev => ({...prev, location: {lat: newLat, lng: newLng}}));
    }
  };

  const addTicket = () => {
    const newFieldRow = {ticketId: 0, ticketType: '', price: '', quantity: 0};
    const newErrorRow = {
      ticketId: {error: false, message: ''},
      ticketType: {error: false, message: ''},
      price: {error: false, message: ''},
      quantity: {error: false, message: ''},
    };
    const newTicketErrorList = formError.tickets;
    newTicketErrorList.push(newErrorRow);

    setFormData(prev => ({
      ...prev,
      tickets: [...prev.tickets, newFieldRow],
    }));
    setFormError(prev => ({
      ...prev,
      tickets: newTicketErrorList,
    }));
  };

  const setTicketData = (
    index: number,
    field: keyof TicketType,
    value: string | number
  ) => {
    // get hold of ticket list
    const ticketList = formData.tickets;

    // update field data for {index} in ticket list
    ticketList[index] = {
      ...ticketList[index],
      [field]: value,
    };
    setFormData(prev => ({...prev, tickets: ticketList}));
  };

  const removeTicket = (key: number) => {
    const ticketList = formData.tickets.filter((_value, index) => {
      return key !== index;
    });
    const ticketErrorList = formError.tickets.filter((_value, index) => {
      return key !== index;
    });
    setFormData(prev => ({...prev, tickets: ticketList}));
    setFormError(prev => ({...prev, tickets: ticketErrorList}));
  };

  const imageUploaderHandler = (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    if (event.target.files && event.target.files[0]) {
      const image = event.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          let value = event.target.value.split('\\');
          let fileName = value[value.length - 1];
          imageNameRef.current = fileName;
          setFormData(prev => ({...prev, banner: reader.result as string}));
        }
      };
      reader.readAsDataURL(image);
    }
  };

  const closeAlertDialog = () => {
    setAlertProps({
      isVisible: false,
      mode: 'success',
      title: '',
      message: '',
    });

    // navigate to view event
    navigate('/my-event/view/' + myEvent.id);
  };

  const formSubmitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const validFormData = await validateForm();

      if (validFormData === undefined) {
        return;
      }

      switchLoader(true);
      const response = await MyEventService.updateEvent(validFormData);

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
        form: {error: true, message: 'Internal Error Occurred'},
      }));

      // scroll to the top
      window.scrollTo({top: 0, behavior: 'smooth'});

      return;
    }
  };

  return (
    <>
      <Container>
        <Paper elevation={3} sx={{p: 4, maxWidth: 800, mx: 'auto'}}>
          <Typography variant="h5" align="center" gutterBottom>
            Create New Event Form
          </Typography>

          <Box
            component="form"
            onSubmit={event => formSubmitHandler(event)}
            autoComplete="off"
            noValidate>
            <Grid container spacing={2}>
              <Grid size={12}>
                {formError.form && formError.form.error ? (
                  <Box sx={{backgroundColor: 'error.main', borderRadius: 8}}>
                    <Typography
                      variant="body1"
                      sx={{color: '#141414', textAlign: 'center', fontWeight: 'bold'}}>
                      {formError.form.message}
                    </Typography>
                  </Box>
                ) : null}
              </Grid>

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
                <FormControlLabel
                  label="Status"
                  labelPlacement="start"
                  control={
                    <Switch
                      color="success"
                      name="status"
                      checked={formData.status}
                      onChange={event => {
                        setFormData(prev => ({...prev, status: event.target.checked}));
                      }}
                    />
                  }
                />
              </Grid>

              <Grid size={12}>
                <FormControl error={formError.type.error} fullWidth>
                  <InputLabel id="event-select-label">Type</InputLabel>
                  <Select
                    labelId="event-select-label"
                    id="event-select"
                    MenuProps={{
                      disableScrollLock: true,
                    }}
                    value={formData.type}
                    label="type"
                    onChange={event =>
                      setFormData(prev => ({...prev, type: Number(event.target.value)}))
                    }>
                    {formData.type === 0 ? (
                      <MenuItem value={0}>Select Event Type</MenuItem>
                    ) : null}
                    {eventTypeList !== null
                      ? eventTypeList?.map((row: EventType, _index: number) => (
                          <MenuItem key={row.id} value={row.id}>
                            {row.type}
                          </MenuItem>
                        ))
                      : null}
                  </Select>
                  {formError.type.error ? (
                    <FormHelperText>{formError.type.message}</FormHelperText>
                  ) : null}
                </FormControl>
              </Grid>

              <Grid size={12}>
                <TextField
                  variant="outlined"
                  label="Address"
                  type="text"
                  name="address"
                  value={formData.address}
                  error={formError.address.error}
                  helperText={formError.address.message}
                  onChange={event =>
                    setFormData(prev => ({...prev, address: event.target.value}))
                  }
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={12}>
                <Box sx={{width: 'auto', maxWidth: '700px', marginX: 'auto', mb: 3}}>
                  <APIProvider
                    apiKey={VITE_GOOGLE_API_KEY}
                    onLoad={() => console.log('Maps API has loaded.')}>
                    <Map
                      mapId={VITE_GOOGLE_MAP_ID}
                      style={{width: '100%', height: '70vH'}}
                      defaultCenter={{lat: LocationDefault.lat, lng: LocationDefault.lng}}
                      defaultZoom={10}
                      scrollwheel={false}
                      gestureHandling={'greedy'}
                      disableDefaultUI={true}
                      zoomControl={true}
                      onClick={onMapClickHandler}>
                      <AdvancedMarker
                        key={'eventLocation'}
                        position={{
                          lat: formData.location.lat,
                          lng: formData.location.lng,
                        }}
                        clickable={true}>
                        <Pin
                          scale={1.4}
                          background={'#754ccd'}
                          glyphColor={'#000'}
                          borderColor={'#bb449d'}
                        />
                      </AdvancedMarker>
                    </Map>
                  </APIProvider>

                  {formError.location.error ? (
                    <Typography
                      variant="body1"
                      color="error"
                      sx={{fontSize: '0.65rem', marginLeft: '15px', marginTop: '5px'}}>
                      {formError.location.message}
                    </Typography>
                  ) : (
                    <Typography
                      variant="body1"
                      color="info"
                      sx={{fontSize: '0.65rem', marginLeft: '15px', marginTop: '5px'}}>
                      {'click on the map to pick location'}
                    </Typography>
                  )}
                </Box>
              </Grid>

              <Grid size={6} spacing={1}>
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
                    setFormData(prev => ({
                      ...prev,
                      date: event.target.value,
                    }))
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
                <TextField
                  variant="outlined"
                  label="Capacity"
                  type="text"
                  name="capacity"
                  value={formData.capacity}
                  error={formError.capacity.error}
                  helperText={formError.capacity.message}
                  onChange={event => {
                    let value = event.target.value.replace(/\D+/g, '');
                    setFormData(prev => ({
                      ...prev,
                      capacity: Number(value),
                    }));
                  }}
                  required
                  fullWidth
                />
              </Grid>

              <Grid size={12} sx={{display: 'flex', justifyContent: 'space-between'}}>
                <Typography variant="body1" color="#ffffff">
                  Tickets:
                </Typography>

                <Button variant="contained" color="success" onClick={addTicket}>
                  Add Ticket
                </Button>
              </Grid>

              {formData.tickets.map((ticket, index) => (
                <Grid
                  size={12}
                  sx={{
                    display: 'flex',
                    p: '10px',
                    borderRadius: '5px',
                    '&:hover': {
                      backgroundColor: 'background.default',
                    },
                  }}
                  key={index}>
                  <Grid
                    container
                    rowSpacing={2}
                    columnSpacing={2}
                    sx={{display: 'flex', flexWrap: 'nowrap'}}
                    direction={{
                      xs: 'column',
                      sm: 'row',
                      md: 'row',
                      lg: 'row',
                      xl: 'row',
                    }}>
                    <TextField
                      label="Type"
                      value={ticket.ticketType}
                      error={formError.tickets[index]?.ticketType.error}
                      helperText={formError.tickets[index]?.ticketType.message}
                      onChange={event =>
                        setTicketData(index, 'ticketType', event.target.value)
                      }
                    />

                    <TextField
                      label="Price"
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">Rs</InputAdornment>
                          ),
                        },
                      }}
                      value={ticket.price}
                      error={formError.tickets[index]?.price.error}
                      helperText={formError.tickets[index]?.price.message}
                      onChange={event =>
                        setTicketData(index, 'price', event.target.value)
                      }
                    />

                    <TextField
                      label="Quantity"
                      type="text"
                      value={ticket.quantity}
                      error={formError.tickets[index]?.quantity.error}
                      helperText={formError.tickets[index]?.quantity.message}
                      onChange={event => {
                        let value = event.target.value.replace(/\D+/g, '');
                        setTicketData(index, 'quantity', Number(value));
                      }}
                    />
                  </Grid>

                  <Grid
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-start',
                      alignContent: 'flex-start',
                    }}>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => removeTicket(index)}
                      disabled={formData.tickets.length === 1 ? true : false}
                      sx={{margin: 1}}>
                      X
                    </Button>
                  </Grid>
                </Grid>
              ))}

              <Grid size={12}>
                <input
                  type="file"
                  accept="image/*"
                  multiple={false}
                  ref={imageUploaderRef}
                  onChange={event => imageUploaderHandler(event)}
                  style={{display: 'none'}}
                />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                  }}>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => imageUploaderRef.current?.click()}>
                    <AddPhotoAlternateOutlinedIcon fontSize="inherit" />
                    {' select image'}
                  </Button>

                  <Typography variant="body2" color="info">
                    {imageNameRef !== null ? imageNameRef.current : null}
                  </Typography>
                </Box>

                {formError.banner.error ? (
                  <Typography
                    variant="body1"
                    color="error"
                    sx={{fontSize: '0.65rem', marginLeft: '15px', marginTop: '5px'}}>
                    {formError.banner.message}
                  </Typography>
                ) : null}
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
                      Word limit: 1000
                    </Typography>

                    <Typography variant="body1" color="secondary">
                      {'No of Words: ' + editorWordCountRef.current}
                    </Typography>
                  </Box>

                  {formError.description.error ? (
                    <Typography variant="body1" color="error" sx={{fontSize: '0.65rem'}}>
                      {formError.description.message}
                    </Typography>
                  ) : null}
                </div>
              </Grid>

              <Grid size={12}>
                <Button type="submit" variant="contained" color="primary" fullWidth>
                  update event
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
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

const UpdateMyEvent = () => {
  const {eventId} = useParams();
  const [eventTypeList, setEventTypeList] = useState<EventType[] | null>(null);
  const [myEvent, setMyEvent] = useState<MyEventType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (eventId !== undefined) {
      getEventById(Number(eventId));
    }

    if (eventTypeList === null) {
      fetchEventTypeList();
    }
  }, []);

  const fetchEventTypeList = async () => {
    try {
      setIsLoading(true);
      const response = await EventService.getEventTypeList();

      if (response.status === 200) {
        setError(null);
        setIsLoading(false);
        setEventTypeList(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);
      if (error.response && error.response.status === 500) {
        setError(error.response.message);
        return;
      }
      setError('an error occurred while loading data');
    }
  };

  const getEventById = async (id: number) => {
    try {
      setIsLoading(true);
      const response = await EventService.getEvent(Number(id));

      if (response.status === 200) {
        setError(null);
        setIsLoading(false);
        setMyEvent(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);

      if (error.response && error.response.status === 500) {
        setError(error.message);
        return;
      }

      setError('an error occurred while loading data');
    }
  };

  return (
    <>
      <Container>
        <Box>
          <Typography variant="h4">Update My Event</Typography>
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
      </Container>

      {isLoading && error === null ? <CircularLoader /> : null}

      {eventTypeList !== null && myEvent !== null ? (
        <UpdateMyEventForm eventTypeList={eventTypeList} myEvent={myEvent} />
      ) : null}
    </>
  );
};

export default UpdateMyEvent;
