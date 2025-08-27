import {Box, Container, Typography} from '@mui/material';

const AboutUs = () => {
  return (
    <>
      <Container>
        <Box
          sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
          <Typography variant="h3">About Us</Typography>
        </Box>

        <Box>
          <Typography
            variant="body1"
            fontWeight={'bold'}
            color="secondary.main"
            sx={{mb: 2}}>
            Your Gateway to Entertainment in Mauritius
          </Typography>

          <Typography variant="body1" color="primary.light" align="justify" sx={{mb: 2}}>
            Mauritius is known for its vibrant culture, diversity, and love for music,
            art, and performance. From electrifying concerts and musical nights to
            captivating theatre performances, traditional drama, and cultural showcases,
            our island is alive with events that bring people together. At Program Locale,
            we believe that these experiences should be easy to discover and simple to
            enjoy.
          </Typography>

          <Typography variant="body1" color="primary.light" align="justify" sx={{mb: 2}}>
            Our app was created with a clear vision: to connect people with the events
            they love. Too often, finding out what's happening nearby can feel scattered
            and complicated. With Program Locale, we bring everything together in one
            platform - where you can explore upcoming events, book your tickets instantly,
            and enjoy peace of mind knowing your entry is secured.
          </Typography>

          <Typography variant="h5" color="secondary.light" sx={{mt: 3}}>
            What We Offer
          </Typography>

          <Typography variant="body1" color="primary.light" align="justify" sx={{mb: 2}}>
            Concerts & Musical Events: From international stars to local talents, discover
            the rhythm of Mauritius. Theatre & Drama: Experience the magic of live
            storytelling, comedy, and cultural plays. Cultural & Community Events: Stay
            connected with the heart of Mauritian traditions and modern celebrations. Easy
            Booking: Secure your spot with just a few taps, no queues, no hassle. Digital
            Tickets: Carry your bookings with you, safe and eco-friendly.
          </Typography>

          <Typography variant="h5" color="secondary.light" sx={{mt: 3}}>
            Our Mission
          </Typography>

          <Typography variant="body1" color="primary.light" align="justify" sx={{mb: 2}}>
            We are more than just a booking app. Our mission is to celebrate the spirit of
            togetherness and creativity in Mauritius. Every event is an opportunity to
            create memories, connect with people, and support the talents that make our
            island unique.
          </Typography>

          <Typography variant="h5" color="secondary.light" sx={{mt: 3}}>
            Why Choose Program Locale?
          </Typography>

          <Typography variant="body1" color="primary.light" align="justify" sx={{mb: 2}}>
            Local platform designed especially for Mauritian audiences. Secure and
            seamless booking experience. A growing hub for event organizers and attendees.
            Dedicated to promoting arts, culture, and entertainment.
          </Typography>

          <Typography variant="body1" color="primary.light" align="justify" sx={{mb: 2}}>
            At Program Locale, we believe that events aren't just shows - they are moments
            that stay with you. Whether it's the energy of a live concert, the laughter
            from a play, or the joy of discovering new artists, these experiences enrich
            our lives and strengthen our communities.
          </Typography>

          <Typography variant="h6" color="secondary.main" sx={{mb: 2}}>
            Discover. Book. Experience Mauritius with Program Locale.
          </Typography>
        </Box>
      </Container>
    </>
  );
};

export default AboutUs;
