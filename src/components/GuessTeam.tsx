import React, { useState, useEffect } from 'react';
import { Shield, Trophy, RotateCcw, CheckCircle, XCircle, Loader, Clock } from 'lucide-react';
import { equiposService, getTimeLimit, formatTime } from '../services/database';
import { localStorageService } from '../services/localStorage';
import type { Equipo } from '../lib/supabase';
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

const GuessTeam: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('guess-team');
  const [teams, setTeams] = useState<Equipo[]>([]);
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
      
      const data = await equiposService.getByDifficulty(selectedDifficulty);
      if (data.length === 0) {
        setError('No hay equipos disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      const gameLimit = selectedTimeMode === 'sin_limite' ? shuffled.length : 5;
      setTeams(shuffled.slice(0, gameLimit));
      
      const timeLimit = getTimeLimit(selectedTimeMode);
      resetTimer(timeLimit);
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading teams:', err);
      setError('Error al cargar los equipos. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const submitGuess = async () => {
    if (teams.length === 0 || gameState.gameEnded) return;
    
    const team = teams[gameState.currentQuestion];
    const isGuessCorrect = checkAnswer(guess, team.respuestas_correctas);
    setIsCorrect(isGuessCorrect);
    setShowResult(true);

    if (isGuessCorrect) {
      const points = showHint ? 1 : 2;
      const newScore = gameState.score + points;
      updateGameState({ score: newScore });
      
      setTimeout(() => {
        if (gameState.currentQuestion + 1 < teams.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite')) {
          nextTeam();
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

  const nextTeam = () => {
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
    return <LoadingSpinner message="Cargando Equipos..." color="text-orange-600 dark:text-orange-400" />;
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

  if (teams.length === 0) return null;

  const team = teams[gameState.currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Adivina el Equipo"
          subtitle={`Equipo ${gameState.currentQuestion + 1} de ${teams.length} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          timeLeft={timeLeft}
          timeMode={gameState.timeMode}
          bgColor="bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700"
        />

        <div className="p-4 md:p-8">
          {!showResult ? (
            <>
              <div className="text-center mb-6 md:mb-8">
                <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-800 dark:to-orange-900 rounded-full mb-4 overflow-hidden">
                  {team.logo_url ? (
                    <img 
                      src={team.logo_url} 
                      alt="Team logo"
                      className="w-full h-full object-contain p-3 md:p-4"
                    />
                  ) : (
                    <span className="text-4xl md:text-6xl">{team.emoji || '⚽'}</span>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">¿Reconoces este escudo?</p>
              </div>

              {!showHint ? (
                <div className="text-center mb-6">
                  <button
                    onClick={() => setShowHint(true)}
                    className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 text-sm md:text-base"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Mostrar pista (-1 punto)
                  </button>
                </div>
              ) : (
                <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 mb-6 transition-colors duration-300">
                  <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Pista:</h3>
                  <div className="text-orange-800 dark:text-orange-200 space-y-1 text-sm md:text-base">
                    {team.pais && <p><strong>País:</strong> {team.pais}</p>}
                    {team.liga && <p><strong>Liga:</strong> {team.liga}</p>}
                    {team.fundado && <p><strong>Fundado:</strong> {team.fundado}</p>}
                    {team.colores.length > 0 && <p><strong>Colores:</strong> {team.colores.join(', ')}</p>}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <label htmlFor="guess" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nombre del equipo:
                </label>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <input
                    type="text"
                    id="guess"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && guess.trim() && submitGuess()}
                    placeholder="Escribe el nombre del equipo..."
                    className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 dark:focus:ring-orange-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm md:text-base"
                  />
                  <button
                    onClick={submitGuess}
                    disabled={!guess.trim()}
                    className="px-6 py-3 bg-orange-600 dark:bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-700 dark:hover:bg-orange-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 text-sm md:text-base"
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
                <div className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 rounded-full overflow-hidden bg-white dark:bg-gray-600">
                  {team.logo_url ? (
                    <img 
                      src={team.logo_url} 
                      alt={team.nombre}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl md:text-4xl">
                      {team.emoji || '⚽'}
                    </div>
                  )}
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">{team.nombre}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  {team.pais && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">País:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.pais}</p>
                    </div>
                  )}
                  {team.liga && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Liga:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.liga}</p>
                    </div>
                  )}
                  {team.fundado && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Fundado:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.fundado}</p>
                    </div>
                  )}
                  {team.estadio && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Estadio:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.estadio}</p>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {isCorrect && gameState.currentQuestion + 1 < teams.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite')
                  ? 'Siguiente equipo en 3 segundos...' 
                  : 'Calculando puntuación final...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuessTeam;