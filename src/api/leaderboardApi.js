import api from './axios.js'

export const getLeaderboard = () => {
  return api.get("/leaderboard");
}