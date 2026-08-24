import { useState, useEffect } from 'react';

function useTimer(initialVal) {
  
  const [time, setTime] = useState(initialVal);
  const [running, setRunning] = useState(false);
  
  useEffect(() => {
    
    if (!running) return;
    
    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(interval);
    
  }, [running])
  
  const startTimer = () => setRunning(true);
  const stopTimer = () => setRunning(false);
  
  const resetTimer = () => {
    setTime(initialVal);
    setRunning(false);
  }
  
  return {
    time, startTimer, stopTimer, resetTimer
  }
  
}

export default useTimer;