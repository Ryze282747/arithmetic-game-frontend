import { useState, useEffect } from 'react';

function useQuestion() {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState(null);
  
  return { loading, questions }
  
}

export default useQuestion;