import React, { useState, useEffect } from 'react';
import { Trophy, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { quizService } from '../services/database';
import { localStorageService } from '../services/localStorage';
import type { QuizPregunta } from '../lib/supabase';
import type { Dificultad, ModoTiempo } from '../services/database';
import GameModeSelector from './GameModeSelector';
import GameHeader from './common/GameHeader';
import GameResult from './common/GameResult';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorMessage from './common/ErrorMessage';
import { useGameState } from '../hooks/useGameState';
import { useTimer } from '../hooks/useTimer';
import { GAME_CONSTANTS } from '../utils/constants';

const Quiz: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('quiz');
  const [questions, setQuestions] = useState<QuizPregunta[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameResult, setGameResult] = useState<'win' | 'lose' | null>(null);

  const { timeLeft, resetTimer } = useTimer(
    30,
    () => handleAnswer(-1),
    !showResult && gameState.gameMode === 'playing' && !gameState.gameEnded
  );

  useEffect(() => {
    checkDailyAttempt();
  }, [checkDailyAttempt]);

  const startGame = async (selectedDifficulty: Dificultad, selectedTimeMode: ModoTiempo) => {
    try {
      setLoading(true);
      updateGameState({ 
        difficulty: selectedDifficulty, 
        timeMode: selectedTimeMode 
      });
      
      const data = await quizService.getByDifficulty(selectedDifficulty);
      if (data.length === 0) {
        setError('No hay preguntas disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      setQuestions(shuffled.slice(0, 10));
      resetTimer(30);
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading questions:', err);
      setError('Error al cargar las preguntas. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (answerIndex: number) => {
    if (questions.length === 0 || gameState.gameEnded) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === questions[gameState.currentQuestion].respuesta_correcta;
    
    if (isCorrect) {
      const newScore = gameState.score + 1;
      updateGameState({ score: newScore });
      
      if (gameState.currentQuestion + 1 >= questions.length) {
        setGameResult('win');
        setTimeout(() => finishGame(true, true), GAME_CONSTANTS.TIMER_INTERVALS.NEXT_QUESTION);
      } else {
        setTimeout(() => {
          updateGameState({ currentQuestion: gameState.currentQuestion + 1 });
          setSelectedAnswer(null);
          setShowResult(false);
          resetTimer(30);
        }, GAME_CONSTANTS.TIMER_INTERVALS.NEXT_QUESTION);
      }
    } else {
      setGameResult('lose');
      setTimeout(() => finishGame(false, false), GAME_CONSTANTS.TIMER_INTERVALS.NEXT_QUESTION);
    }
  };

  if (gameState.gameMode === 'selector') {
    return <GameModeSelector onStart={startGame} canPlay={gameState.canPlay} timeUntilReset={gameState.timeUntilReset} />;
  }

  if (loading) {
    return <LoadingSpinner message="Cargando Quiz..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={resetGame} />;
  }

  if (gameState.gameMode === 'complete') {
    const wasCompleted = gameResult === 'win';
    
    return (
      <GameResult
        score={gameState.score}
        totalQuestions={questions.length}
        difficulty={gameState.difficulty}
        wasSuccessful={wasCompleted}
        onReset={resetGame}
        successMessage="🎉 ¡Increíble! Respondiste todas las preguntas correctamente. ¡Vuelve mañana para un nuevo desafío!"
        failureMessage="💡 En el quiz, una respuesta incorrecta termina el juego. ¡Inténtalo de nuevo mañana!"
      />
    );
  }

  if (questions.length === 0) return null;

  const question = questions[gameState.currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Quiz de Fútbol"
          subtitle={`Pregunta ${gameState.currentQuestion + 1} de ${questions.length} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          timeLeft={timeLeft}
          timeMode={gameState.timeMode}
          bgColor="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700"
        />

        <div className="p-3 sm:p-4 md:p-8">
          <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6 md:mb-8 leading-relaxed">
            {question.pregunta}
          </h2>

          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            {question.opciones.map((option, index) => (
              <button
                key={`${gameState.currentQuestion}-${index}`}
                onClick={() => !showResult && handleAnswer(index)}
                disabled={showResult}
                className={`w-full p-2 sm:p-3 md:p-4 text-left rounded-lg border-2 transition-all duration-200 text-xs sm:text-sm md:text-lg ${
                  showResult
                    ? index === question.respuesta_correcta
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                      : selectedAnswer === index
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                      : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    : 'border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer text-gray-900 dark:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showResult && (
                    <div>
                      {index === question.respuesta_correcta ? (
                        <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-green-600 dark:text-green-400" />
                      ) : selectedAnswer === index ? (
                        <XCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-red-600 dark:text-red-400" />
                      ) : null}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 sm:mt-6 md:mt-8">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2 md:h-3">
              <div 
                className={`h-1.5 sm:h-2 md:h-3 rounded-full transition-all duration-1000 ${ 
                  timeLeft > 20 ? 'bg-green-500 dark:bg-green-400' : 
                  timeLeft > 10 ? 'bg-yellow-500 dark:bg-yellow-400' : 'bg-red-500 dark:bg-red-400'
                }`}
                style={{ width: `${(timeLeft / 30) * 100}%` }}
              ></div>
            </div>
          </div>

          {showResult && question.explicacion && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg transition-colors duration-300">
              <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2 text-sm sm:text-base">Explicación:</h3>
              <p className="text-blue-800 dark:text-blue-200 text-xs sm:text-sm md:text-base">{question.explicacion}</p>
            </div>
          )}

          {showResult && selectedAnswer !== question.respuesta_correcta && selectedAnswer !== -1 && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-red-50 dark:bg-red-900/20 rounded-lg transition-colors duration-300">
              <div className="flex items-center">
                <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 dark:text-red-400 mr-2" />
                <p className="text-red-800 dark:text-red-300 font-medium text-xs sm:text-sm md:text-base">
                  ¡Respuesta incorrecta! El juego ha terminado.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;