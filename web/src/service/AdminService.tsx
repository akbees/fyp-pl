import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API;

// timeout in if no response in 60 seconds (in milliseconds: 60000)
const requestTimeout = 60000;

const AdminService = {
  getDashboardStats: async (): Promise<any> => {
    const token = localStorage.getItem('jwt_token');
    return await axios.get(API_BASE_URL + '/admin/dashboard', {
      timeout: requestTimeout,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

export default AdminService;
