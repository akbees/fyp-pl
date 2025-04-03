import React from 'react';
import {View, Text, StyleSheet, Button} from 'react-native';
import {useNavigation} from '@react-navigation/native';
// import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
// import {BottomTabNavParamList} from '../navigation/BottomTabNavigation';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MainStackNativeNavParamList} from '../navigation/MainStackNavigation';
import Icon from 'react-native-vector-icons/AntDesign';

// type HomeScreenProps = BottomTabScreenProps<BottomTabNavParamList, 'Home'>;

const HomeScreen = () => {
  const mainNavigation = useNavigation<NativeStackNavigationProp<MainStackNativeNavParamList>>();

  return (
    <View style={styles.container}>
      <Text style={[styles.text, styles.textBold]}>HomeScreen</Text>
      <Text style={styles.text}>Find an Event</Text>
      <Text style={styles.text}>Upcomming Events</Text>
      <Text style={styles.text}>Browse By Category</Text>
      <Text style={styles.text}>Why Choose Program Locale</Text>
      <Text style={styles.text}>Our Partners</Text>
      <Button
        title="Event List"
        color={'#cd90ee'}
        onPress={() => mainNavigation.navigate('Events')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191919',
  },
  text: {
    color: '#EBD3F8',
    fontWeight: '700',
    fontSize: 20,
  },
  textBold: {
    fontWeight: 'bold',
  },
  btn: {
    backgroundColor: '#cd90ee',
  },
});

export default HomeScreen;
