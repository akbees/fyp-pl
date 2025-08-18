import {RouteProp, useRoute} from '@react-navigation/native';
import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import {MyBookingStackNavParamList} from '../../navigation/MyBookingStackNavigation';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import {LoaderContext} from '../../service/LoaderProvider';
import BookingService from '../../service/BookingService';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import FA from 'react-native-vector-icons/FontAwesome6';

const LocationDefault = {lat: -20.26444, lng: 57.568343};

type MyBookingRouteProp = RouteProp<MyBookingStackNavParamList, 'ViewMyBooking'>;

type LocationType = {lat: number; lng: number};
type AttendeeType = {id: number; firstname: string; lastname: string};

type MyBookingType = {
  id: number;
  title: string;
  date: string;
  address: string;
  location: LocationType;
  status: string;
  ticketType: string;
  ticketPrice: string;
  quantity: number;
  totalCost: number;
  qrCode: string;
  attendees: AttendeeType[];
};

const ViewMyBookingScreen = () => {
  const route = useRoute<MyBookingRouteProp>();
  const {bookingId} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const [error, setError] = useState<string | null>('');
  const [myBooking, setMyBooking] = useState<MyBookingType | null>(null);
  const [tabDisplay, setTabDisplay] = useState<string>('ticket');

  useEffect(() => {
    if (myBooking === null) {
      getMyBooking();
    }
  }, []);

  const getMyBooking = async () => {
    try {
      switchLoader(true);
      const response = await BookingService.getMyBookingById(Number(bookingId));

      if (response.status === 200) {
        switchLoader(false);
        setMyBooking(response.data);
      }
    } catch (error: any) {
      switchLoader(false);

      if (error.response && error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('internal error occurred');
    }
  };

  const toggleTabDisplay = (value: string) => {
    setTabDisplay(value);
  };

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            My Booking Details
          </Text>
        </View>

        {error !== null ? (
          <View style={[layoutStyles.column, layoutStyles.boxHCenter]}>
            <Text style={formStyles.errorMessage}>{error}</Text>
          </View>
        ) : null}

        {myBooking !== null ? (
          <View style={layoutStyles.column}>
            <View style={styles.content}>
              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>Title:</Text>
                <Text style={styles.contentTextValue}>{myBooking.title}</Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>Address:</Text>
                <Text style={styles.contentTextValue}>{myBooking.address}</Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>Date:</Text>
                <Text style={styles.contentTextValue}>{myBooking.date.slice(0, 10)}</Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>Time:</Text>
                <Text style={styles.contentTextValue}>
                  {myBooking.date.slice(11, 16)}
                </Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>Status:</Text>
                <Text style={styles.contentTextValue}>{myBooking.status}</Text>
              </View>
            </View>

            <View style={[layoutStyles.row, layoutStyles.boxVCenter, {marginTop: 10}]}>
              <TouchableOpacity onPress={() => toggleTabDisplay('ticket')}>
                <Text style={[styles.tabBtn, styles.firstTabBtn]}>ticket</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => toggleTabDisplay('qrCode')}>
                <Text style={styles.tabBtn}>qr code</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => toggleTabDisplay('location')}>
                <Text style={[styles.tabBtn, styles.lastTabBtn]}>Location</Text>
              </TouchableOpacity>
            </View>

            {tabDisplay === 'ticket' ? (
              <View style={[layoutStyles.column, styles.tabContent]}>
                <Text style={[textStyles.title, colorStyles.alternate, {marginTop: 25}]}>
                  Ticket Details:
                </Text>
                <View style={[layoutStyles.column, {marginHorizontal: 20}]}>
                  <View style={layoutStyles.row}>
                    <Text style={styles.contentDataLabel}>Ticket Type:</Text>
                    <Text style={styles.contentTextValue}>{myBooking.ticketType}</Text>
                  </View>

                  <View style={layoutStyles.row}>
                    <Text style={styles.contentDataLabel}>Ticket Price:</Text>
                    <Text
                      style={
                        styles.contentTextValue
                      }>{`Rs ${myBooking.ticketPrice}`}</Text>
                  </View>

                  <View style={layoutStyles.row}>
                    <Text style={styles.contentDataLabel}>Quantity:</Text>
                    <Text
                      style={
                        styles.contentTextValue
                      }>{`${myBooking.quantity} ticket`}</Text>
                  </View>

                  <View style={layoutStyles.row}>
                    <Text style={styles.contentDataLabel}>Total Cost:</Text>
                    <Text
                      style={styles.contentTextValue}>{`Rs ${myBooking.totalCost}`}</Text>
                  </View>
                </View>

                <Text style={[textStyles.title, colorStyles.alternate, {marginTop: 25}]}>
                  Other Attendees:
                </Text>
                {myBooking.attendees.length === 0 ? (
                  <Text style={[textStyles.text1, colorStyles.info]}>
                    This booking has no other attendee
                  </Text>
                ) : null}

                {myBooking.attendees.length > 0 ? (
                  <FlatList
                    data={myBooking.attendees}
                    renderItem={({item, index}) => (
                      <View
                        key={index}
                        style={[layoutStyles.row, {marginHorizontal: 20}]}>
                        <Text
                          style={[
                            textStyles.text2,
                            colorStyles.primary,
                            {textTransform: 'capitalize'},
                          ]}>
                          <FA name="user" style={styles.icon} />
                          {` ${item.firstname} ${item.lastname}`}
                        </Text>
                      </View>
                    )}
                    keyExtractor={item => item.id.toString()}
                    scrollEnabled={false} // disable FlatList's scroll
                  />
                ) : null}
              </View>
            ) : null}

            {tabDisplay === 'qrCode' ? (
              <View style={[layoutStyles.column, styles.tabContent]}>
                <Text style={[textStyles.title, colorStyles.alternate]}>Qr Code:</Text>

                <View style={[layoutStyles.row, layoutStyles.boxVCenter]}>
                  <Image
                    style={styles.qrCode}
                    source={{
                      uri: myBooking.qrCode,
                    }}
                  />
                </View>
              </View>
            ) : null}

            {tabDisplay === 'location' ? (
              <View style={[layoutStyles.column, styles.tabContent]}>
                <Text style={[textStyles.title, colorStyles.alternate]}>Location:</Text>

                <MapView
                  style={styles.mapView}
                  provider={PROVIDER_GOOGLE}
                  region={{
                    latitude: LocationDefault.lat,
                    longitude: LocationDefault.lng,
                    // zoom by 0.7
                    latitudeDelta: 0.7,
                    longitudeDelta: 0.7,
                  }}>
                  <Marker
                    coordinate={{
                      latitude: Number(myBooking.location.lat),
                      longitude: Number(myBooking.location.lng),
                    }}
                    title={myBooking.title}
                    description={myBooking.address}
                  />
                </MapView>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    marginHorizontal: 20,
  },
  contentDataLabel: {
    width: 100,
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.secondary.main,
  },
  contentTextValue: {
    width: '80%',
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.primary.light,
    textTransform: 'capitalize',
  },
  tabBtn: {
    fontSize: 20,
    textTransform: 'capitalize',
    backgroundColor: colors.secondary.main,
    paddingHorizontal: 8,
    paddingVertical: 3,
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
  tabContent: {
    marginHorizontal: 20,
  },
  qrCode: {
    width: 300,
    height: 300,
    borderRadius: 5,
  },
  mapView: {
    height: 450,
    marginHorizontal: 20,
  },
  icon: {
    fontSize: 20,
    color: colors.secondary.main,
  },
});

export default ViewMyBookingScreen;
