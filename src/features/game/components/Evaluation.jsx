import { NavLink } from 'react-router-dom';

import styles from './Evaluation.module.css';

import Donut from './Donut.jsx';
import Card from './Card.jsx';

function Evaluation({evaluation}) {
  
  const correctAns = evaluation.correct_ans;
  const totalQuestions = evaluation.total_questions;
  const totalScore = evaluation.score.toFixed(2);
  const time = `${evaluation.time.toFixed(2)}s`;
  const message = correctAns > 7 ? "Very good!" : "Keep practicing!";
  const percentage = (correctAns / totalQuestions) * 100;
  
  return(
    <main className={styles.mainContainer}>
      
      <section className={styles.header}>
        <h1>{message}</h1>
        <Donut percentage={percentage}/>
      </section>
      
      <section className={styles.cardContainer}>
        
        <p>You got {correctAns} out of {totalQuestions} questions.</p>
        
        <div className={styles.cards}>
          
          <Card icon="ri-trophy-line" value={totalScore} name="Total score"/>
          <Card icon="ri-timer-line" value={time} name="Total time"/>
          <Card icon="ri-crosshair-2-line" value={`${percentage}%`} name="Accuracy"/>
          <Card icon="ri-file-list-3-line" value={totalQuestions} name="Total questions"/>
          
        </div>
        
      </section>
      
      <section className={styles.actions}>
        
        <NavLink to="/dashboard">Back to home.</NavLink>
        
      </section>
      
    </main>
  );
  
}

export default Evaluation;