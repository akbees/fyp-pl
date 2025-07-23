import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API;

// timeout in if no response in 30 seconds (in milliseconds: 30000)
const requestTimeout = 60000;

type TicketType = {id?: string; ticketType: string; price: string; quantity: number};

type MyEventType = {
  id?: number;
  uSerId?: number;
  title: string;
  status?: boolean;
  address: string;
  location: {lat: number; lng: number};
  date: string;
  time: string;
  capacity: number;
  tickets: Array<TicketType>;
  banner: string;
  description: string;
};

const EventService = {
  getEventTypeList: async (): Promise<any> => {
    return await axios.get(API_BASE_URL + '/event/type', {
      timeout: requestTimeout,
    });
  },

  createEvent: async (data: MyEventType): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.post(API_BASE_URL + '/my-event/add', data, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getOrganizerEventList: async (): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/my-event', {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getEvent: async (id: number): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.get(`${API_BASE_URL}/my-event/${id}`, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  updateEvent: async (data: MyEventType): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.post(API_BASE_URL + '/my-event/update', data, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

export default EventService;
