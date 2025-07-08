import React, { useState, useEffect } from 'react';
import { Users, Trophy, TrendingUp } from 'lucide-react';
import { jugadoresService } from '../services/database';
import type { Jugador } from '../lib/supabase';
import type { Dificultad } from '../services/database';
import GameHeader from './common/GameHeader';
import GameResult from './common/GameResult';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorMessage from './common/ErrorMessage';
import { useGameState } from '../hooks/useGameState';
import { DIFFICULTY_COLORS } from '../utils/constants';

interface ComparisonQuestion {
  player1: Jugador;
  player2: Jugador;
  question: string;
  correctAnswer: number;
  stat: keyof Pick<Jugador, 'goles' | 'partidos_jugados' | 'asistencias' | 'valor_actual'>;
}

const PlayerComparison: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('player-comparison');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<ComparisonQuestion[]>([]);

  useEffect(() => {
    checkDailyAttempt();
  }, [checkDailyAttempt]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const generateQuestions = (playerList: Jugador[]) => {
    const playersWithStats = playerList.filter(player => 
      player.goles !== undefined && 
      player.partidos_jugados !== undefined && 
      player.asistencias !== undefined && 
      player.valor_actual !== undefined
    );

    if (playersWithStats.length < 4) {
      throw new Error('No hay suficientes jugadores con estadísticas completas');
    }

    const questionTemplates = [
      { stat: 'goles' as keyof Pick<Jugador, 'goles' | 'partidos_jugados' | 'asistencias' | 'valor_actual'>, question: '¿Quién ha marcado más goles en su carrera?' },
      { stat: 'asistencias' as keyof Pick<Jugador, 'goles' | 'partidos_jugados' | 'asistencias' | 'valor_actual'>, question: '¿Quién tiene más asistencias?' },
      { stat: 'partidos_jugados' as keyof Pick<Jugador, 'goles' | 'partidos_jugados' | 'asistencias' | 'valor_actual'>, question: '¿Quién ha jugado más partidos?' },
      { stat: 'valor_actual' as keyof Pick<Jugador, 'goles' | 'partidos_jugados' | 'asistencias' | 'valor_actual'>, question: '¿Quién tiene mayor valor de mercado?' }
    ];

    const generatedQuestions = [];
    
    for (let i = 0; i < Math.min(10, Math.floor(playersWithStats.length / 2)); i++) {
      const template = questionTemplates[i % questionTemplates.length];
      const player1 = playersWithStats[i * 2];
      const player2 = playersWithStats[i * 2 + 1];
      
      const stat1 = player1[template.stat] || 0;
      const stat2 = player2[template.stat] || 0;
      const correctAnswer = stat1 > stat2 ? 0 : 1;
      
      generatedQuestions.push({
        player1,
        player2,
        question: template.question,
        correctAnswer,
        stat: template.stat
      });
    }

    return generatedQuestions;
  };

  const startGame = async (selectedDifficulty: Dificultad) => {
    try {
      setLoading(true);
      updateGameState({ difficulty: selectedDifficulty });
      
      const data = await jugadoresService.getByDifficulty(selectedDifficulty);
      if (data.length < 4) {
        setError('No hay suficientes jugadores disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      const generatedQuestions = generateQuestions(shuffled);
      
      setQuestions(generatedQuestions);
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading players:', err);
      setError('Error al cargar los jugadores. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answerIndex: number) => {
    if (gameState.gameEnded || showResult) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === questions[gameState.currentQuestion].correctAnswer;
    
    if (isCorrect) {
      updateGameState({ score: gameState.score + 1 });
      
      setTimeout(() => {
        if (gameState.currentQuestion + 1 < questions.length) {
          updateGameState({ currentQuestion: gameState.currentQuestion + 1 });
          setSelectedAnswer(null);
          setShowResult(false);
        } else {
          finishGame(true, true);
        }
      }, 3000);
    } else {
      setTimeout(() => {
        finishGame(false, false);
      }, 3000);
    }
  };

  if (gameState.gameMode === 'selector') {
    return (
      <div className="max-w-3xl mx-auto px-3 sm:px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors duration-300">
          <div className="text-center mb-4 sm:mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl mb-3">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Comparador de Stats</h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">¡Compara las estadísticas de los jugadores!</p>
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

          <div className="text-center">
            <button
              onClick={() => startGame(gameState.difficulty)}
              disabled={loading}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-600 to-cyan-600 text-white font-bold text-sm sm:text-base rounded-lg hover:from-cyan-700 hover:to-cyan-700 transform hover:scale-105 transition-all duration-200 shadow-lg disabled:opacity-50"
            >
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              {loading ? 'Cargando...' : '¡Comenzar Comparación!'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner message="Cargando Comparación..." color="text-cyan-600 dark:text-cyan-400" />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={resetGame} />;
  }

  if (gameState.gameMode === 'complete') {
    const wasSuccessful = gameState.score === questions.length;
    
    return (
      <GameResult
        score={gameState.score}
        totalQuestions={questions.length}
        difficulty={gameState.difficulty}
        wasSuccessful={wasSuccessful}
        onReset={resetGame}
        successMessage="🎉 ¡Excelente! Conoces perfectamente las estadísticas. ¡Vuelve mañana!"
        failureMessage="📊 Una respuesta incorrecta termina el juego. ¡Inténtalo mañana!"
        showAccuracy={true}
      />
    );
  }

  if (questions.length === 0) return null;

  const currentQ = questions[gameState.currentQuestion];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Comparador de Stats"
          subtitle={`Pregunta ${gameState.currentQuestion + 1} de ${questions.length} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          bgColor="bg-gradient-to-r from-cyan-500 to-cyan-600 dark:from-cyan-600 dark:to-cyan-700"
        >
          <div className="flex items-center">
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 mr-1" />
            <span className="font-semibold">{Math.round((gameState.score / Math.max(gameState.currentQuestion, 1)) * 100)}%</span>
          </div>
        </GameHeader>

        <div className="p-3 sm:p-4 md:p-8">
          <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6 md:mb-8 text-center">
            {currentQ.question}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-8 mb-6 sm:mb-8">
            {[currentQ.player1, currentQ.player2].map((player, index) => (
              <button
                key={index}
                onClick={() => !showResult && handleAnswer(index)}
                disabled={showResult}
                className={`p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl border-2 transition-all duration-200 text-sm sm:text-base ${
                  showResult
                    ? index === currentQ.correctAnswer
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : selectedAnswer === index
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                    : 'border-gray-200 dark:border-gray-600 hover:border-cyan-300 dark:hover:border-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 cursor-pointer'
                }`}
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden bg-gradient-to-br from-cyan-100 to-cyan-200 dark:from-cyan-800 dark:to-cyan-900">
                  {player.avatar_url ? (
                    <img 
                      src={player.avatar_url} 
                      alt={player.nombre}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Users className="h-6 w-6 sm:h-8 sm:w-8 md:h-12 md:w-12 text-cyan-400 dark:text-cyan-300" />
                    </div>
                  )}
                </div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">{player.nombre}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 text-xs sm:text-sm md:text-base">{player.club_actual}</p>

                {showResult && (
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-2 sm:p-3 md:p-4 space-y-1 sm:space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Goles:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{player.goles || 0}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Asistencias:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{player.asistencias || 0}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Partidos:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{player.partidos_jugados || 0}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Valor:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">€{player.valor_actual || 0}M</span>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {showResult && (
            <div className="text-center">
              <div className={`text-sm sm:text-base md:text-lg font-semibold mb-4 ${
                selectedAnswer === currentQ.correctAnswer 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {selectedAnswer === currentQ.correctAnswer ? '¡Correcto!' : '¡Incorrecto! Juego terminado'}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-base">
                {selectedAnswer === currentQ.correctAnswer && gameState.currentQuestion + 1 < questions.length
                  ? 'Siguiente comparación en 3 segundos...'
                  : 'Calculando resultado final...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayerComparison;