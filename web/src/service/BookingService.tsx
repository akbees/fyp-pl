import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API;

// timeout in if no response in 60 seconds (in milliseconds: 60000)
const requestTimeout = 60000;

const BookingService = {
  getMyBookingList: async (): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-booking', {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getMyBookingById: async (id: number): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-booking/' + id, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  bookEvent: async (data: object): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.post(API_BASE_URL + '/book/create', data, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

export default BookingService;
