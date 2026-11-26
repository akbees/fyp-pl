import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {colors, colorStyles, layoutStyles, textStyles} from '../../style';
import {RouteProp, useRoute} from '@react-navigation/native';
import {MyEventStackNavParamList} from '../../navigation/MyEventStackNavigation';
import MatIcon from 'react-native-vector-icons/MaterialIcons';
import FA from 'react-native-vector-icons/FontAwesome6';

type TicketDetailsRouteProp = RouteProp<MyEventStackNavParamList, 'TicketDetails'>;

const TicketDetail = ({}: any) => {
  const route = useRoute<TicketDetailsRouteProp>();
  const {ticket} = route.params;

  useEffect(() => {
    if (ticket) {
      console.log(ticket);
    }
  }, []);

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            Scanned Ticket Details
          </Text>
        </View>

        <View style={[layoutStyles.column, layoutStyles.boxHCenter]}>
          <MatIcon
            name="check-circle-outline"
            style={[styles.cardIcon, colorStyles.success]}
          />
          <Text style={[textStyles.text1, colorStyles.success]}>Valid Ticket</Text>
        </View>

        <View style={styles.content}>
          <View style={layoutStyles.row}>
            <Text style={styles.contentDataLabel}>{'Ticket Type:'}</Text>
            <Text style={styles.contentTextValue}>{ticket.ticketType}</Text>
          </View>

          <View style={layoutStyles.row}>
            <Text style={styles.contentDataLabel}>{'No of Seats:'}</Text>
            <Text style={styles.contentTextValue}>{ticket.quantity + ' Seats'}</Text>
          </View>

          <View style={layoutStyles.row}>
            <Text style={styles.contentDataLabel}>{'Ticket Price:'}</Text>
            <Text style={styles.contentTextValue}>{`Rs ${ticket.ticketPrice}`}</Text>
          </View>

          <View style={layoutStyles.row}>
            <Text style={styles.contentDataLabel}>{'Total Cost:'}</Text>
            <Text style={styles.contentTextValue}>{`Rs ${ticket.totalCost}`}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={layoutStyles.row}>
            <Text style={styles.contentDataLabel}>{'Ticket Holder:'}</Text>
            <Text style={styles.contentTextValue}>
              <FA name="user" style={styles.icon} />
              {' ' + ticket.ticketHolder}
            </Text>
          </View>

          {ticket.attendees.length > 0 ? (
            <View style={layoutStyles.row}>
              <Text style={styles.contentDataLabel}>{'Other Attendees:'}</Text>

              <View style={[layoutStyles.column]}>
                {ticket.attendees.map((attendee, index) => (
                  <Text key={index} style={styles.contentTextValue}>
                    <FA name="user" style={styles.icon} />
                    {' ' + attendee.firstname + ' ' + attendee.lastname}
                  </Text>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  cardIcon: {
    fontSize: 130,
  },
  content: {
    padding: 5,
    marginVertical: 10,
    marginHorizontal: 25,
    borderRadius: 5,
    backgroundColor: 'rgba(194, 175, 233, 0.1)',
  },
  contentDataLabel: {
    width: 150,
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.secondary.main,
    textTransform: 'capitalize',
  },
  contentTextValue: {
    width: '100%',
    height: 'auto',
    fontSize: 20,
    fontWeight: 400,
    textAlign: 'left',
    color: colors.primary.light,
    textTransform: 'capitalize',
  },
  icon: {
    fontSize: 20,
    color: colors.secondary.main,
  },
});

export default TicketDetail;
