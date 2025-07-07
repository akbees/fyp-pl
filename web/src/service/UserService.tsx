import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API;

// timeout in if no response in 30 seconds (in milliseconds: 30000)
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

  validateOTP: async (data: {email: string; otp: string}): Promise<any> => {
    return await axios.post(API_BASE_URL + '/auth/otp/verify', data, {
      timeout: requestTimeout,
    });
  },

  resetPassword: async (data: {
    email: string;
    otp: string;
    password: string;
  }): Promise<any> => {
    return await axios.post(API_BASE_URL + '/auth/reset_password', data, {
      timeout: requestTimeout,
    });
  },

  getAllUsers: async (): Promise<User[]> => {
    return await axios.get(API_BASE_URL, {timeout: requestTimeout});
  },

  getUserById: async (id: number): Promise<User> => {
    return await axios.get(`${API_BASE_URL}/${id}`, {timeout: requestTimeout});
  },

  registerMember: async (userData: Omit<User, 'id' | 'role'>): Promise<User> => {
    return await axios.post(`${API_BASE_URL}/user/register/member`, userData, {
      timeout: requestTimeout,
    });
  },

  registerOrganizer: async (userData: Omit<User, 'id' | 'role'>): Promise<User> => {
    return await axios.post(`${API_BASE_URL}/user/register/organizer`, userData, {
      timeout: requestTimeout,
    });
  },

  updateUser: async (id: number, updatedData: Partial<User>): Promise<User> => {
    return await axios.put(`${API_BASE_URL}/${id}`, updatedData, {
      timeout: requestTimeout,
    });
  },

  deleteUser: async (id: number): Promise<any> => {
    return await axios.delete(`${API_BASE_URL}/${id}`, {timeout: requestTimeout});
  },
};

export default UserService;
