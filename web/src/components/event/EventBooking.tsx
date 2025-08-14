import {
  Box,
  Button,
  ButtonGroup,
  Container,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import {FormEvent, useContext, useEffect, useState} from 'react';
import {useParams} from 'react-router';
import CircularLoader from '../shared/CircularLoader';
import EventService from '../../service/EventService';
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../service/LoaderProvider';
import StripeCheckout from './StripeCheckout';
import BookingService from '../../service/BookingService';

type TicketType = {
  id: number;
  eventId: number;
  ticketType: string;
  price: number;
  quantity: number;
};
type AttendeeType = {firstname: string; lastname: string};
type AttendeeErrorType = {
  firstname: {error: boolean; message: string};
  lastname: {error: boolean; message: string};
};

type FormDataType = {
  ticketId: number;
  quantity: number;
  totalCost: number;
  attendees: AttendeeType[] | [];
};

type FormErrorType = {
  ticketId: {error: boolean; message: string};
  quantity: {error: boolean; message: string};
  totalCost: {error: boolean; message: string};
  attendees: AttendeeErrorType[];
  form: {error: boolean; message: string};
};

const TicketTypeDefault = {
  id: 0,
  eventId: 0,
  ticketType: '',
  price: 0,
  quantity: 0,
};

const FormDataDefault = {
  ticketId: 0,
  quantity: 0,
  totalCost: 0,
  attendees: [],
};

const FormErrorDefault = {
  ticketId: {error: false, message: ''},
  quantity: {error: false, message: ''},
  totalCost: {error: false, message: ''},
  attendees: [],
  form: {error: false, message: ''},
};

type BookingFormPropsType = {ticketList: TicketType[]};

const BookingForm = ({ticketList}: BookingFormPropsType) => {
  const {switchLoader} = useContext(LoaderContext);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [ticket, setTicket] = useState<TicketType>(TicketTypeDefault);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  const getFormDefaultError = (): FormErrorType => {
    let attendeesError = [];

    for (let index = 0; index < formData.attendees.length; index++) {
      attendeesError.push({
        firstname: {error: false, message: ''},
        lastname: {error: false, message: ''},
      });
    }

    return {
      ticketId: {error: false, message: ''},
      quantity: {error: false, message: ''},
      totalCost: {error: false, message: ''},
      attendees: [...attendeesError],
      form: {error: false, message: ''},
    };
  };

  const formSchema = YupFormValidator.object().shape({
    ticketId: YupFormValidator.number().min(1, 'Ticket is required'),
    quantity: YupFormValidator.number().min(1, 'Quantity is required'),
    totalCost: YupFormValidator.number(),
    attendees: YupFormValidator.array()
      .of(
        YupFormValidator.object().shape({
          firstname: YupFormValidator.string().required('Firstname is required'),
          lastname: YupFormValidator.string().required('Lastname is required'),
        })
      )
      .min(0, 'attendee is optional'),
  });

  const validateForm = async (): Promise<FormDataType | undefined> => {
    try {
      const result = await formSchema.validate(formData, {
        abortEarly: false,
      });

      if (result !== undefined) {
        const formDefaultError = getFormDefaultError();
        setFormError({...formDefaultError});
        return result as FormDataType;
      }
    } catch (e: any) {
      const errors = e.inner;
      const formDefaultError = getFormDefaultError();
      let newErrors = {...formDefaultError};

      errors.forEach((error: any) => {
        if (!error.path.includes('attendees')) {
          newErrors = {
            ...newErrors,
            [error.path]: {error: true, message: error.message},
          };
        }

        if (error.path.includes('attendees')) {
          const target = error.path.split('.');
          const attendeeIndex = Number(target[0].replace(/\D+/g, ''));
          const attendeeProp = target[1];

          if (!newErrors.attendees[attendeeIndex]) {
            newErrors.attendees[attendeeIndex] = {
              firstname: {error: false, message: ''},
              lastname: {error: false, message: ''},
            };
          }

          newErrors.attendees[attendeeIndex] = {
            ...newErrors.attendees[attendeeIndex],
            [attendeeProp]: {error: true, message: error.message},
          };
        }
      });

      setFormError(_prev => ({...newErrors}));
    }
  };

  const changeTicketHandler = (value: number) => {
    const ticketIndex = ticketList.findIndex(ticket => ticket.id == value);

    setTicket({...ticketList[ticketIndex]});
    setFormData(prev => ({...prev, ticketId: value, quantity: 0, attendees: []}));
  };

  const setQuantity = (value: number) => {
    const totalCost = ticket.price * value;
    const noOfAttendee = value - 1;

    let attendeeDataList = [];
    let attendeeErrorList = [];

    for (let index = 0; index < noOfAttendee; index++) {
      if (formData.attendees[index]) {
        attendeeDataList[index] = formData.attendees[index];
      }

      if (!formData.attendees[index]) {
        attendeeDataList[index] = {firstname: '', lastname: ''};
      }

      attendeeErrorList[index] = {
        firstname: {error: false, message: ''},
        lastname: {error: false, message: ''},
      };
    }

    setFormData(prev => ({
      ...prev,
      quantity: value,
      totalCost: totalCost,
      attendees: attendeeDataList,
    }));
    setFormError(prev => ({...prev, attendees: attendeeErrorList}));
  };

  const updateAttendeeData = (value: string, attribute: string, index: number) => {
    let attendeeList = formData.attendees;
    attendeeList[index] = {...attendeeList[index], [attribute]: value};
    setFormData(prev => ({...prev, attendees: attendeeList}));
  };

  const bookingHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validData = await validateForm();

    if (validData === undefined) {
      return;
    }

    try {
      switchLoader(true);
      const response = await BookingService.bookEvent(validData);

      if (response.status === 200) {
        switchLoader(false);
        setClientSecret(response.data.paymentIntent.client_secret);
      }
    } catch (error: any) {
      switchLoader(false);

      if (error.response.data.status == 500) {
        setFormError(prev => ({
          ...prev,
          form: {error: true, message: error.response.data.message},
        }));

        return;
      }

      setFormError(prev => ({
        ...prev,
        form: {error: true, message: 'internal error occurred'},
      }));

      switchLoader(false);
    }
  };

  return (
    <>
      <Container>
        <Paper elevation={3} sx={{p: 4, maxWidth: 800, mx: 'auto'}}>
          <Typography variant="h5" align="center" gutterBottom>
            Event Booking Form
          </Typography>

          <Box
            component="form"
            onSubmit={event => bookingHandler(event)}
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
                <FormControl error={formError.ticketId.error} required fullWidth>
                  <InputLabel id="ticket-select-label">Ticket</InputLabel>
                  <Select
                    labelId="ticket-select-label"
                    id="ticket-select"
                    MenuProps={{
                      disableScrollLock: true,
                    }}
                    value={formData.ticketId}
                    label="Ticket "
                    onChange={event => changeTicketHandler(event.target.value)}>
                    {formData.ticketId === 0 ? (
                      <MenuItem value={0}>Select Ticket Type</MenuItem>
                    ) : null}
                    {ticketList !== null
                      ? ticketList?.map((row: TicketType, _index: number) => (
                          <MenuItem key={row.id} value={row.id}>
                            {row.ticketType}
                          </MenuItem>
                        ))
                      : null}
                  </Select>

                  {formError.ticketId.error ? (
                    <FormHelperText>{formError.ticketId.message}</FormHelperText>
                  ) : null}
                </FormControl>
              </Grid>

              <Grid size={12}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                    }}>
                    <Typography variant="body1" mr={1}>
                      Quantity
                    </Typography>

                    <ButtonGroup
                      disableElevation
                      variant="contained"
                      color="info"
                      aria-label="Basic button group">
                      <Button
                        onClick={() => {
                          setQuantity(formData.quantity - 1);
                          setTicket(prev => ({...prev, quantity: prev.quantity + 1}));
                        }}
                        disabled={formData.quantity === 0 ? true : false}>
                        -
                      </Button>
                      <Button variant="outlined" disabled>
                        <Typography variant="body1" color="info">
                          {formData.quantity}
                        </Typography>
                      </Button>
                      <Button
                        onClick={() => {
                          setQuantity(formData.quantity + 1);
                          setTicket(prev => ({...prev, quantity: prev.quantity - 1}));
                        }}
                        disabled={ticket.quantity === 0 ? true : false}>
                        +
                      </Button>
                    </ButtonGroup>
                  </Box>

                  <Typography variant="body1">
                    {`Capacity: ${ticket.quantity}`}
                  </Typography>
                </Box>

                {formError.quantity.error ? (
                  <Typography variant="body1" color="error">
                    {formError.quantity.message}
                  </Typography>
                ) : null}
              </Grid>

              {formData.attendees.length > 0 ? (
                <Grid size={12}>
                  <Typography variant="body1" mb={2}>
                    Other Attendees:
                  </Typography>

                  {formData.attendees?.map((attendee, index) => (
                    <Grid
                      container
                      spacing={2}
                      size={12}
                      key={index}
                      sx={{display: 'flex', flexDirection: 'row', mb: 1}}>
                      <Grid size={6}>
                        <TextField
                          variant="outlined"
                          label="Firstname"
                          type="text"
                          name="firstname"
                          value={attendee.firstname}
                          error={formError.attendees[index].firstname.error}
                          helperText={formError.attendees[index].firstname.message}
                          onChange={event =>
                            updateAttendeeData(event.target.value, 'firstname', index)
                          }
                          required
                          fullWidth
                        />
                      </Grid>

                      <Grid size={6}>
                        <TextField
                          variant="outlined"
                          label="Lastname"
                          type="text"
                          name="lastname"
                          value={attendee.lastname}
                          error={formError.attendees[index].lastname.error}
                          helperText={formError.attendees[index].lastname.message}
                          onChange={event =>
                            updateAttendeeData(event.target.value, 'lastname', index)
                          }
                          required
                          fullWidth
                        />
                      </Grid>
                    </Grid>
                  ))}
                </Grid>
              ) : null}

              <Grid size={12}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Typography variant="body1">{`Ticket Price: ${ticket.price}`}</Typography>

                  <Box sx={{display: 'flex', alignItems: 'center'}}>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        mr: 1,
                      }}>
                      <Typography variant="body2">Total Cost</Typography>
                      <Typography variant="body2">
                        {`Rs ${formData.totalCost}`}
                      </Typography>
                    </Box>

                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={clientSecret !== null}>
                      book event
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {clientSecret !== null ? <StripeCheckout clientSecret={clientSecret} /> : null}
        </Paper>
      </Container>
    </>
  );
};

const EventBooking = () => {
  let {eventId} = useParams();
  const [eventTicketList, setEventTicketList] = useState<TicketType[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (eventId && eventTicketList === null) {
      getEventTicketList(eventId);
    }
  }, []);

  const getEventTicketList = async (eventId: string) => {
    try {
      setIsLoading(true);
      const response = await EventService.getEventTicketList(Number(eventId));

      if (response.status === 200) {
        setIsLoading(false);
        setEventTicketList(response.data);
      }
    } catch (error: any) {
      setIsLoading(false);
      if (error.response && error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('An error occurred while loading form');
    }
  };

  return (
    <>
      <Container>
        <Box>
          <Typography variant="h4" gutterBottom>
            Event Booking
          </Typography>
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

      {eventTicketList !== null ? <BookingForm ticketList={eventTicketList} /> : null}
    </>
  );
};

export default EventBooking;
