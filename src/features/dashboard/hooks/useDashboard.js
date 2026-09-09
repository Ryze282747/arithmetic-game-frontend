import { getDashboard } from '../../../api/dashboardApi.js';

import { useState, useEffect } from 'react';

function useDashboard(role) {
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  
  const fetchData = async () => {
    
    setLoading(true);
    
    try {
      const res = await getDashboard(role);
      setData(res.data);
    } catch (e) {
      console.error(e);
      setError(e);
    } finally {
      setLoading(false);
    }
    
  }
  
  useEffect(() => {
    fetchData();
  }, [role]);
  
  return { loading, data, error };
}

export default useDashboard;