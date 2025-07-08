// Custom hook for timer functionality
import { useState, useEffect, useCallback } from 'react';

export const useTimer = (
  initialTime: number,
  onTimeUp: () => void,
  isActive: boolean = true
) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  const resetTimer = useCallback((newTime: number) => {
    setTimeLeft(newTime);
  }, []);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        if (newTime === 0) {
          onTimeUp();
        }
        return newTime;
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isActive, onTimeUp]);

  return { timeLeft, resetTimer };
};