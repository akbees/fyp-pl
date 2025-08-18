import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
  TextInput,
  Pressable,
} from 'react-native';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {EventStackNavParamList} from '../../navigation/EventStackNavigation';
import {Dropdown} from 'react-native-element-dropdown';
import * as YupFormValidator from 'yup';
import {LoaderContext} from '../../service/LoaderProvider';
import BookingService from '../../service/BookingService';
import EventService from '../../service/EventService';
import CustomAlert, {AlertMode, CustomAlertProps} from '../../component/CustomAlert';
import {StripeProvider, useStripe} from '@stripe/stripe-react-native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {BottomTabNavParamList} from '../../navigation/BottomTabNavigation';
import {STRIPE_PUBLISHABLE_KEY} from '../../env';

type BookingEventRouteProp = RouteProp<EventStackNavParamList, 'BookingEvent'>;

const AlertDefaultProps = {
  isVisible: false,
  mode: AlertMode.WARNING,
  title: '',
  message: '',
};

type AttendeeType = {firstname: string; lastname: string};

type FormDataType = {
  ticketId: number;
  quantity: number;
  totalCost: number;
  attendees: AttendeeType[] | [];
};

type TicketType = {
  id: number;
  eventId: number;
  ticketType: string;
  price: number;
  quantity: number;
};

type AttendeeErrorType = {
  firstname: {error: boolean; message: string};
  lastname: {error: boolean; message: string};
};

type FormErrorType = {
  ticketId: {error: boolean; message: string};
  quantity: {error: boolean; message: string};
  totalCost: {error: boolean; message: string};
  attendees: AttendeeErrorType[];
  form: {error: boolean; message: string};
};

const FormDataDefault = {
  ticketId: 0,
  quantity: 0,
  totalCost: 0,
  attendees: [],
};

const TicketTypeDefault = {
  id: 0,
  eventId: 0,
  ticketType: '',
  price: 0,
  quantity: 0,
};

const FormErrorDefault = {
  ticketId: {error: false, message: ''},
  quantity: {error: false, message: ''},
  totalCost: {error: false, message: ''},
  attendees: [],
  form: {error: false, message: ''},
};

