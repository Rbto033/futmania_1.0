import React, { useState, useEffect } from 'react';
import { MapPin, Trophy, RotateCcw, CheckCircle, XCircle, Loader, Clock } from 'lucide-react';
import { estadiosService, getTimeLimit, formatTime } from '../services/database';
import { localStorageService } from '../services/localStorage';
import type { Estadio } from '../lib/supabase';
import type { Dificultad, ModoTiempo } from '../services/database';
import GameModeSelector from './GameModeSelector';
import GameHeader from './common/GameHeader';
import GameResult from './common/GameResult';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorMessage from './common/ErrorMessage';
import { useGameState } from '../hooks/useGameState';
import { useTimer } from '../hooks/useTimer';
import { checkAnswer } from '../utils/gameHelpers';
import { GAME_CONSTANTS } from '../utils/constants';
import DifficultyImageOverlay from './DifficultyImageOverlay';

const GuessStadium: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('guess-stadium');
  const [stadiums, setStadiums] = useState<Estadio[]>([]);
  const [guess, setGuess] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { timeLeft, resetTimer } = useTimer(
    getTimeLimit(gameState.timeMode),
    () => finishGame(false, false),
    gameState.timeMode !== 'sin_limite' && !gameState.gameEnded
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
      
      const data = await estadiosService.getByDifficulty(selectedDifficulty);
      if (data.length === 0) {
        setError('No hay estadios disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      const gameLimit = selectedTimeMode === 'sin_limite' ? shuffled.length : 5;
      setStadiums(shuffled.slice(0, gameLimit));
      
      const timeLimit = getTimeLimit(selectedTimeMode);
      resetTimer(timeLimit);
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading stadiums:', err);
      setError('Error al cargar los estadios. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const submitGuess = async () => {
    if (stadiums.length === 0 || gameState.gameEnded) return;
    
    const stadium = stadiums[gameState.currentQuestion];
    const isGuessCorrect = checkAnswer(guess, stadium.respuestas_correctas);
    setIsCorrect(isGuessCorrect);
    setShowResult(true);

    if (isGuessCorrect) {
      const points = showHint ? 1 : 2;
      const newScore = gameState.score + points;
      updateGameState({ score: newScore });
      
      setTimeout(() => {
        if (gameState.currentQuestion + 1 < stadiums.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite')) {
          nextStadium();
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

  const nextStadium = () => {
    updateGameState({ currentQuestion: gameState.currentQuestion + 1 });
    setGuess('');
    setShowResult(false);
    setIsCorrect(false);
    setShowHint(false);
  };

  if (gameState.gameMode === 'selector') {
    return <GameModeSelector onStart={startGame} canPlay={gameState.canPlay} timeUntilReset={gameState.timeUntilReset} />;
  }

  if (loading) {
    return <LoadingSpinner message="Cargando Estadios..." color="text-indigo-600 dark:text-indigo-400" />;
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

  if (stadiums.length === 0) return null;

  const stadium = stadiums[gameState.currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Adivina el Estadio"
          subtitle={`Estadio ${gameState.currentQuestion + 1} de ${stadiums.length} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          timeLeft={timeLeft}
          timeMode={gameState.timeMode}
          bgColor="bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-600 dark:to-indigo-700"
        />

        <div className="p-4 md:p-8">
          {!showResult ? (
            <>
              <div className="text-center mb-6 md:mb-8">
                <DifficultyImageOverlay 
                  difficulty={gameState.difficulty}
                  className="inline-block w-full max-w-sm sm:max-w-md md:max-w-lg h-48 sm:h-56 md:h-64 bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-800 dark:to-indigo-900 rounded-2xl overflow-hidden"
                >
                  {stadium.imagen_url ? (
                    <img 
                      src={stadium.imagen_url} 
                      alt="Stadium"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-12 w-12 md:h-16 md:w-16 text-indigo-400 dark:text-indigo-300 mx-auto mb-2" />
                        <p className="text-indigo-600 dark:text-indigo-300 font-medium text-sm md:text-base">Imagen del estadio</p>
                        <p className="text-xs md:text-sm text-indigo-500 dark:text-indigo-400">(Próximamente)</p>
                      </div>
                    </div>
                  )}
                </DifficultyImageOverlay>
                <p className="text-gray-600 dark:text-gray-300 mt-4 text-sm md:text-base">¿Reconoces este estadio?</p>
              </div>

              {!showHint ? (
                <div className="text-center mb-6">
                  <button
                    onClick={() => setShowHint(true)}
                    className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 text-sm md:text-base"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Mostrar pista (-1 punto)
                  </button>
                </div>
              ) : (
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 mb-6 transition-colors duration-300">
                  <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Pista:</h3>
                  <div className="text-indigo-800 dark:text-indigo-200 space-y-1 text-sm md:text-base">
                    {stadium.ciudad && <p><strong>Ciudad:</strong> {stadium.ciudad}</p>}
                    {stadium.pais && <p><strong>País:</strong> {stadium.pais}</p>}
                    {stadium.capacidad && <p><strong>Capacidad:</strong> {stadium.capacidad.toLocaleString()} espectadores</p>}
                    {stadium.equipo_local && <p><strong>Equipo local:</strong> {stadium.equipo_local}</p>}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <label htmlFor="guess" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nombre del estadio:
                </label>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <input
                    type="text"
                    id="guess"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && guess.trim() && submitGuess()}
                    placeholder="Escribe el nombre del estadio..."
                    className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm md:text-base"
                  />
                  <button
                    onClick={submitGuess}
                    disabled={!guess.trim()}
                    className="px-6 py-3 bg-indigo-600 dark:bg-indigo-500 text-white font-semibold rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 text-sm md:text-base"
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
                  <p className="text-lg md:text-xl">+{showHint ? 1 : 2} puntos</p>
                ) : (
                  <p className="text-lg md:text-xl">Juego terminado</p>
                )}
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 md:p-6 mb-6 transition-colors duration-300">
                <div className="w-24 h-16 sm:w-32 sm:h-24 md:w-40 md:h-28 mx-auto mb-4 rounded-lg overflow-hidden bg-white dark:bg-gray-600">
                  {stadium.imagen_url ? (
                    <img 
                      src={stadium.imagen_url} 
                      alt={stadium.nombre}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <MapPin className="h-6 w-6 md:h-8 md:w-8 text-gray-400" />
                    </div>
                  )}
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">{stadium.nombre}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  {stadium.ciudad && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Ciudad:</span>
                      <p className="text-gray-600 dark:text-gray-400">{stadium.ciudad}</p>
                    </div>
                  )}
                  {stadium.pais && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">País:</span>
                      <p className="text-gray-600 dark:text-gray-400">{stadium.pais}</p>
                    </div>
                  )}
                  {stadium.capacidad && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Capacidad:</span>
                      <p className="text-gray-600 dark:text-gray-400">{stadium.capacidad.toLocaleString()}</p>
                    </div>
                  )}
                  {stadium.equipo_local && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Equipo local:</span>
                      <p className="text-gray-600 dark:text-gray-400">{stadium.equipo_local}</p>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {isCorrect && gameState.currentQuestion + 1 < stadiums.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite')
                  ? 'Siguiente estadio en 3 segundos...' 
                  : 'Calculando puntuación final...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuessStadium;