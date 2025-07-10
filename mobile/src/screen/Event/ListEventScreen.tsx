import React from 'react';
import {View, Text, StyleSheet, FlatList, Pressable} from 'react-native';

const ListEventScreen = ({navigation}: any) => {
  const DATA = [
    {
      id: '1',
      title: 'First Event',
    },
    {
      id: '2',
      title: 'Second Event',
    },
    {
      id: '3',
      title: 'Third Event',
    },
  ];

  const event = (prop: {id: string; title: string}) => {
    return (
      <>
        <View>
          <Pressable onPress={() => navigation.navigate('ViewEvent')}>
            <Text style={[styles.title, styles.listItem]}>
              Event {prop.id} - {prop.title}
            </Text>
          </Pressable>
        </View>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Event List Screen</Text>
      <FlatList
        data={DATA}
        renderItem={({item}) => event(item)}
        keyExtractor={item => item.id}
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
    color: '#e1bcf5',
    fontSize: 20,
  },
  title: {
    color: '#e1bcf5',
    fontWeight: '700',
    fontSize: 20,
  },
  listItem: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    marginVertical: 5,
    backgroundColor: '#999966',
  },
});

export default ListEventScreen;
