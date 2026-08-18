import api from './axios.js';

export const login = (data) => {
  return api.post("/auth/login", data);
};

export const signup = (data) => {
  return api.post("/auth/signup", data);
};

export const logout = () => {
  return api.post("/auth/logout");
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
}