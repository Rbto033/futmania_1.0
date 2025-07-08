import React from 'react';
import type { Dificultad } from '../services/database';

interface DifficultyImageOverlayProps {
  difficulty: Dificultad;
  children: React.ReactNode;
  className?: string;
}

const DifficultyImageOverlay: React.FC<DifficultyImageOverlayProps> = ({ 
  difficulty, 
  children, 
  className = '' 
}) => {
  const getOpacityClass = (diff: Dificultad) => {
    switch (diff) {
      case 'facil':
        return 'after:bg-black after:opacity-40'; // 40% darkness
      case 'medio':
        return 'after:bg-black after:opacity-80'; // 80% darkness
      case 'dificil':
        return 'after:bg-black after:opacity-100'; // 100% darkness (completely dark)
      default:
        return 'after:bg-black after:opacity-60';
    }
  };

  return (
    <div className={`relative ${className}`}>
      {children}
      <div className={`absolute inset-0 ${getOpacityClass(difficulty)} after:absolute after:inset-0 after:content-['']`} />
    </div>
  );
};

export default DifficultyImageOverlay;