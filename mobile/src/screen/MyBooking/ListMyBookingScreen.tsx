import React, {useContext, useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, Pressable} from 'react-native';
import {colors, colorStyles, formStyles, layoutStyles, textStyles} from '../../style';
import BookingService from '../../service/BookingService';
import {LoaderContext} from '../../service/LoaderProvider';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MyBookingStackNavParamList} from '../../navigation/MyBookingStackNavigation';

type MyBookingNavProps = NativeStackNavigationProp<MyBookingStackNavParamList>;

type MyBookingType = {
  id: number;
  title: string;
  ticketType: string;
  quantity: number;
  status: string;
  date: string;
};

type MyBookListProps = {
  myBookingList: MyBookingType[];
};

const MyBookingList = ({myBookingList}: MyBookListProps) => {
  const navigation = useNavigation<MyBookingNavProps>();

  const showBooking = (myBookingId: number) => {
    navigation.navigate('ViewMyBooking', {bookingId: myBookingId});
  };

  return (
    <>
      <FlatList
        style={styles.list}
        data={myBookingList}
        renderItem={({item}) => (
          <Pressable onPress={() => showBooking(item.id)}>
            <View key={item.id} style={styles.listRow}>
              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>{'Title: '}</Text>
                <Text style={styles.contentTextValue}>
                  {item.title.length > 30 ? item.title.slice(0, 30) + '...' : item.title}
                </Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>{'Ticket Type: '}</Text>
                <Text style={styles.contentTextValue}>{item.ticketType}</Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>{'Quantity: '}</Text>
                <Text style={styles.contentTextValue}>{item.quantity + ' Ticket'}</Text>
              </View>

              <View style={layoutStyles.row}>
                <Text style={styles.contentDataLabel}>{'Status: '}</Text>
                <Text style={styles.contentTextValue}>{item.status}</Text>
              </View>
            </View>
          </Pressable>
        )}
        keyExtractor={item => item.id.toString()}
      />
    </>
  );
};

const ListMyBookingScreen = () => {
  const [myBookingList, setMyBookingList] = useState<MyBookingType[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {switchLoader} = useContext(LoaderContext);

  useEffect(() => {
    if (myBookingList === null) {
      getMyBookingList();
    }
  }, []);

  const getMyBookingList = async () => {
    try {
      switchLoader(true);
      const response = await BookingService.getMyBookingList();

      if (response.status === 200) {
        switchLoader(false);
        setMyBookingList(response.data);
      }
    } catch (error: any) {
      switchLoader(false);

      if (error.response && error.response.status === 500) {
        setError(error.response.data.message);
        return;
      }

      setError(error.message);
    }
  };

  return (
    <>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            My Booking List
          </Text>
        </View>

        {error !== null ? (
          <View style={[layoutStyles.row, layoutStyles.boxVCenter]}>
            <Text style={formStyles.errorMessage}>{error}</Text>
          </View>
        ) : null}

        {myBookingList !== null ? <MyBookingList myBookingList={myBookingList} /> : null}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  list: {
    marginHorizontal: 20,
  },
  listRow: {
    padding: 12,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderRadius: 5,
    borderColor: colors.primary.light,
    backgroundColor: 'rgba(194, 175, 233, 0.1)',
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
});

export default ListMyBookingScreen;
