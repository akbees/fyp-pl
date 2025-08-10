import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import EventService from '../../service/EventService';
import {LoaderContext} from '../../service/LoaderProvider';
import {colors, layoutStyles} from '../../style';
import MatIcon from 'react-native-vector-icons/MaterialIcons';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {EventStackNavParamList} from '../../navigation/EventStackNavigation';

type EventType = {
  id: number;
  title: string;
  address: string;
  date: string;
  time: string;
  type: string;
  banner: string;
};

type EventCardPropsType = {
  event: EventType;
  onPressHandler: (eventId: number) => void;
};

const EventCard = ({event, onPressHandler}: EventCardPropsType) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPressHandler(event.id)}>
      <ImageBackground style={styles.bgImage} source={{uri: event.banner}} blurRadius={4}>
        <View style={[layoutStyles.column, styles.cardContent]}>
          <Text style={[styles.contentTitle]}>
            {event.title.length > 35 ? event.title.slice(0, 35) + '...' : event.title}
          </Text>
          <Text style={styles.contentText}>
            <MatIcon name="location-pin" style={styles.cardIcon} />
            {' ' + event.address}
          </Text>

          <View style={layoutStyles.row}>
            <Text style={styles.contentText}>
              <MatIcon name="calendar-month" style={styles.cardIcon} />
              {' ' + event.date.slice(0, 10)}
            </Text>

            <Text style={styles.contentText}>
              <MatIcon name="access-time" style={styles.cardIcon} />
              {' ' + event.date.slice(11, 16)}
            </Text>
          </View>

          <View style={styles.chip}>
            <Text style={styles.chipText}>{event.type}</Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const ListEventScreen = ({navigation}: any) => {
  const {switchLoader} = useContext(LoaderContext);
  const eventNavigator =
    useNavigation<NativeStackNavigationProp<EventStackNavParamList>>();
  const [eventList, setEventList] = useState<EventType[] | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (eventList === null) {
      getEventList();
    }
  }, []);

  const getEventList = async () => {
    try {
      switchLoader(true);
      const response = await EventService.getEventList();

      if (response.status === 200) {
        switchLoader(false);
        setEventList(response.data);
      }
    } catch (error: any) {
      switchLoader(false);
      if (error.status === 500) {
        setError(error.response.data.message);
      }

      setError('failed to load list of event');
    }
  };

  const onCardPressHandler = (eventId: number) => {
    navigation.navigate('ViewEvent', {eventId: eventId});
  };

  return (
    <View style={layoutStyles.container}>
      {error !== '' ? <Text style={styles.errorMessage}>{error}</Text> : null}

      {eventList && eventList.length > 0 ? (
        <FlatList
          style={styles.flatList}
          data={eventList}
          renderItem={({item}) => (
            <EventCard key={item.id} event={item} onPressHandler={onCardPressHandler} />
          )}
          keyExtractor={item => item.id.toString()}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  flatList: {
    flex: 1,
    width: '100%',
  },
  card: {
    width: '100%',
    height: 150,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden', //hide bg image on border radius
  },
  bgImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    objectFit: 'contain',
  },
  cardContent: {
    flex: 1,
  },
  contentTitle: {
    display: 'flex',
    alignSelf: 'flex-start',
    fontSize: 23,
    fontWeight: 'bold',
    backgroundColor: '#121212',
    marginTop: 10,
    marginHorizontal: 20,
    paddingHorizontal: 2,
    color: colors.secondary.light,
  },
  contentText: {
    display: 'flex',
    alignSelf: 'flex-start',
    fontSize: 18,
    backgroundColor: '#121212',
    marginTop: 10,
    marginHorizontal: 20,
    paddingHorizontal: 2,
    color: colors.primary.light,
  },
  cardIcon: {
    fontSize: 14,
  },
  chip: {
    marginTop: 12,
    marginHorizontal: 20,
    alignSelf: 'flex-start',
    backgroundColor: colors.info.main,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
  },
  chipText: {
    color: '#ffffff',
    fontSize: 14,
    textTransform: 'capitalize',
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
});

export default ListEventScreen;
