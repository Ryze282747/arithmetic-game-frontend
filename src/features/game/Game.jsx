import Loading from '../../shared/components/Loading.jsx';
import Evaluation from './components/Evaluation.jsx';
import Question from './components/Question.jsx';

import useGame from './hooks/useGame.js';

import { useParams } from 'react-router-dom';
import styles from './Game.module.css';

function Game() {
  
  const { operation, difficulty } = useParams();
  const capitalize = (word) => word[0].toUpperCase() + word.slice(1);
  
  const {
    questionIndex, nextQuestion, running,
    evaluation, questions, loading,
    loadingMsg, error, time
  } = useGame(operation, difficulty);
  
  if (evaluation) {
    return <Evaluation evaluation={evaluation}/>;
  }
  
  if (loading) return <Loading msg={loadingMsg}/>;
  
  if (error) console.error(error); //replace with error component
  
  return(
    
    <main className={styles.mainContainer}>
      
      <section className={styles.header}>
        
        <div className={styles.title}>
          <h3>{capitalize(operation)}</h3>
          <span>{capitalize(difficulty)}</span>
        </div>
        
        <div className={styles.timer}>
          <i className="ri-timer-line"></i>
          <span>{time.toFixed(1)}</span>
          <p>s</p>
        </div>
        
        <progress value={questionIndex} max={questions.length}/>
      </section>
      
      
      { running && (
        <Question question={questions[questionIndex]} nextQuestion={nextQuestion}/> 
      )}
      
    </main>
    
  );
}

export default Game;