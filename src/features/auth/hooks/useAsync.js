import { useState } from 'react';

function useAsync(asyncFunction) {
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const execute = async (...args) => {
    
    setError(null);
    setLoading(true);
    
    try {
      const res = await asyncFunction(...args);
      return res;
    } catch (e) {
      setError(e.response?.data?.msg)
      throw e;
    } finally {
      setLoading(false);
    }
    
  }
  
  return {
    loading, error, execute
  }
  
}

export default useAsync;