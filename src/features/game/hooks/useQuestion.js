import { useEffect, useState} from 'react';
import { getQuestions } from '../../../api/gameApi.js';

function useQuestion() {
  
  const [questions, setQuestions] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  
  const fetchQuestions = async (operation, difficulty) => {
    const payload = {
      operation: operation,
      difficulty: difficulty
    }
    
    const res = await getQuestions(payload);
    setQuestions(res.data.questions);
    
  }
  
  return {
    questions, fetchQuestions
  };
  
}

export default useQuestion;