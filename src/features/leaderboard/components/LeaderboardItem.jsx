import styles from './LeaderboardItem.module.css';

import useAuth from '../../auth/hooks/useAuth.js';

function LeaderboardItem({name, points, place}) {
  
  const { user } = useAuth();
  
  const inLeaderboard = user?.username == name.toLowerCase();
  
  return(
    
    <div className={`${styles.leaderboardItem} ${inLeaderboard && styles.active}`}>
      
      { place == 1 && <i className={`ri-medal-fill ${styles.rankIcon} ${styles.gold}`}></i> }
      { place == 2 && <i className={`ri-medal-fill ${styles.rankIcon} ${styles.silver}`}></i> }
      { place == 3 && <i className={`ri-medal-fill ${styles.rankIcon} ${styles.bronze}`}></i> }
      { place > 3 && <p className={styles.lowerRankIcon}>#{place}</p> }
      
      <p>{name}</p>
      <span>{points} Points</span>
    </div>
    
  );
}

export default LeaderboardItem;