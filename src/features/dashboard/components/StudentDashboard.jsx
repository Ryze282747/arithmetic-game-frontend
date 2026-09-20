import LeaderboardContent from '../../leaderboard/components/LeaderboardContent.jsx';
import Loading from '../../../shared/components/Loading.jsx';
import { Options } from '../constants/optionConfig.js';
import useDashboard from '../hooks/useDashboard.js';
import Option from './Option.jsx';
import Card from './Card.jsx';

import styles from './StudentDashboard.module.css';
import { useState } from 'react';

function StudentDashboard() {
  
  const [difficulty, setDifficulty] = useState("easy");
  
  const handleChange = (e) => {
    setDifficulty(e.target.value);
  }
  
  const { loading, data, error} = useDashboard("student");
  
  if (loading) {
    return <Loading msg="Fetching your data."/>;
  }
  
  return (
    
    <main className={styles.mainContainer}>
      
      <section className={styles.cards}>
        
        <Card icon="ri-timer-line" value={`${data.best_time.toFixed(2)}s`} name="Best time"/>
        
        <Card icon="ri-file-list-3-line" value={data.quiz_taken} name="Quizzes taken"/>
        
        <Card icon="ri-crosshair-2-line" value={`${data.accuracy.toFixed(2)}%`} name="Accuracy"/>
        
        <Card icon="ri-trophy-line" value={data.total_points} name="Total points"/>
        
      </section>
      
      <section className={styles.header}>
        <i className="ri-calculator-line"></i>
        <h3>Start a quiz</h3>
        
        <select value={difficulty} onChange={handleChange}>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </section>
      
      <section className={styles.options}>
        
        {Options.map((option) => {
          return(
            <Option icon={option.icon} name={option.name} key={option.path} description={option.description} path={`${option.path}/${difficulty}`}/>
          );
        })}
        
      </section>
      
      
      <section className={styles.header}>
        <i className="ri-trophy-line"></i>
        <h3>Leaderboard</h3>
      </section>
      
      <LeaderboardContent/>
      
    </main>
    
  );
}

export default StudentDashboard;