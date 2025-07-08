import React, { useState, useEffect } from 'react';
import { User, Eye, Trophy, RotateCcw, CheckCircle, XCircle, Loader, Clock, History } from 'lucide-react';
import { jugadoresRetroService, getTimeLimit, formatTime } from '../services/database';
import { localStorageService } from '../services/localStorage';
import type { JugadorRetro } from '../lib/supabase';
import type { Dificultad, ModoTiempo } from '../services/database';
import GameModeSelector from './GameModeSelector';
import DifficultyImageOverlay from './DifficultyImageOverlay';

const GuessPlayerRetro: React.FC = () => {
  const [gameMode, setGameMode] = useState<'selector' | 'playing' | 'complete'>('selector');
  const [players, setPlayers] = useState<JugadorRetro[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [visibleHints, setVisibleHints] = useState(1);
  const [guess, setGuess] = useState('');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startTime, setStartTime] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<Dificultad>('medio');
  const [timeMode, setTimeMode] = useState<ModoTiempo>('sin_limite');
  const [timeLeft, setTimeLeft] = useState(0);
  const [canPlay, setCanPlay] = useState(true);
  const [timeUntilReset, setTimeUntilReset] = useState<number>(0);
  const [gameEnded, setGameEnded] = useState(false);

  useEffect(() => {
    checkDailyAttempt();
  }, []);

  const checkDailyAttempt = () => {
    const canPlayToday = localStorageService.canPlayToday('guess-player-retro');
    setCanPlay(canPlayToday);
    
    if (!canPlayToday) {
      const timeUntil = localStorageService.getTimeUntilReset();
      setTimeUntilReset(timeUntil);
    }
  };

  const startGame = async (selectedDifficulty: Dificultad, selectedTimeMode: ModoTiempo) => {
    try {
      setLoading(true);
      setError(null);
      setGameEnded(false);
      
      setDifficulty(selectedDifficulty);
      setTimeMode(selectedTimeMode);
      
      const data = await jugadoresRetroService.getByDifficulty(selectedDifficulty);
      
      if (!data || data.length === 0) {
        setError('No hay jugadores retro disponibles para esta dificultad.');
        setLoading(false);
        return;
      }
      
      // Shuffle players and limit to 5 for timed modes
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      const gameLimit = selectedTimeMode === 'sin_limite' ? Math.min(shuffled.length, 10) : 5;
      const selectedPlayers = shuffled.slice(0, gameLimit);
      
      // Validate that players have the required data
      const validPlayers = selectedPlayers.filter(player => 
        player && 
        player.nombre && 
        player.respuestas_correctas && 
        player.respuestas_correctas.length > 0 &&
        player.pistas &&
        player.pistas.length > 0
      );
      
      if (validPlayers.length === 0) {
        setError('No hay jugadores retro válidos disponibles para esta dificultad.');
        setLoading(false);
        return;
      }
      
      setPlayers(validPlayers);
      
      const timeLimit = getTimeLimit(selectedTimeMode);
      setTimeLeft(timeLimit);
      setStartTime(Date.now());
      
      // Reset all game state
      setCurrentPlayer(0);
      setVisibleHints(1);
      setGuess('');
      setScore(0);
      setAttempts(0);
      setShowResult(false);
      setIsCorrect(false);
      
      setGameMode('playing');
    } catch (err) {
      console.error('Error loading retro players:', err);
      setError('Error al cargar los jugadores retro. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && gameMode === 'playing' && timeMode !== 'sin_limite' && !gameEnded && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameMode === 'playing' && timeMode !== 'sin_limite' && !gameEnded) {
      finishGame();
    }
  }, [timeLeft, gameMode, timeMode, gameEnded, showResult]);

  const showHint = () => {
    if (players.length === 0 || gameEnded) return;
    const player = players[currentPlayer];
    if (player && visibleHints < Math.min(player.pistas.length, 4)) {
      setVisibleHints(visibleHints + 1);
    }
  };

  const checkAnswer = (userAnswer: string, correctAnswers: string[]): boolean => {
    if (!userAnswer || !correctAnswers || correctAnswers.length === 0) return false;
    
    const normalizedUserAnswer = userAnswer.toLowerCase().trim();
    return correctAnswers.some(answer => 
      answer && answer.toLowerCase().trim() === normalizedUserAnswer
    );
  };

  const submitGuess = async () => {
    if (players.length === 0 || gameEnded || showResult) return;
    
    const player = players[currentPlayer];
    if (!player) return;
    
    const isGuessCorrect = checkAnswer(guess, player.respuestas_correctas);
    setIsCorrect(isGuessCorrect);
    setShowResult(true);
    setAttempts(attempts + 1);

    if (isGuessCorrect) {
      const points = Math.max(6 - visibleHints, 1);
      setScore(score + points);
      
      setTimeout(() => {
        if (currentPlayer + 1 < players.length && (timeLeft > 0 || timeMode === 'sin_limite') && !gameEnded) {
          nextPlayer();
        } else {
          finishGame();
        }
      }, 3000);
    } else {
      // Game over on wrong answer
      setTimeout(() => {
        finishGame();
      }, 3000);
    }
  };

  const nextPlayer = () => {
    if (gameEnded) return;
    
    setCurrentPlayer(currentPlayer + 1);
    setVisibleHints(1);
    setGuess('');
    setShowResult(false);
    setIsCorrect(false);
  };

  const finishGame = async () => {
    if (gameEnded) return;
    
    setGameEnded(true);
    setGameMode('complete');
    
    // Record that the game was played today in localStorage
    const completed = currentPlayer >= players.length - 1;
    const won = score > 0;
    localStorageService.recordAttempt('guess-player-retro', score, completed, won);
  };

  const resetGame = () => {
    setGameMode('selector');
    setPlayers([]);
    setCurrentPlayer(0);
    setVisibleHints(1);
    setGuess('');
    setScore(0);
    setAttempts(0);
    setShowResult(false);
    setIsCorrect(false);
    setError(null);
    setTimeLeft(0);
    setGameEnded(false);
    setLoading(false);
    checkDailyAttempt();
  };

  if (gameMode === 'selector') {
    return <GameModeSelector onStart={startGame} canPlay={canPlay} timeUntilReset={timeUntilReset} />;
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 text-center transition-colors duration-300">
          <Loader className="h-12 w-12 text-amber-600 dark:text-amber-400 mx-auto mb-4 animate-spin" />
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Cargando Leyendas...</h2>
          <p className="text-gray-600 dark:text-gray-300">Preparando el juego retro para ti</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 text-center transition-colors duration-300">
          <XCircle className="h-12 w-12 text-red-600 dark:text-red-400 mx-auto mb-4" />
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Error</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
          <button
            onClick={resetGame}
            className="inline-flex items-center px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors duration-200"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  if (gameMode === 'complete') {
    const wasSuccessful = score > 0;
    
    return (
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 text-center transition-colors duration-300">
          <Trophy className="h-12 w-12 md:h-16 md:w-16 text-yellow-500 dark:text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">¡Juego Retro Completado!</h2>
          <div className="text-4xl md:text-6xl font-bold text-amber-600 dark:text-amber-400 mb-2">{score}</div>
          <div className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6">puntos totales</div>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6 transition-colors duration-300">
            <div className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Estadísticas</div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-gray-700 dark:text-gray-300">Dificultad</div>
                <div className="text-xl md:text-2xl font-bold text-amber-600 dark:text-amber-400 capitalize">{difficulty}</div>
              </div>
              <div>
                <div className="font-medium text-gray-700 dark:text-gray-300">Resultado</div>
                <div className={`text-xl md:text-2xl font-bold ${wasSuccessful ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {wasSuccessful ? 'Ganado' : 'Perdido'}
                </div>
              </div>
            </div>
          </div>

          <div className={`rounded-lg p-4 mb-6 ${wasSuccessful ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'} transition-colors duration-300`}>
            <p className={`text-sm ${wasSuccessful ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
              {wasSuccessful ? (
                <>🏆 <strong>¡Conoces las leyendas!</strong> Conseguiste {score} puntos. ¡Vuelve mañana para más nostalgia!</>
              ) : (
                <>📚 <strong>Estudia la historia:</strong> Las leyendas del fútbol tienen grandes historias. ¡Inténtalo mañana!</>
              )}
            </p>
          </div>

          <button
            onClick={resetGame}
            className="inline-flex items-center px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors duration-200"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  // Safety check - if no players loaded, show error
  if (players.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 text-center transition-colors duration-300">
          <XCircle className="h-12 w-12 text-red-600 dark:text-red-400 mx-auto mb-4" />
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Error</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">No se pudieron cargar los jugadores retro.</p>
          <button
            onClick={resetGame}
            className="inline-flex items-center px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors duration-200"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  const player = players[currentPlayer];

  // Safety check for current player
  if (!player) {
    return (
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 text-center transition-colors duration-300">
          <XCircle className="h-12 w-12 text-red-600 dark:text-red-400 mx-auto mb-4" />
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Error</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">Jugador retro no encontrado.</p>
          <button
            onClick={resetGame}
            className="inline-flex items-center px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors duration-200"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 dark:from-amber-600 dark:to-orange-700 p-4 md:p-6 text-white">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-lg md:text-xl lg:text-2xl font-bold flex items-center">
                <History className="h-5 w-5 md:h-6 md:w-6 mr-2" />
                Adivina la Leyenda
              </h1>
              <p className="text-amber-100 text-sm md:text-base">
                Jugador {currentPlayer + 1} de {players.length} • {difficulty.toUpperCase()} • RETRO
              </p>
            </div>
            <div className="flex items-center space-x-4 text-sm md:text-base">
              <div className="flex items-center">
                <Trophy className="h-4 w-4 md:h-5 md:w-5 mr-1" />
                <span className="font-semibold">{score} pts</span>
              </div>
              {timeMode !== 'sin_limite' && (
                <div className="flex items-center">
                  <Clock className="h-4 w-4 md:h-5 md:w-5 mr-1" />
                  <span className="font-semibold">{formatTime(timeLeft)}</span>
                </div>
              )}
              <div className="flex items-center">
                <User className="h-4 w-4 md:h-5 md:w-5 mr-1" />
                <span className="font-semibold">{visibleHints}/{Math.min(player.pistas?.length || 0, 4)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Game Content */}
        <div className="p-4 md:p-6 lg:p-8">
          {!showResult ? (
            <>
              {/* Player Avatar with Retro Effect and Difficulty Overlay */}
              {player.avatar_url && (
                <div className="text-center mb-6 md:mb-8">
                  <DifficultyImageOverlay 
                    difficulty={difficulty}
                    className="inline-block w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full overflow-hidden"
                  >
                    <img 
                      src={player.avatar_url} 
                      alt="Player silhouette"
                      className="w-full h-full object-cover filter sepia-[0.8] contrast-[1.2] brightness-[0.9]"
                      style={{
                        filter: 'sepia(80%) contrast(120%) brightness(90%) hue-rotate(15deg)'
                      }}
                    />
                  </DifficultyImageOverlay>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm md:text-base">¿Reconoces a esta leyenda del fútbol?</p>
                </div>
              )}

              {/* Era Badge */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center px-4 py-2 bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 rounded-full text-sm font-medium">
                  <History className="h-4 w-4 mr-2" />
                  Era: {player.epoca || 'Clásica'}
                </div>
              </div>

              {/* Hints */}
              <div className="mb-6 md:mb-8">
                <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-4">Pistas:</h2>
                <div className="space-y-3">
                  {player.pistas && player.pistas.slice(0, visibleHints).map((hint, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 flex-1 text-sm md:text-base">{hint}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Show More Hints Button */}
              {player.pistas && visibleHints < Math.min(player.pistas.length, 4) && (
                <button
                  onClick={showHint}
                  className="mb-6 inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 text-sm md:text-base"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Mostrar siguiente pista (-1 punto)
                </button>
              )}

              {/* Guess Input */}
              <div className="mb-6">
                <label htmlFor="guess" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  ¿Quién es esta leyenda del fútbol?
                </label>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <input
                    type="text"
                    id="guess"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && guess.trim() && submitGuess()}
                    placeholder="Escribe el nombre del jugador..."
                    className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm md:text-base"
                  />
                  <button
                    onClick={submitGuess}
                    disabled={!guess.trim() || gameEnded || showResult}
                    className="px-6 py-3 bg-amber-600 dark:bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-700 dark:hover:bg-amber-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 text-sm md:text-base"
                  >
                    Adivinar
                  </button>
                </div>
              </div>

              {/* Warning */}
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 transition-colors duration-300">
                <p className="text-red-800 dark:text-red-300 text-sm">
                  ⚠️ <strong>Cuidado:</strong> Una respuesta incorrecta termina el juego inmediatamente.
                </p>
              </div>
            </>
          ) : (
            /* Result */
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
                  <p className="text-lg md:text-xl">+{Math.max(6 - visibleHints, 1)} puntos</p>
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
                      className="w-full h-full object-cover filter sepia-[0.8] contrast-[1.2] brightness-[0.9]"
                      style={{
                        filter: 'sepia(80%) contrast(120%) brightness(90%) hue-rotate(15deg)'
                      }}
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
                    <span className="font-medium text-gray-700 dark:text-gray-300">Época:</span>
                    <p className="text-gray-600 dark:text-gray-400">{player.epoca || 'Clásica'}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {isCorrect && currentPlayer + 1 < players.length && (timeLeft > 0 || timeMode === 'sin_limite') && !gameEnded
                  ? 'Siguiente leyenda en 3 segundos...' 
                  : 'Calculando puntuación final...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuessPlayerRetro;