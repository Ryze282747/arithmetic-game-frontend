import { useState, useEffect } from 'react';
import { getQuestions } from '../../../api/gameApi.js';

function useQuestion(operation, difficulty) {
  const [loading, setLoading] = useState(null);
  const [questions, setQuestions] = useState(null);
  const [error, setError] = useState(null);
  
  const payload = {
    operation: operation,
    difficulty: difficulty
  }
  
  const fetchQuestions = async () => {
    setLoading(true);
    
    try {
      const res = await getQuestions(payload);
      console.log(res.data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
    
  }
  
  useEffect(() => {
    fetchQuestions();
  }, [operation, difficulty]);
  
  return { loading, questions, error }
  
}

export default useQuestion;