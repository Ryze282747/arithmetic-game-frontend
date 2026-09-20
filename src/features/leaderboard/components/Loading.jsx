import styles from './Loading.module.css';

function Loading() {
  return(
    
    <div className={styles.mainContainer}>
      <h3>Fetching the leaderboard...</h3>
      
      <div className={styles.dots}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      
      <p>Please wait a moment...</p>
      
    </div>
    
  );
}

export default Loading;