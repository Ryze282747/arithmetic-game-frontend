import { submitAnswers } from '../../../api/gameApi.js';
import { useEffect, useState } from 'react';
import useQuestion from './useQuestion.js';
import useTimer from './useTimer.js';

function useGame(operation, difficulty) {
  
  const [loading, setLoading] = useState(true);
  const [loadingMsg, setLoadingMsg] = useState(null);
  const [error, setError] = useState(null);
  const [running, setRunning] = useState(false);
  
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [evaluation, setEvaluation] = useState(null);
  
  const { questions, fetchQuestions } = useQuestion(operation, difficulty);
  const { time, startTimer, stopTimer, resetTimer} = useTimer(0);
  
  const getQuestions = async () => {
    setError(null);
    setRunning(false);
    setLoading(true);
    setLoadingMsg("Get ready to blitz!");
    
    try {
      await fetchQuestions(operation, difficulty);
      setRunning(true);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
    
  }
  
  const submit = async (data) => {
    
    setError(null);
    setLoading(true);
    setLoadingMsg("Submitting your answers");
    
    try {
      const res = await submitAnswers(data);
      setEvaluation(res.data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }
  
  const nextQuestion = (question_id, answer) => {
    
    const updatedAnswers = {
      ...answers,
      [question_id]:answer
    }
    
    setAnswers(updatedAnswers);
    
    if (questionIndex >= questions.length - 1) {
      
      const payload = {
        answers: updatedAnswers,
        time: time
      }
      
      setRunning(false);
      submit(payload);
      resetTimer();
      return;
    }
    
    setQuestionIndex(prev => prev + 1);
  }
  
  useEffect(() => {
    getQuestions();
  }, [operation, difficulty]);
  
  useEffect(() => {
    
    if (running) {
      startTimer();
    } else {
      stopTimer();
    }
    
  }, [running])
  
  return { 
    questionIndex, nextQuestion,
    running, evaluation, loading,
    loadingMsg, error, questions, time
  };
  
}

export default useGame;