import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API;

// timeout in if no response in 30 seconds (in milliseconds: 30000)
const requestTimeout = 60000;

const AppService = {
  sentMessage: async (data: object): Promise<any> => {
    return await axios.post(API_BASE_URL + '/message', data, {
      timeout: requestTimeout,
    });
  },
};

export default AppService;
