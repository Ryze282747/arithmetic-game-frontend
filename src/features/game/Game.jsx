import Loading from '../../shared/components/Loading.jsx';
import useQuestion from './hooks/useQuestion.js';
import Question from './components/Question.jsx';
import { useParams } from 'react-router-dom';
import styles from './Game.module.css';

function Game() {
  
  const { operation, difficulty } = useParams();
  const capitalize = (word) => word[0].toUpperCase() + word.slice(1);
  
  const { loading, questions, error } = useQuestion(operation, difficulty);
  
  if (loading) return <Loading msg="Get ready to blitz!"/>;
  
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
          <span>26</span>
          <p>s</p>
        </div>
        
      </section>
      
      <Question/>
      
    </main>
    
  );
}

export default Game;