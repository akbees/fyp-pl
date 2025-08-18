import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
  Button,
} from 'react-native';
import {LoaderContext} from '../../service/LoaderProvider';
import EventService from '../../service/EventService';
import {colors, colorStyles, layoutStyles, textStyles} from '../../style';
import {WebView} from 'react-native-webview';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {AuthContext} from '../../service/AuthProvider';

const LocationDefault = {lat: -20.26444, lng: 57.568343};

type TicketType = {ticketId: number; ticketType: string; price: string; quantity: number};
type EventType = {
  id: string;
  title: string;
  address: string;
  location: {lat: number; lng: number};
  date: string;
  time: string;
  type: string;
  capacity: number;
  tickets: TicketType[];
  banner: string;
  description: string;
};

const ViewEventScreen = ({route, navigation}: any) => {
  const {eventId} = route.params;
  const {switchLoader} = useContext(LoaderContext);
  const {userData} = useContext(AuthContext);
  const [event, setEvent] = useState<EventType | null>(null);
  const [error, setError] = useState<string>('');
  const [tapDisplay, setTabDisplay] = useState<string>('details');
  const [webViewHeight, setWebViewHeight] = useState<number>(500);

  useEffect(() => {
    if (event === null) {
      getEventData(eventId);
    }
  }, []);

  const getEventData = async (eventId: number) => {
    try {
      switchLoader(true);
      const response = await EventService.getEvent(eventId);

      if (response.status === 200) {
        switchLoader(false);
        setEvent(response.data);
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError('failed to load event data');
    }
  };

  const toggleTabDisplay = (value: string) => {
    setTabDisplay(value);
  };

  const htmlWrapper = (htmlContent: string) => {
    return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style> 
          body {
            font-family: Arial;
            padding: 10px;
            background-color: rgb(20, 20, 20);
            color:${colors.primary.light};
            padding:0; margin:0;
            overflow:hidden;
            height:auto;
          }
          img {            
            max-width: 100%;
            height: auto;
            display: block;
          }
        </style>
      </head>
      <body>
        ${htmlContent !== null ? htmlContent : 'no description'}

        <script>
          function sendHeight() {
            const height = document.body.scrollHeight;
            window.ReactNativeWebView.postMessage(String(height));
          }

          window.addEventListener("load", sendHeight);

          if (window.ResizeObserver) {
            new ResizeObserver(sendHeight).observe(document.body);
          }
        </script>
      </body>
    </html>
  `;
  };

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            {event && event?.title}
          </Text>
        </View>

        <View style={layoutStyles.row}>
          {error !== '' ? <Text style={styles.errorMessage}>{error}</Text> : null}
        </View>

        <View style={layoutStyles.row}>
          <Image
            style={styles.banner}
            source={{
              uri: event?.banner,
            }}
          />
        </View>

        {event !== null ? (
          <View style={[layoutStyles.row, layoutStyles.boxVCenter]}>
            <TouchableOpacity onPress={() => toggleTabDisplay('details')}>
              <Text style={[styles.tabBtn, styles.firstTabBtn]}>detail</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggleTabDisplay('tickets')}>
              <Text style={styles.tabBtn}>ticket</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => toggleTabDisplay('location')}>
              <Text style={[styles.tabBtn, styles.lastTabBtn]}>Location</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {event && tapDisplay === 'details' ? (
          <View style={[layoutStyles.column, styles.tabContent]}>
            <Text style={[textStyles.title, colorStyles.alternate]}>Details:</Text>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Address:'}</Text>
              <Text style={styles.contentTextValue}>{event.address}</Text>
            </View>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Date:'}</Text>
              <Text style={styles.contentTextValue}>{event.date.slice(0, 10)}</Text>
            </View>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Time:'}</Text>
              <Text style={styles.contentTextValue}>{event.date.slice(11, 16)}</Text>
            </View>

            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Type:'}</Text>
              <Text style={styles.contentTextValue}>{event.type}</Text>
            </View>

            <Text style={[textStyles.title, colorStyles.alternate, {marginTop: 30}]}>
              Description:
            </Text>
            <View style={{flex: 1}}>
              {/* https://github.com/react-native-webview/react-native-webview/blob/HEAD/docs/Reference.md */}
              <WebView
                style={{height: webViewHeight, marginBottom: 50}}
                scalesPageToFit={true}
                scrollEnabled={false}
                originWhitelist={[]}
                source={{html: htmlWrapper(event.description)}}
                javaScriptEnabledAndroid={true}
                onMessage={message => {
                  const newHeight = Number(message.nativeEvent.data);

                  if (!isNaN(newHeight) && newHeight > 0) {
                    setWebViewHeight(newHeight);
                  }
                }}
              />
            </View>
          </View>
        ) : null}

        {tapDisplay === 'tickets' ? (
          <View style={[layoutStyles.column, styles.tabContent]}>
            <View style={[layoutStyles.row, layoutStyles.itemSpaceBetween]}>
              <Text style={[textStyles.title, colorStyles.alternate]}>Tickets:</Text>

              {userData.role === 'ROLE_MEMBER' || userData.role === '' ? (
                <Button
                  title="Book Event"
                  color={colors.primary.main}
                  onPress={() =>
                    navigation.navigate('BookingEvent', {eventId: event?.id})
                  }
                />
              ) : null}
            </View>

            {event && event.tickets.length > 0 ? (
              <FlatList
                data={event.tickets}
                renderItem={({item}) => (
                  <View key={item.ticketId} style={styles.ticketListRow}>
                    <View style={layoutStyles.row}>
                      <Text style={styles.contentDataLabel}>{'Ticket Type: '}</Text>
                      <Text style={styles.contentTextValue}>{item.ticketType}</Text>
                    </View>

                    <View style={layoutStyles.row}>
                      <Text style={styles.contentDataLabel}>{'Price: '}</Text>
                      <Text style={styles.contentTextValue}>{'Rs ' + item.price}</Text>
                    </View>

                    <View style={layoutStyles.row}>
                      <Text style={styles.contentDataLabel}>{'Quantity: '}</Text>
                      <Text style={styles.contentTextValue}>
                        {item.quantity + ' seats available'}
                      </Text>
                    </View>
                  </View>
                )}
                keyExtractor={item => item.ticketId.toString()}
                scrollEnabled={false} // disable FlatList's scroll
              />
            ) : null}
          </View>
        ) : null}

        {tapDisplay === 'location' ? (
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
              {event !== null ? (
                <Marker
                  coordinate={{
                    latitude: Number(event.location.lat),
                    longitude: Number(event.location.lng),
                  }}
                  title={event.title}
                  description={event.address}
                />
              ) : null}
            </MapView>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191919',
    paddingBottom: 50,
  },
  errorMessage: {
    display: 'flex',
    alignSelf: 'center',
    color: '#fff',
    backgroundColor: 'red',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  banner: {
    width: '100%',
    height: 200,
    marginBottom: 8,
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
  contentDataLabel: {
    width: 100,
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.secondary.main,
  },
  contentTextValue: {
    width: '100%',
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.primary.light,
    textTransform: 'capitalize',
  },
  ticketListRow: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: colors.primary.light,
  },
  mapView: {
    height: 400,
    marginHorizontal: 20,
  },
});

export default ViewEventScreen;
