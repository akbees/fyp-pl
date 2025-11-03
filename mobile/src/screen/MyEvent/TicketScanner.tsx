import React, {useContext, useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Pressable, Button} from 'react-native';
import {
  Camera,
  useCameraDevice,
  useCameraFormat,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';
import {colors, colorStyles, layoutStyles} from '../../style';
import EventService from '../../service/EventService';
import {LoaderContext} from '../../service/LoaderProvider';
import MatIcon from 'react-native-vector-icons/MaterialIcons';

const TicketScanner = ({route, navigation}: any) => {
  const {eventId} = route.params;
  const {switchLoader} = useContext(LoaderContext);

  const {hasPermission, requestPermission} = useCameraPermission();
  const device = useCameraDevice('back');
  const cameraFormat = useCameraFormat(device, [{fps: 30}]);

  const [isCamActive, setIsCamActive] = useState(false);
  const [bookingId, setBookingId] = useState<number>(0);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, []);

  useEffect(() => {
    if (bookingId > 0) {
      setIsCamActive(false);
      getTicketData();
    }
  }, [bookingId]);

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: codes => {
      if (codes[0].value && codes[0].type === 'qr') {
        let qrCodeValue = JSON.parse(codes[0].value);

        if (qrCodeValue.ACCESS_ID) {
          setBookingId(qrCodeValue.ACCESS_ID);
        } else {
          setError('Invalid QR Code');
          setIsCamActive(false);
        }
      }
    },
  });

  const activateScanner = () => {
    setIsCamActive(true);
    setBookingId(0);
    setError('');
  };

  const getTicketData = async () => {
    try {
      switchLoader(true);
      const response = await EventService.getTicketByBookingId(bookingId);

      if (response.status === 200) {
        switchLoader(false);
        if (response.data.eventId === eventId) {
          navigation.navigate('TicketDetails', {ticket: response.data});
        }

        if (response.data.eventId !== eventId) {
          setError('Invalid QR Code');
        }
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.status === 500) {
        setError(error.response.data.message);
      }

      setError('failed to load list of event');
    }
  };

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={layoutStyles.container}>
        {!isCamActive ? (
          <View style={[layoutStyles.column, layoutStyles.boxVCenter, {flex: 1}]}>
            {error !== '' ? (
              <View style={[layoutStyles.column, layoutStyles.boxHCenter]}>
                <MatIcon
                  name="report-gmailerrorred"
                  style={[styles.cardIcon, colorStyles.error]}
                />
                <Text style={styles.errorMessage}>{error}</Text>
              </View>
            ) : null}
            
            <View style={[layoutStyles.row, layoutStyles.boxVCenter]}>
              <Pressable onPress={() => activateScanner()}>
                <Text style={styles.scanBtn}>Scan Ticket</Text>
              </Pressable>
            </View>

          </View>
        ) : null}

        {isCamActive && hasPermission && device !== undefined ? (
          <Camera
            style={styles.camContainer}
            device={device}
            isActive={isCamActive}
            codeScanner={codeScanner}
            format={cameraFormat}
            fps={[10, 20]}
          />
        ) : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  camContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanBtn: {
    fontWeight: 'bold',
    fontSize: 30,
    backgroundColor: colors.secondary.main,
    borderRadius: 8,
    padding: 8,
    margin: 10,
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
  cardIcon: {
    fontSize: 130,
  },
});

export default TicketScanner;
