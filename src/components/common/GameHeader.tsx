// Reusable game header component
import React from 'react';
import { Trophy, Clock } from 'lucide-react';
import { formatTime } from '../../services/database';
import type { ModoTiempo } from '../../services/database';

interface GameHeaderProps {
  title: string;
  subtitle: string;
  score: number;
  timeLeft?: number;
  timeMode?: ModoTiempo;
  currentItem?: number;
  totalItems?: number;
  bgColor: string;
  children?: React.ReactNode;
}

const GameHeader: React.FC<GameHeaderProps> = ({
  title,
  subtitle,
  score,
  timeLeft,
  timeMode,
  currentItem,
  totalItems,
  bgColor,
  children
}) => {
  return (
    <div className={`${bgColor} p-3 sm:p-4 md:p-6 text-white`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold">{title}</h1>
          <p className="text-opacity-90 text-sm md:text-base">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm md:text-base">
          <div className="flex items-center">
            <Trophy className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 mr-1" />
            <span className="font-semibold">{score}</span>
          </div>
          {timeMode !== 'sin_limite' && timeLeft !== undefined && (
            <div className="flex items-center">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 mr-1" />
              <span className="font-semibold">{formatTime(timeLeft)}</span>
            </div>
          )}
          {currentItem !== undefined && totalItems !== undefined && (
            <div className="flex items-center">
              <span className="font-semibold">{currentItem}/{totalItems}</span>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};

export default GameHeader;