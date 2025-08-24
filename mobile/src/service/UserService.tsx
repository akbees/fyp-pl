import axios from 'axios';
import {API_BASE_URL} from '../env';
import AsyncStorage from '@react-native-async-storage/async-storage';

// timeout in if no response in 60 seconds (in milliseconds: 30000)
const requestTimeout = 60000;
export type UserLoginCredential = {
  username: string;
  password: string;
};

export interface User {
  id?: number;
  firstname: string;
  lastname: string;
  mobileNo: string;
  email: string;
  password: string;
  role: number;
}

const UserService = {
  userLogin: async (credential: UserLoginCredential): Promise<any> => {
    return await axios.post(API_BASE_URL + '/login_check', credential, {
      timeout: requestTimeout,
    });
  },

  sentOTP: async (data: {email: string}): Promise<any> => {
    return await axios.post(API_BASE_URL + '/auth/otp', data, {timeout: requestTimeout});
  },

  checkOTP: async (data: {email: string; otp: string}): Promise<any> => {
    return await axios.post(API_BASE_URL + '/auth/otp/verify', data, {
      timeout: requestTimeout,
    });
  },

  resetPassword: async (data: object): Promise<any> => {
    return await axios.post(API_BASE_URL + '/auth/reset_password', data, {
      timeout: requestTimeout,
    });
  },

  getUserData: async (): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.get(`${API_BASE_URL}/user/current`, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  getAllUsers: async (): Promise<User[]> => {
    return await axios.get(API_BASE_URL + '/user', {
      timeout: requestTimeout,
    });
  },

  getUserById: async (id: number): Promise<User> => {
    return await axios.get(API_BASE_URL + '/user/' + id, {
      timeout: requestTimeout,
    });
  },

  registerMember: async (userData: Omit<User, 'id' | 'role'>): Promise<any> => {
    return await axios.post(`${API_BASE_URL}/user/register/member`, userData, {
      timeout: requestTimeout,
    });
  },

  registerOrganizer: async (userData: Omit<User, 'id' | 'role'>): Promise<any> => {
    return await axios.post(`${API_BASE_URL}/user/register/organizer`, userData, {
      timeout: requestTimeout,
    });
  },

  updateUser: async (updatedData: Partial<User>): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.post(`${API_BASE_URL}/user/edit`, updatedData, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  deleteUserReq: async (id: number): Promise<any> => {
    const token = await AsyncStorage.getItem('jwt_token');
    return await axios.get(`${API_BASE_URL}/user/deactivate/${id}`, {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

export default UserService;
