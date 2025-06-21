import axios from 'axios';

const apiEndPoint = 'http://192.168.100.34:8000';

export type UserLoginCredential = {
  username: string;
  password: string;
};

export interface User {
  id?: number;
  firstname: string;
  lastname: string;
  email: string;
  mobileNo: string;
  role: number;
}

const UserService = {
  userLogin: async (credential: UserLoginCredential): Promise<any> => {
    return await axios.post(apiEndPoint + '/login_check', credential, {timeout: 30000});
  },

  getAllUsers: async (): Promise<User[]> => {
    return await axios.get(apiEndPoint);
  },

  getUserById: async (id: number): Promise<User> => {
    return await axios.get(`${apiEndPoint}/${id}`);
  },

  createUser: async (userData: Omit<User, 'id'>): Promise<User> => {
    return await axios.post(apiEndPoint, userData);
  },

  updateUser: async (id: number, updatedData: Partial<User>): Promise<User> => {
    return await axios.put(`${apiEndPoint}/${id}`, updatedData);
  },

  deleteUser: async (id: number): Promise<any> => {
    return await axios.delete(`${apiEndPoint}/${id}`);
  },
};

export default UserService;
