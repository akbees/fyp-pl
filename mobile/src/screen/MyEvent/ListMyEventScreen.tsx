import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import {colors, layoutStyles} from '../../style';
import {LoaderContext} from '../../service/LoaderProvider';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MyEventStackNavParamList} from '../../navigation/MyEventStackNavigation';
import EventService from '../../service/EventService';
import MatIcon from 'react-native-vector-icons/MaterialIcons';

type MyEventType = {
  id: number;
  title: string;
  address: string;
  date: string;
  time: string;
  type: string;
  banner: string;
};

type MyEventCardPropsType = {
  myEvent: MyEventType;
  onPressHandler: (eventId: number) => void;
};

const MyEventCard = ({myEvent, onPressHandler}: MyEventCardPropsType) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPressHandler(myEvent.id)}>
      <ImageBackground
        style={styles.bgImage}
        source={{uri: myEvent.banner}}
        blurRadius={4}>
        <View style={[layoutStyles.column, styles.cardContent]}>
          <Text style={[styles.contentTitle]}>{myEvent.title}</Text>
          <Text style={styles.contentText}>
            <MatIcon name="location-pin" style={styles.cardIcon} />
            {' ' + myEvent.address}
          </Text>

          <View style={layoutStyles.row}>
            <Text style={styles.contentText}>
              <MatIcon name="calendar-month" style={styles.cardIcon} />
              {' ' + myEvent.date.slice(0, 10)}
            </Text>

            <Text style={styles.contentText}>
              <MatIcon name="access-time" style={styles.cardIcon} />
              {' ' + myEvent.date.slice(11, 16)}
            </Text>
          </View>

          <View style={styles.chip}>
            <Text style={styles.chipText}>{myEvent.type}</Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const ListMyEventScreen = () => {
  const {switchLoader} = useContext(LoaderContext);
  const navigation = useNavigation<NativeStackNavigationProp<MyEventStackNavParamList>>();
  const [myEventList, setMyEventList] = useState<MyEventType[] | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (myEventList === null) {
      getMyEventList();
    }
  }, []);

  const getMyEventList = async () => {
    try {
      switchLoader(true);
      const response = await EventService.getOrganizerEventList();

      if (response.status === 200) {
        switchLoader(false);
        setMyEventList(response.data);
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
    navigation.navigate('ViewMyEvent', {eventId: eventId});
  };

  return (
    <View style={layoutStyles.container}>
      {error !== '' ? <Text style={styles.errorMessage}>{error}</Text> : null}

      {myEventList && myEventList.length > 0 ? (
        <FlatList
          style={styles.flatList}
          data={myEventList}
          renderItem={({item}) => (
            <MyEventCard
              key={item.id}
              myEvent={item}
              onPressHandler={() => onCardPressHandler(item.id)}
            />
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

export default ListMyEventScreen;
