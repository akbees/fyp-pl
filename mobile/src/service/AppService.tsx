import axios from 'axios';
import {API_BASE_URL} from '../env';
import AsyncStorage from '@react-native-async-storage/async-storage';

// timeout in if no response in 60 seconds (in milliseconds: 60000)
const requestTimeout = 60000;

const AppService = {
  sentMessage: async (data: object): Promise<any> => {
    return await axios.post(API_BASE_URL + '/message', data, {
      timeout: requestTimeout,
    });
  },
};

export default AppService;
