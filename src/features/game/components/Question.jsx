import styles from './Question.module.css';

function Question({ question, nextQuestion}) {
  
  const choices = [...question.choices];
  
  const handleClick = (e) => {
    const answer = Number(e.currentTarget.value);
    const id = question.question_id;
    
    nextQuestion(id, answer);
  }
  
  return(
    <section className={styles.question}>
      <div className={styles.card}>
        
        <h3>{question.question}</h3>
        
        <div className={styles.choices}>
          
          {choices.map((choice) => (
            <button onClick={handleClick} value={choice} key={choice}>{choice}</button>
          ))}
          
        </div>
        
      </div>
      
    </section>
  );
}

export default Question;