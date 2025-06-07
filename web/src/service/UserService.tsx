import axios from "axios";
import { useNavigate } from "react-router";

const apiEndPoint = import.meta.env.VITE_API;
export type UserLoginCredential = {
  username: string;
  password: string;
};

export interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

function logout() {
  let navigate = useNavigate();
  localStorage.getItem("jwt_token");
  localStorage.removeItem("jwt_token");
  navigate("login");
}

const UserService = {
  userLogin: async (credential: UserLoginCredential): Promise<any> => {
    return await axios.post(apiEndPoint + "/login_check", credential);
  },

  getAllUsers: async (): Promise<User[]> => {
    return await axios.get(apiEndPoint);
  },

  getUserById: async (id: number): Promise<User> => {
    return await axios.get(`${apiEndPoint}/${id}`);
  },

  createUser: async (userData: Omit<User, "id">): Promise<User> => {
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
