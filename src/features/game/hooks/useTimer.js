import { useState, useEffect, useRef } from 'react';

function useTimer(initialVal) {
  
  const [time, setTime] = useState(initialVal);
  const [running, setRunning] = useState(false);
  
  const startTime = useRef(null);
  
  useEffect(() => {
    
    if (!running) return;
    
    const interval = setInterval(() => {
      setTime((Date.now() - startTime.current) / 1000);
    }, 100);
    
    return () => clearInterval(interval);
    
  }, [running, startTime])
  
  const startTimer = () => {
    startTime.current = Date.now();
    setRunning(true);
  }
  const stopTimer = () =>{
    setRunning(false);
    startTime.current = null;
  } 
  
  const resetTimer = () => {
    setTime(initialVal);
    setRunning(false);
    startTime.current = null;
  }
  
  return {
    time, startTimer, stopTimer, resetTimer
  }
  
}

export default useTimer;