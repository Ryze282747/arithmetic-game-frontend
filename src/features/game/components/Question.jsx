import styles from './Question.module.css';

function Question() {
  return(
    <section className={styles.question}>
      <div className={styles.card}>
        
        <h3>1 + 1 = ?</h3>
        
        <div className={styles.choices}>
          
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>4</button>
          
        </div>
        
      </div>
      
    </section>
  );
}

export default Question;