import React, { useState, useEffect } from 'react';
import { Zap, Trophy, Target } from 'lucide-react';
import { quizService } from '../services/database';
import type { QuizPregunta } from '../lib/supabase';
import type { Dificultad } from '../services/database';
import GameHeader from './common/GameHeader';
import GameResult from './common/GameResult';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorMessage from './common/ErrorMessage';
import { useGameState } from '../hooks/useGameState';
import { useTimer } from '../hooks/useTimer';
import { formatTimeUntilReset } from '../utils/gameHelpers';
import { DIFFICULTY_COLORS } from '../utils/constants';

const RapidFireTrivia: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('rapid-fire-trivia');
  const [questions, setQuestions] = useState<QuizPregunta[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);

  const { timeLeft, resetTimer } = useTimer(
    60,
    () => finishGame(true, gameState.score >= Math.ceil(answeredQuestions * 0.7)),
    gameState.gameMode === 'playing' && !gameState.gameEnded && !showResult
  );

  useEffect(() => {
    checkDailyAttempt();
  }, [checkDailyAttempt]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const startGame = async (selectedDifficulty: Dificultad) => {
    try {
      setLoading(true);
      updateGameState({ difficulty: selectedDifficulty });
      
      const data = await quizService.getByDifficulty(selectedDifficulty);
      if (data.length === 0) {
        alert('No hay preguntas disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
      resetTimer(60);
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading questions:', err);
      alert('Error al cargar las preguntas. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answerIndex: number) => {
    if (gameState.gameEnded || showResult) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);
    setAnsweredQuestions(answeredQuestions + 1);

    const isCorrect = answerIndex === questions[gameState.currentQuestion].respuesta_correcta;
    
    if (isCorrect) {
      updateGameState({ score: gameState.score + 1 });
    }

    setTimeout(() => {
      if (gameState.currentQuestion + 1 < questions.length && timeLeft > 0) {
        updateGameState({ currentQuestion: gameState.currentQuestion + 1 });
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        finishGame(true, gameState.score >= Math.ceil(answeredQuestions * 0.7));
      }
    }, 1000);
  };

  if (!gameState.canPlay && gameState.timeUntilReset) {
    return (
      <div className="max-w-2xl mx-auto px-3 sm:px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 text-center transition-colors duration-300">
          <div className="text-4xl sm:text-5xl md:text-6xl mb-4">⏰</div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">¡Ya jugaste hoy!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm sm:text-base">
            Podrás volver a jugar en <span className="font-bold text-yellow-600 dark:text-yellow-400">
              {formatTimeUntilReset(gameState.timeUntilReset)}
            </span>
          </p>
          <button
            onClick={resetGame}
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white font-semibold rounded-lg hover:from-yellow-700 hover:to-orange-700 transition-all duration-200 text-sm sm:text-base"
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  if (gameState.gameMode === 'selector') {
    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors duration-300">
          <div className="text-center mb-4 sm:mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl mb-3">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Rapid Fire Trivia</h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">¡Responde el máximo de preguntas en 60 segundos!</p>
          </div>

          <div className="mb-4 sm:mb-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 text-center">Selecciona la Dificultad</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                { id: 'facil' as Dificultad, name: 'Fácil', color: DIFFICULTY_COLORS.facil, icon: '🟢' },
                { id: 'medio' as Dificultad, name: 'Medio', color: DIFFICULTY_COLORS.medio, icon: '🟡' },
                { id: 'dificil' as Dificultad, name: 'Difícil', color: DIFFICULTY_COLORS.dificil, icon: '🔴' }
              ].map((diff) => (
                <button
                  key={diff.id}
                  onClick={() => updateGameState({ difficulty: diff.id })}
                  className={`p-2 sm:p-3 rounded-lg border-2 transition-all duration-200 text-sm ${
                    gameState.difficulty === diff.id
                      ? `border-gray-400 bg-gradient-to-r ${diff.color} text-white`
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                  }`}
                >
                  <div className="text-lg mb-1">{diff.icon}</div>
                  <div className="font-semibold">{diff.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 transition-colors duration-300">
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2 text-sm">Reglas del Juego</h3>
            <div className="text-xs text-yellow-800 dark:text-yellow-200 space-y-1">
              <p>• Tienes <strong>60 segundos</strong> para responder el máximo de preguntas</p>
              <p>• Cada respuesta correcta suma <strong>1 punto</strong></p>
              <p>• Las respuestas incorrectas no restan puntos</p>
              <p>• ¡La velocidad es clave! No pienses demasiado</p>
              <p>• Necesitas 70% de aciertos para ganar</p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => startGame(gameState.difficulty)}
              disabled={loading}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white font-bold text-sm sm:text-base rounded-lg hover:from-yellow-700 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50"
            >
              <Zap className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              {loading ? 'Cargando...' : '¡Comenzar Rapid Fire!'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner message="Cargando Rapid Fire..." color="text-yellow-600 dark:text-yellow-400" />;
  }

  if (gameState.gameMode === 'complete') {
    const wasSuccessful = gameState.score >= Math.ceil(answeredQuestions * 0.7);
    const accuracy = answeredQuestions > 0 ? Math.round((gameState.score / answeredQuestions) * 100) : 0;
    
    return (
      <GameResult
        score={gameState.score}
        totalQuestions={answeredQuestions}
        difficulty={gameState.difficulty}
        wasSuccessful={wasSuccessful}
        onReset={resetGame}
        successMessage={`⚡ ¡Increíble velocidad! Respondiste ${answeredQuestions} preguntas en 60 segundos. ¡Vuelve mañana!`}
        failureMessage="🎯 ¡Sigue practicando! La velocidad mejora con la práctica. ¡Inténtalo mañana!"
        showAccuracy={true}
      />
    );
  }

  if (questions.length === 0) return null;

  const currentQ = questions[gameState.currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Rapid Fire Trivia"
          subtitle={`Pregunta ${gameState.currentQuestion + 1} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          timeLeft={timeLeft}
          bgColor="bg-gradient-to-r from-yellow-500 to-orange-600 dark:from-yellow-600 dark:to-orange-700"
        >
          <div className="flex items-center">
            <Target className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 mr-1" />
            <span className="font-semibold">{answeredQuestions}</span>
          </div>
        </GameHeader>

        <div className="p-4 sm:p-6 md:p-8">
          <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6 md:mb-8 leading-relaxed text-center">
            {currentQ.pregunta}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
            {currentQ.opciones.map((option, index) => (
              <button
                key={index}
                onClick={() => !showResult && handleAnswer(index)}
                disabled={showResult}
                className={`p-2 sm:p-3 md:p-4 text-left rounded-lg border-2 transition-all duration-200 text-xs sm:text-sm md:text-lg ${
                  showResult
                    ? index === currentQ.respuesta_correcta
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                      : selectedAnswer === index
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                      : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    : 'border-gray-200 dark:border-gray-600 hover:border-yellow-300 dark:hover:border-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 cursor-pointer text-gray-900 dark:text-white'
                }`}
              >
                <span className="font-medium">{option}</span>
              </button>
            ))}
          </div>

          {showResult && (
            <div className="mt-4 sm:mt-6 text-center">
              <div className={`text-sm sm:text-base md:text-lg font-semibold ${
                selectedAnswer === currentQ.respuesta_correcta 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {selectedAnswer === currentQ.respuesta_correcta ? '✓ ¡Correcto!' : '✗ Incorrecto'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RapidFireTrivia;