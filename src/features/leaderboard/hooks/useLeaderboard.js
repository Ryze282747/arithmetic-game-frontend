import { getLeaderboard } from '../../../api/leaderboardApi.js';

import { useState, useEffect } from 'react';

function useLeaderboard() {
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  
  const fetchData = async () => {
    
    setLoading(true);
    
    try {
      const res = await getLeaderboard();
      setData(res.data.data);
    } catch (e) {
      console.error(e);
      setError(e);
    } finally {
      setLoading(false);
    }
    
  }
  
  useEffect(() => {
    fetchData()
  }, [])
  
  return { loading, error, data };
  
}

export default useLeaderboard;