const BookingEventScreen = () => {
  const route = useRoute<BookingEventRouteProp>();
  const {eventId} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const myBookingNavigator =
    useNavigation<BottomTabNavigationProp<BottomTabNavParamList>>();
  const [ticketList, setTicketList] = useState<TicketType[] | null>(null);
  const [ticket, setTicket] = useState<TicketType>(TicketTypeDefault);
  const [formData, setFormData] = useState<FormDataType>(FormDataDefault);
  const [formError, setFormError] = useState<FormErrorType>(FormErrorDefault);
  const [reqError, setReqError] = useState<String>('');
  const [alertProps, setAlertProps] = useState<CustomAlertProps>(AlertDefaultProps);
  const {initPaymentSheet, presentPaymentSheet} = useStripe();

  useEffect(() => {
    if (eventId && ticketList === null) {
      getEventTicketList(eventId);
    }
  }, []);

  const getEventTicketList = async (eventId: number) => {
    try {
      switchLoader(true);
      const response = await EventService.getEventTicketList(Number(eventId));

      if (response.status === 200) {
        switchLoader(false);
        setTicketList(response.data);
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.response && error.response.status === 500) {
        setReqError(error.response.data.message);
        return;
      }

      setReqError('An error occurred while loading form');
    }
  };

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
        }),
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
    if (ticketList !== null) {
      const ticketIndex = ticketList.findIndex(ticket => ticket.id === value);

      setTicket({
        ...ticketList[ticketIndex],
        quantity: ticketList[ticketIndex].quantity,
      });
      setFormData(prev => ({...prev, ticketId: value, quantity: 0}));
    }
  };

  const setQuantity = (value: number) => {
    const totalCost = ticket.price * value;
    const noOfAttendee = value - 1; // exclude member as other attendees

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

  const initializePaymentSheet = async (clientSecret: string) => {
    // renaming error to initError to avoid variable conflict
    // with presentPaymentSheet returned error
    const {error: initError} = await initPaymentSheet({
      merchantDisplayName: 'FYP-PL',
      paymentIntentClientSecret: clientSecret,
    });

    if (initError) {
      setAlertProps({
        isVisible: true,
        mode: AlertMode.ERROR,
        title: 'Payment Init Error Alert',
        message: initError.message,
      });
      return;
    }

    const {error} = await presentPaymentSheet();

    if (error) {
      setAlertProps({
        isVisible: true,
        mode: AlertMode.ERROR,
        title: 'PaymentSheet Error Alert',
        message: error.message,
      });
      return;
    }

    if (!error) {
      setAlertProps({
        isVisible: true,
        mode: AlertMode.SUCCESS,
        title: 'Payment Success Alert',
        message: 'Payment completed Successfully',
      });
      return;
    }
  };

  const bookingHandler = async () => {
    try {
      const validData = await validateForm();
      if (validData === undefined) {
        return;
      }

      switchLoader(true);
      const response = await BookingService.bookEvent(validData);

      if (response.status === 200) {
        switchLoader(false);
        initializePaymentSheet(response.data.paymentIntent.client_secret);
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
    }
  };

  const closeAlert = () => {
    if (alertProps.mode !== AlertMode.SUCCESS) {
      setAlertProps({
        isVisible: false,
        mode: AlertMode.INFO,
        title: '',
        message: '',
      });
      return;
    }

    if (alertProps.mode === AlertMode.SUCCESS) {
      // navigate to my booking list if success
      myBookingNavigator.navigate('MyBooking');
      return;
    }
  };

  return (
    <StripeProvider publishableKey={STRIPE_PUBLISHABLE_KEY}>
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <View style={layoutStyles.container}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            Booking Event
          </Text>

          {reqError !== '' ? (
            <View style={[layoutStyles.row, layoutStyles.boxHCenter]}>
              <Text style={[textStyles.text1, formStyles.errorMessage]}>{reqError}</Text>
            </View>
          ) : null}

          {formError.form.error ? (
            <View style={[layoutStyles.column, layoutStyles.boxHCenter]}>
              <Text
                style={[textStyles.text1, formStyles.formMessage, colorStyles.errorBg]}>
                {formError.form.message}
              </Text>
            </View>
          ) : null}

          {ticketList !== null ? (
            <View style={(layoutStyles.column, styles.bookForm)}>
              <View style={formStyles.row}>
                <Text style={[textStyles.text1, colorStyles.primary]}>Ticket Type</Text>

                <Dropdown
                  // https://github.com/hoaphantn7604/react-native-element-dropdown?tab=readme-ov-file
                  data={ticketList}
                  labelField="ticketType" // data props to be display on list
                  valueField="id" // data props to be use as option value
                  placeholder="Select Ticket Type"
                  value={formData.ticketId}
                  onChange={item => changeTicketHandler(item.id)}
                  style={styles.dropdown}
                  maxHeight={300}
                  backgroundColor="rgba(0,0,0,0)"
                  iconStyle={styles.iconStyle}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  containerStyle={styles.dropList}
                  itemContainerStyle={styles.dropListItem}
                  itemTextStyle={styles.dropItemText}
                  activeColor="rgba(70, 70, 70, 1)"
                />
                {formError.ticketId.error ? (
                  <Text style={formStyles.errorMessage}>
                    {formError.ticketId.message}
                  </Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Text style={[textStyles.text1, colorStyles.primary]}>
                  {`Capacity : ${ticket.quantity - formData.quantity} available seats`}
                </Text>
              </View>

              <View style={formStyles.row}>
                <Text style={[textStyles.text1, colorStyles.primary]}>Quantity</Text>

                <View style={[layoutStyles.row, layoutStyles.boxVLeft]}>
                  <Pressable
                    disabled={formData.quantity === 0}
                    onPress={() => setQuantity(formData.quantity - 1)}>
                    <Text
                      style={[
                        styles.tabBtn,
                        styles.firstTabBtn,
                        formData.quantity === 0
                          ? colorStyles.alternateBg
                          : colorStyles.infoBg,
                      ]}>
                      {'-'}
                    </Text>
                  </Pressable>

                  <Pressable>
                    <Text
                      style={[styles.tabBtn, textStyles.text1, colorStyles.alternateBg]}>
                      {formData.quantity}
                    </Text>
                  </Pressable>

                  <Pressable
                    disabled={formData.quantity === ticket.quantity}
                    onPress={() => setQuantity(formData.quantity + 1)}>
                    <Text
                      style={[
                        styles.tabBtn,
                        styles.lastTabBtn,
                        formData.quantity === ticket.quantity
                          ? colorStyles.alternateBg
                          : colorStyles.infoBg,
                      ]}>
                      {'+'}
                    </Text>
                  </Pressable>
                </View>

                {formError.quantity.error ? (
                  <Text style={formStyles.errorMessage}>
                    {formError.quantity.message}
                  </Text>
                ) : null}
              </View>

              {formData.attendees.length > 0 ? (
                <View style={formStyles.row}>
                  <Text
                    style={[textStyles.text1, colorStyles.primary, {marginBottom: 10}]}>
                    Other Attendees:
                  </Text>

                  {formData.attendees?.map((attendee, index) => (
                    <View key={index} style={[layoutStyles.column, styles.attendeeRow]}>
                      <View style={styles.textInput}>
                        <TextInput
                          style={[
                            formError.attendees[index].firstname.error
                              ? formStyles.inputError
                              : formStyles.input,
                          ]}
                          placeholder="Firstname"
                          keyboardType="default"
                          value={attendee.firstname}
                          onChangeText={newText =>
                            updateAttendeeData(newText, 'firstname', index)
                          }
                        />

                        {formError.attendees[index].firstname.error ? (
                          <Text style={formStyles.errorMessage}>
                            {formError.attendees[index].firstname.message}
                          </Text>
                        ) : null}
                      </View>

                      <View style={styles.textInput}>
                        <TextInput
                          style={[
                            styles.textInput,
                            formError.attendees[index].lastname.error
                              ? formStyles.inputError
                              : formStyles.input,
                          ]}
                          placeholder="Lastname"
                          keyboardType="default"
                          value={attendee.lastname}
                          onChangeText={newText =>
                            updateAttendeeData(newText, 'lastname', index)
                          }
                        />

                        {formError.attendees[index].lastname.error ? (
                          <Text style={formStyles.errorMessage}>
                            {formError.attendees[index].lastname.message}
                          </Text>
                        ) : null}
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}

              <View style={formStyles.row}>
                <Text style={[textStyles.text1, colorStyles.primary]}>
                  {`Ticket Price : Rs ${ticket.price}`}
                </Text>
              </View>

              <View style={formStyles.row}>
                <Text style={[textStyles.text1, colorStyles.primary]}>
                  {`Total Cost : Rs ${formData.totalCost}`}
                </Text>

                {formError.totalCost.error ? (
                  <Text style={formStyles.formMessage}>
                    {formError.totalCost.message}
                  </Text>
                ) : null}
              </View>

              <View style={formStyles.row}>
                <Button
                  title="Book Event"
                  color={colors.primary.main}
                  onPress={bookingHandler}
                />
              </View>
            </View>
          ) : null}
        </View>

        <CustomAlert
          isVisible={alertProps.isVisible}
          mode={alertProps.mode}
          title={alertProps.title}
          message={alertProps.message}
          closeAlert={() => closeAlert()}
        />
      </ScrollView>
    </StripeProvider>
  );
};

const styles = StyleSheet.create({
  bookForm: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  paymentForm: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  container: {
    backgroundColor: 'red',
    padding: 16,
  },
  dropdown: {
    fontSize: 18,
    padding: 10,
    height: 50,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.primary.main,
    backgroundColor: 'rgb(20, 20, 20)',
  },
  dropList: {
    backgroundColor: 'rgb(20, 20, 20)',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.primary.main,
  },
  dropListItem: {
    backgroundColor: 'rgb(20,20,20)',
    borderRadius: 5,
  },
  dropItemText: {
    color: colors.primary.light,
    fontSize: 18,
  },
  placeholderStyle: {
    fontSize: 18,
    color: colors.primary.light,
  },
  selectedTextStyle: {
    fontSize: 18,
    color: colors.primary.light,
  },
  iconStyle: {
    width: 30,
    height: 30,
  },
  tabBtn: {
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    paddingHorizontal: 15,
    paddingVertical: 5,
    margin: 1,
  },
  firstTabBtn: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  lastTabBtn: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  textInput: {
    padding: 10,
  },
  attendeeRow: {
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: 'rgba(194, 175, 233, 0.1)',
  },
});

export default BookingEventScreen;
