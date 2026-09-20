import useLeaderboard from '../hooks/useLeaderboard.js';
import LeaderboardItem from './LeaderboardItem.jsx';
import Loading from './Loading.jsx';

import styles from './LeaderboardContent.module.css'

function LeaderboardContent() {
  
  const { loading, error, data } = useLeaderboard();
  
  if (loading) {
    return <Loading/>;
  }
  
  return(
    
    <div className={styles.leaderboard}>
      
      {data.map((item, index) => {
        return <LeaderboardItem name={item.name} points={item.points} place={index + 1} key={item.name}/>;
      })}
      
    </div>
    
  );
}

export default LeaderboardContent;