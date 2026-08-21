import api from './axios.js';

export const getQuestions = (data) => {
  return api.post("/game/quiz", data);
}