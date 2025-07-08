import React, { useState, useEffect } from 'react';
import { User, Eye, Trophy, RotateCcw, CheckCircle, XCircle, Loader, Clock } from 'lucide-react';
import { jugadoresService, getTimeLimit, formatTime } from '../services/database';
import { localStorageService } from '../services/localStorage';
import type { Jugador } from '../lib/supabase';
import type { Dificultad, ModoTiempo } from '../services/database';
import GameModeSelector from './GameModeSelector';
import GameHeader from './common/GameHeader';
import GameResult from './common/GameResult';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorMessage from './common/ErrorMessage';
import { useGameState } from '../hooks/useGameState';
import { useTimer } from '../hooks/useTimer';
import { calculatePoints, checkAnswer } from '../utils/gameHelpers';
import { GAME_CONSTANTS } from '../utils/constants';

const GuessPlayer: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('guess-player');
  const [players, setPlayers] = useState<Jugador[]>([]);
  const [visibleHints, setVisibleHints] = useState(1);
  const [guess, setGuess] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { timeLeft, resetTimer } = useTimer(
    getTimeLimit(gameState.timeMode),
    () => finishGame(false, false),
    gameState.timeMode !== 'sin_limite' && !gameState.gameEnded && !showResult
  );

  useEffect(() => {
    checkDailyAttempt();
  }, [checkDailyAttempt]);

  const startGame = async (selectedDifficulty: Dificultad, selectedTimeMode: ModoTiempo) => {
    try {
      setLoading(true);
      setError(null);
      
      updateGameState({ 
        difficulty: selectedDifficulty, 
        timeMode: selectedTimeMode 
      });
      
      const data = await jugadoresService.getByDifficulty(selectedDifficulty);
      
      if (!data || data.length === 0) {
        setError('No hay jugadores disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      const gameLimit = selectedTimeMode === 'sin_limite' ? Math.min(shuffled.length, 10) : 5;
      const selectedPlayers = shuffled.slice(0, gameLimit);
      
      const validPlayers = selectedPlayers.filter(player => 
        player?.nombre && 
        player?.respuestas_correctas?.length > 0 &&
        player?.pistas?.length > 0
      );
      
      if (validPlayers.length === 0) {
        setError('No hay jugadores válidos disponibles para esta dificultad.');
        return;
      }
      
      setPlayers(validPlayers);
      
      const timeLimit = getTimeLimit(selectedTimeMode);
      resetTimer(timeLimit);
      
      setVisibleHints(1);
      setGuess('');
      setShowResult(false);
      setIsCorrect(false);
      
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading players:', err);
      setError('Error al cargar los jugadores. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const showHint = () => {
    if (players.length === 0 || gameState.gameEnded) return;
    const player = players[gameState.currentQuestion];
    if (player && visibleHints < Math.min(player.pistas.length, 4)) {
      setVisibleHints(visibleHints + 1);
    }
  };

  const submitGuess = async () => {
    if (players.length === 0 || gameState.gameEnded || showResult) return;
    
    const player = players[gameState.currentQuestion];
    if (!player) return;
    
    const isGuessCorrect = checkAnswer(guess, player.respuestas_correctas);
    setIsCorrect(isGuessCorrect);
    setShowResult(true);

    if (isGuessCorrect) {
      const points = calculatePoints(visibleHints - 1);
      const newScore = gameState.score + points;
      updateGameState({ score: newScore });
      
      setTimeout(() => {
        if (gameState.currentQuestion + 1 < players.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite') && !gameState.gameEnded) {
          nextPlayer();
        } else {
          finishGame(true, true);
        }
      }, GAME_CONSTANTS.TIMER_INTERVALS.RESULT_DISPLAY);
    } else {
      setTimeout(() => {
        finishGame(false, false);
      }, GAME_CONSTANTS.TIMER_INTERVALS.RESULT_DISPLAY);
    }
  };

  const nextPlayer = () => {
    if (gameState.gameEnded) return;
    
    updateGameState({ currentQuestion: gameState.currentQuestion + 1 });
    setVisibleHints(1);
    setGuess('');
    setShowResult(false);
    setIsCorrect(false);
  };

  if (gameState.gameMode === 'selector') {
    return <GameModeSelector onStart={startGame} canPlay={gameState.canPlay} timeUntilReset={gameState.timeUntilReset} />;
  }

  if (loading) {
    return <LoadingSpinner message="Cargando Jugadores..." color="text-purple-600 dark:text-purple-400" />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={resetGame} />;
  }

  if (gameState.gameMode === 'complete') {
    const wasSuccessful = gameState.score > 0;
    
    return (
      <GameResult
        score={gameState.score}
        difficulty={gameState.difficulty}
        wasSuccessful={wasSuccessful}
        onReset={resetGame}
        successMessage="🎉 ¡Bien hecho! Conseguiste puntos. ¡Vuelve mañana para un nuevo desafío!"
        failureMessage="💡 Una respuesta incorrecta termina el juego. ¡Inténtalo de nuevo mañana!"
      />
    );
  }

  if (players.length === 0) {
    return <ErrorMessage message="No se pudieron cargar los jugadores." onRetry={resetGame} />;
  }

  const player = players[gameState.currentQuestion];

  if (!player) {
    return <ErrorMessage message="Jugador no encontrado." onRetry={resetGame} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Adivina el Jugador"
          subtitle={`Jugador ${gameState.currentQuestion + 1} de ${players.length} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          timeLeft={timeLeft}
          timeMode={gameState.timeMode}
          bgColor="bg-gradient-to-r from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700"
        >
          <div className="flex items-center">
            <User className="h-4 w-4 md:h-5 md:w-5 mr-1" />
            <span className="font-semibold">{visibleHints}/{Math.min(player.pistas?.length || 0, 4)}</span>
          </div>
        </GameHeader>

        <div className="p-4 md:p-8">
          {!showResult ? (
            <>
              {player.avatar_url && (
                <div className="text-center mb-6 md:mb-8">
                  <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-800 dark:to-purple-900 rounded-full overflow-hidden">
                    <img 
                      src={player.avatar_url} 
                      alt="Player silhouette"
                      className="w-full h-full object-cover filter blur-lg"
                    />
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm md:text-base">¿Reconoces a este jugador?</p>
                </div>
              )}

              <div className="mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-4">Pistas:</h2>
                <div className="space-y-3">
                  {player.pistas && player.pistas.slice(0, visibleHints).map((hint, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 flex-1 text-sm md:text-base">{hint}</p>
                    </div>
                  ))}
                </div>
              </div>

              {player.pistas && visibleHints < Math.min(player.pistas.length, 4) && (
                <button
                  onClick={showHint}
                  className="mb-6 inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 text-sm md:text-base"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Mostrar siguiente pista (-1 punto)
                </button>
              )}

              <div className="mb-6">
                <label htmlFor="guess" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  ¿Quién es este jugador?
                </label>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <input
                    type="text"
                    id="guess"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && guess.trim() && submitGuess()}
                    placeholder="Escribe el nombre del jugador..."
                    className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm md:text-base"
                  />
                  <button
                    onClick={submitGuess}
                    disabled={!guess.trim() || gameState.gameEnded || showResult}
                    className="px-6 py-3 bg-purple-600 dark:bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 text-sm md:text-base"
                  >
                    Adivinar
                  </button>
                </div>
              </div>

              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 transition-colors duration-300">
                <p className="text-red-800 dark:text-red-300 text-sm">
                  ⚠️ <strong>Cuidado:</strong> Una respuesta incorrecta termina el juego inmediatamente.
                </p>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className={`mb-6 ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {isCorrect ? (
                  <CheckCircle className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-4" />
                ) : (
                  <XCircle className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-4" />
                )}
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  {isCorrect ? '¡Correcto!' : '¡Incorrecto!'}
                </h3>
                {isCorrect ? (
                  <p className="text-lg md:text-xl">+{calculatePoints(visibleHints - 1)} puntos</p>
                ) : (
                  <p className="text-lg md:text-xl">Juego terminado</p>
                )}
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 md:p-6 mb-6 transition-colors duration-300">
                {player.avatar_url && (
                  <div className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <img 
                      src={player.avatar_url} 
                      alt={player.nombre}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h4 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">{player.nombre}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Posición:</span>
                    <p className="text-gray-600 dark:text-gray-400">{player.posicion || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Nacionalidad:</span>
                    <p className="text-gray-600 dark:text-gray-400">{player.nacionalidad || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Club:</span>
                    <p className="text-gray-600 dark:text-gray-400">{player.club_actual || 'N/A'}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {isCorrect && gameState.currentQuestion + 1 < players.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite') && !gameState.gameEnded
                  ? 'Siguiente jugador en 3 segundos...' 
                  : 'Calculando puntuación final...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuessPlayer;