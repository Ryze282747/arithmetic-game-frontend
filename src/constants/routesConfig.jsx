import Home from "../features/home/Home.jsx";
import Leaderboard from "../features/leaderboard/Leaderboard.jsx";
import Login from "../features/auth/Login.jsx";
import Signup from "../features/auth/Signup.jsx";
import Dashboard from '../features/dashboard/Dashboard.jsx';
import Stats from '../features/stats/Stats.jsx';
import Settings from '../features/settings/Settings.jsx';
import Game from '../features/game/Game.jsx';

export const PublicRoutes = [
  {path: "/", element: <Home/>},
  {path: "/login/:user", element: <Login/>},
  {path: "/login", element: <Login/>},
  {path: "/signup", element: <Signup/>},
];

export const ProtectedRoutes = [
  {path: "/dashboard", element: <Dashboard/>},
  {path: "/stats", element: <Stats/>},
  {path: "/settings", element: <Settings/>},
  {path: "/game/:operation/:difficulty", element: <Game/>},
];