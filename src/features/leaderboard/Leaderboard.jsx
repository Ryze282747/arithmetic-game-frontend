import LeaderboardContent from './components/LeaderboardContent.jsx';
import styles from './Leaderboard.module.css';

function Leaderboard() {
  return(
    
    <div className={styles.mainContainer}>
      
      <div className={styles.header}>
        <i className="ri-trophy-line"></i>
        <h3>Leaderboard</h3>
      </div>
      
      <LeaderboardContent/>
      
    </div>
    
  );
}

export default Leaderboard;