import React from 'react';
import {View, Text, StyleSheet, Button, ScrollView} from 'react-native';
import {colors, colorStyles, layoutStyles, textStyles} from '../style';

const AboutUsScreen = ({navigation}: any) => {
  return (
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={layoutStyles.container}>
        <View style={layoutStyles.row}>
          <Text style={[textStyles.title, colorStyles.secondary, {marginLeft: 24}]}>
            About Us
          </Text>
        </View>

        <View
          style={[layoutStyles.column, layoutStyles.boxHLeft, {marginHorizontal: 25}]}>
          <Text style={[styles.paragraph, styles.heading]}>
            Your Gateway to Entertainment in Mauritius
          </Text>

          <Text style={styles.paragraph}>
            Mauritius is known for its vibrant culture, diversity, and love for music,
            art, and performance. From electrifying concerts and musical nights to
            captivating theatre performances, traditional drama, and cultural showcases,
            our island is alive with events that bring people together. At Program Locale,
            we believe that these experiences should be easy to discover and simple to
            enjoy.
          </Text>

          <Text style={styles.paragraph}>
            Our app was created with a clear vision: to connect people with the events
            they love. Too often, finding out what's happening nearby can feel scattered
            and complicated. With Program Locale, we bring everything together in one
            platform - where you can explore upcoming events, book your tickets instantly,
            and enjoy peace of mind knowing your entry is secured.
          </Text>

          <Text style={[styles.paragraph, styles.heading]}>What We Offer</Text>

          <Text style={styles.paragraph}>
            Concerts & Musical Events: From international stars to local talents, discover
            the rhythm of Mauritius. Theatre & Drama: Experience the magic of live
            storytelling, comedy, and cultural plays. Cultural & Community Events: Stay
            connected with the heart of Mauritian traditions and modern celebrations. Easy
            Booking: Secure your spot with just a few taps, no queues, no hassle. Digital
            Tickets: Carry your bookings with you, safe and eco-friendly.
          </Text>

          <Text style={[styles.paragraph, styles.heading]}>Our Mission</Text>

          <Text style={styles.paragraph}>
            We are more than just a booking app. Our mission is to celebrate the spirit of
            togetherness and creativity in Mauritius. Every event is an opportunity to
            create memories, connect with people, and support the talents that make our
            island unique.
          </Text>

          <Text style={[styles.paragraph, styles.heading]}>
            Why Choose Program Locale?
          </Text>

          <Text style={styles.paragraph}>
            Local platform designed especially for Mauritian audiences. Secure and
            seamless booking experience. A growing hub for event organizers and attendees.
            Dedicated to promoting arts, culture, and entertainment.
          </Text>

          <Text style={styles.paragraph}>
            At Program Locale, we believe that events aren't just shows - they are moments
            that stay with you. Whether it's the energy of a live concert, the laughter
            from a play, or the joy of discovering new artists, these experiences enrich
            our lives and strengthen our communities.
          </Text>

          <Text style={[styles.paragraph, colorStyles.secondary, {marginBottom: 30}]}>
            Discover. Book. Experience Mauritius with Program Locale.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191919',
  },
  paragraph: {
    color: colors.primary.light,
    fontSize: 20,
    textAlign: 'justify',
    marginBottom: 10,
  },
  heading: {
    marginTop: 20,
    fontSize: 23,
    color: colors.secondary.main,
    textAlign: 'left',
  },
});

export default AboutUsScreen;
