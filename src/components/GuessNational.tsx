import React, { useState, useEffect } from 'react';
import { Flag, Trophy, RotateCcw, CheckCircle, XCircle, Globe, Loader, Clock } from 'lucide-react';
import { seleccionesService, getTimeLimit, formatTime } from '../services/database';
import { localStorageService } from '../services/localStorage';
import type { Seleccion } from '../lib/supabase';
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

const GuessNational: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('guess-national');
  const [nationalTeams, setNationalTeams] = useState<Seleccion[]>([]);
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
      
      const data = await seleccionesService.getByDifficulty(selectedDifficulty);
      if (data.length === 0) {
        setError('No hay selecciones disponibles para esta dificultad.');
        return;
      }
      
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      const gameLimit = selectedTimeMode === 'sin_limite' ? shuffled.length : 5;
      setNationalTeams(shuffled.slice(0, gameLimit));
      
      const timeLimit = getTimeLimit(selectedTimeMode);
      resetTimer(timeLimit);
      updateGameState({ gameMode: 'playing' });
    } catch (err) {
      console.error('Error loading national teams:', err);
      setError('Error al cargar las selecciones. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const submitGuess = async () => {
    if (nationalTeams.length === 0 || gameState.gameEnded) return;
    
    const team = nationalTeams[gameState.currentQuestion];
    const isGuessCorrect = checkAnswer(guess, team.respuestas_correctas);
    setIsCorrect(isGuessCorrect);
    setShowResult(true);

    if (isGuessCorrect) {
      const points = showHint ? 1 : 2;
      const newScore = gameState.score + points;
      updateGameState({ score: newScore });
      
      setTimeout(() => {
        if (gameState.currentQuestion + 1 < nationalTeams.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite')) {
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
    return <LoadingSpinner message="Cargando Selecciones..." color="text-green-600 dark:text-green-400" />;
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

  if (nationalTeams.length === 0) return null;

  const team = nationalTeams[gameState.currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Adivina la Selección"
          subtitle={`Selección ${gameState.currentQuestion + 1} de ${nationalTeams.length} • ${gameState.difficulty.toUpperCase()}`}
          score={gameState.score}
          timeLeft={timeLeft}
          timeMode={gameState.timeMode}
          bgColor="bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700"
        >
          <div className="flex items-center">
            <Flag className="h-4 w-4 md:h-5 md:w-5 mr-1" />
            <span className="font-semibold">{gameState.currentQuestion + 1}/{nationalTeams.length}</span>
          </div>
        </GameHeader>

        <div className="p-4 md:p-8">
          {!showResult ? (
            <>
              <div className="text-center mb-6 md:mb-8">
                <div className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-900 rounded-full mb-4 overflow-hidden">
                  {team.logo_url ? (
                    <img 
                      src={team.logo_url} 
                      alt="National team logo"
                      className="w-full h-full object-contain p-3 md:p-4"
                    />
                  ) : (
                    <span className="text-4xl md:text-6xl">{team.bandera_emoji || '🏴'}</span>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">¿Reconoces esta selección?</p>
              </div>

              {!showHint ? (
                <div className="text-center mb-6">
                  <button
                    onClick={() => setShowHint(true)}
                    className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 text-sm md:text-base"
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Mostrar pista (-1 punto)
                  </button>
                </div>
              ) : (
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-6 transition-colors duration-300">
                  <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">Pista:</h3>
                  <div className="text-green-800 dark:text-green-200 space-y-1 text-sm md:text-base">
                    {team.continente && <p><strong>Continente:</strong> {team.continente}</p>}
                    {team.copas_mundo !== null && <p><strong>Copas del Mundo:</strong> {team.copas_mundo}</p>}
                    {team.ranking_fifa && <p><strong>Ranking FIFA:</strong> #{team.ranking_fifa}</p>}
                    {team.confederacion && <p><strong>Confederación:</strong> {team.confederacion}</p>}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <label htmlFor="guess" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nombre de la selección:
                </label>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <input
                    type="text"
                    id="guess"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && guess.trim() && submitGuess()}
                    placeholder="Escribe el nombre del país..."
                    className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm md:text-base"
                  />
                  <button
                    onClick={submitGuess}
                    disabled={!guess.trim()}
                    className="px-6 py-3 bg-green-600 dark:bg-green-500 text-white font-semibold rounded-lg hover:bg-green-700 dark:hover:bg-green-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 text-sm md:text-base"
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
                      {team.bandera_emoji || '🏴'}
                    </div>
                  )}
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">{team.nombre}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  {team.continente && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Continente:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.continente}</p>
                    </div>
                  )}
                  {team.copas_mundo !== null && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Copas del Mundo:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.copas_mundo}</p>
                    </div>
                  )}
                  {team.ranking_fifa && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Ranking FIFA:</span>
                      <p className="text-gray-600 dark:text-gray-400">#{team.ranking_fifa}</p>
                    </div>
                  )}
                  {team.confederacion && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Confederación:</span>
                      <p className="text-gray-600 dark:text-gray-400">{team.confederacion}</p>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {isCorrect && gameState.currentQuestion + 1 < nationalTeams.length && (timeLeft > 0 || gameState.timeMode === 'sin_limite')
                  ? 'Siguiente selección en 3 segundos...' 
                  : 'Calculando puntuación final...'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuessNational;