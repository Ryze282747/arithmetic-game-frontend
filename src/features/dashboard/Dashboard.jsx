import styles from './Dashboard.module.css';
import Card from './components/Card.jsx';
import Option from './components/Option.jsx';
import { Options } from './constants/optionConfig.js';
import { useState } from 'react';

function Dashboard() {
  
  const [difficulty, setDifficulty] = useState("easy");
  
  const handleChange = (e) => {
    setDifficulty(e.target.value);
  }
  
  return (
    
    <main className={styles.mainContainer}>
      
      <section className={styles.cards}>
        
        <Card icon="ri-timer-line" value="26.6s" name="Best time"/>
        
        <Card icon="ri-file-list-3-line" value="16" name="Quizzes taken"/>
        
        <Card icon="ri-crosshair-2-line" value="80%" name="Accuracy"/>
        
        <Card icon="ri-trophy-line" value="2,560" name="Total points"/>
        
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
      
    </main>
    
  );
}

export default Dashboard;