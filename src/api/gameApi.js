import api from './axios.js';

export const getQuestions = (data) => {
  return api.post("/game/quiz", data);
}

export const submitAnswers = (data) => {
  return api.post("/game/answers", data);
}