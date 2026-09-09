import api from './axios.js';

export const getDashboard = (role) => {
  return api.get(`/dashboard/${role}`);
}