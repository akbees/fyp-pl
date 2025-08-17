import axios from 'axios';
import {API_BASE_URL} from '../env';
import AsyncStorage from '@react-native-async-storage/async-storage';

// timeout in if no response in 30 seconds (in milliseconds: 30000)
const requestTimeout = 60000;

const EventService = {
  getEventList: async (): Promise<any> => {
    return await axios.get(API_BASE_URL + '/event', {
      timeout: requestTimeout,
    });
  },

  getOrganizerEventList: async (): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-event', {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getEvent: async (id: number): Promise<any> => {
    return await axios.get(`${API_BASE_URL}/event/${id}`, {
      timeout: requestTimeout,
    });
  },

  getEventTicketList: async (eventId: number): Promise<any> => {
    return await axios.get(API_BASE_URL + '/event/ticket/' + eventId, {
      timeout: requestTimeout,
    });
  },

  getTicketByBookingId: async (bookingId: number): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-event/ticket/' + bookingId, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

export default EventService;
