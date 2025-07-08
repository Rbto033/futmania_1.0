// Reusable game result component
import React from 'react';
import { Trophy, RotateCcw, XCircle, AlertTriangle } from 'lucide-react';

interface GameResultProps {
  score: number;
  totalQuestions?: number;
  difficulty: string;
  wasSuccessful: boolean;
  onReset: () => void;
  successMessage: string;
  failureMessage: string;
  resetButtonText?: string;
  showAccuracy?: boolean;
}

const GameResult: React.FC<GameResultProps> = ({
  score,
  totalQuestions,
  difficulty,
  wasSuccessful,
  onReset,
  successMessage,
  failureMessage,
  resetButtonText = "Volver al Inicio",
  showAccuracy = false
}) => {
  const accuracy = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 text-center transition-colors duration-300">
        {wasSuccessful ? (
          <Trophy className="h-12 w-12 sm:h-16 sm:w-16 text-yellow-500 dark:text-yellow-400 mx-auto mb-4" />
        ) : (
          <XCircle className="h-12 w-12 sm:h-16 sm:w-16 text-red-500 dark:text-red-400 mx-auto mb-4" />
        )}
        
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {wasSuccessful ? '¡Felicitaciones!' : '¡Juego Terminado!'}
        </h2>
        
        <div className="text-3xl sm:text-4xl md:text-6xl font-bold text-blue-600 dark:text-blue-400 mb-2">
          {score}
        </div>
        <div className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6">
          {totalQuestions ? `de ${totalQuestions} respuestas correctas` : 'puntos totales'}
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 sm:p-4 mb-6 transition-colors duration-300">
          <div className="text-base sm:text-lg font-semibold mb-2 text-gray-900 dark:text-white">Estadísticas</div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-medium text-gray-700 dark:text-gray-300">Dificultad</div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400 capitalize">
                {difficulty}
              </div>
            </div>
            <div>
              <div className="font-medium text-gray-700 dark:text-gray-300">
                {showAccuracy ? 'Precisión' : 'Resultado'}
              </div>
              <div className={`text-lg sm:text-xl md:text-2xl font-bold ${
                wasSuccessful ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {showAccuracy ? `${accuracy}%` : (wasSuccessful ? 'Ganado' : 'Perdido')}
              </div>
            </div>
          </div>
        </div>

        <div className={`rounded-lg p-3 sm:p-4 mb-6 ${
          wasSuccessful ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'
        } transition-colors duration-300`}>
          <p className={`text-xs sm:text-sm ${
            wasSuccessful ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'
          }`}>
            {wasSuccessful ? successMessage : failureMessage}
          </p>
        </div>

        <button
          onClick={onReset}
          className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 dark:bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-200 text-sm sm:text-base"
        >
          <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          {resetButtonText}
        </button>
      </div>
    </div>
  );
};

export default GameResult;