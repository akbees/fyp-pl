import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_BASE_URL } from '../env';

// timeout in if no response in 30 seconds (in milliseconds: 30000)
const requestTimeout = 60000;

type TicketType = {id?: string; ticketType: string; price: string; quantity: number};

type MyBookingType = {
  id?: number;
  uSerId?: number;
  ticketId: number;
  quantity: number;
  totalCost: string;
  status: string;
  ticketType: string;
  ticketPrice: string;
  title: string;
  address: string;
  location: string;
  date: string;
  banner: string;
  qrCode: string;
};

const BookingService = {
  getMyBookingList: async (): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-booking', {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getMyBookingById: async (id: number): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-booking/' + id, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  bookEvent: async (data: object): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.post(API_BASE_URL + '/book/create', data, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

export default BookingService;
