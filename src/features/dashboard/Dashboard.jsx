import { Options } from './constants/optionConfig.js';
import { useState } from 'react';

import Loading from '../../shared/components/Loading.jsx';
import StudentDashboard from './components/StudentDashboard.jsx';
import useAuth from '../auth/hooks/useAuth.js';


function Dashboard() {
  
  const [difficulty, setDifficulty] = useState("easy");
  
  const handleChange = (e) => {
    setDifficulty(e.target.value);
  }
  
  const { user } = useAuth();
  
  if (user.role == "student") {
    return <StudentDashboard/>;
  }
  
  return <p>test</p>;
  
}

export default Dashboard;