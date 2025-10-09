import React, { useState, useEffect } from 'react';
import { User, Lightbulb } from 'lucide-react';
import { localStorageService } from '../services/localStorage';
import { wordleJugadoresService, type WordleJugador, type WordleDificultad } from '../services/wordleService';
import GameHeader from './common/GameHeader';
import GameResult from './common/GameResult';
import LoadingSpinner from './common/LoadingSpinner';
import { useGameState } from '../hooks/useGameState';
import { formatTimeUntilReset } from '../utils/gameHelpers';
import { dailyGameService } from '../services/dailyGameService';
import { supabase } from '../lib/supabase';

const WordlePlayer: React.FC = () => {
  const { gameState, updateGameState, resetGame, finishGame, checkDailyAttempt } = useGameState('wordle-player');
  const [currentPlayer, setCurrentPlayer] = useState<WordleJugador | null>(null);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameWon, setGameWon] = useState(false);
  const [gameLost, setGameLost] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const MAX_GUESSES = 6;

  useEffect(() => {
    checkDailyAttempt();
  }, [checkDailyAttempt]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const startGame = async () => {
    setLoading(true);
    setError(null);

    window.scrollTo(0, 0);

    try {
      const dailyGame = await dailyGameService.ensureDailyGame(
        'wordle-player',
        'wordle_jugadores',
        'wordle_jugador'
      );

      if (!dailyGame) {
        setError('No se pudo cargar el desafío diario.');
        setLoading(false);
        return;
      }

      const { data: player } = await supabase
        .from('wordle_jugadores')
        .select('*')
        .eq('id', dailyGame.entity_id)
        .maybeSingle();

      if (!player) {
        setError('No hay jugadores disponibles.');
        setLoading(false);
        return;
      }

      setCurrentPlayer(player);
      updateGameState({
        gameMode: 'playing',
        difficulty: player.dificultad as any
      });

      setGuesses([]);
      setCurrentGuess('');
      setGameWon(false);
      setGameLost(false);
      setShowHint(false);

    } catch (err) {
      console.error('Error starting Wordle Player game:', err);
      setError('Error al cargar el juego. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const getLetterStatus = (letter: string, position: number, word: string): 'correct' | 'present' | 'absent' => {
    if (!currentPlayer) return 'absent';
    
    const targetWord = currentPlayer.jugador_nombre.toUpperCase();
    
    if (targetWord[position] === letter) {
      return 'correct';
    } else if (targetWord.includes(letter)) {
      return 'present';
    } else {
      return 'absent';
    }
  };

  const handleSubmitGuess = () => {
    if (!currentPlayer || currentGuess.length !== currentPlayer.jugador_nombre.length) return;
    
    const upperGuess = currentGuess.toUpperCase();
    const newGuesses = [...guesses, upperGuess];
    setGuesses(newGuesses);
    setCurrentGuess('');
    
    if (upperGuess === currentPlayer.jugador_nombre.toUpperCase()) {
      setGameWon(true);
      localStorageService.recordAttempt('wordle-player', newGuesses.length, true, true);
      finishGame(true, true);
    } else if (newGuesses.length >= MAX_GUESSES) {
      setGameLost(true);
      localStorageService.recordAttempt('wordle-player', 0, true, false);
      finishGame(false, false);
    }
  };

  const handleKeyPress = (key: string) => {
    if (!currentPlayer) return;
    
    if (key === 'ENTER') {
      handleSubmitGuess();
    } else if (key === 'BACKSPACE') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (key.length === 1 && /[A-Za-z]/.test(key)) {
      if (currentGuess.length < currentPlayer.jugador_nombre.length) {
        setCurrentGuess(prev => prev + key.toUpperCase());
      }
    }
  };

  // Handle physical keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState.gameMode !== 'playing') return;
      
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmitGuess();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKeyPress('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.gameMode, currentGuess, currentPlayer]);

  if (!gameState.canPlay && gameState.timeUntilReset) {
    return (
      <div className="max-w-2xl mx-auto px-3 sm:px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 text-center transition-colors duration-300">
          <div className="text-4xl sm:text-5xl md:text-6xl mb-4">⏰</div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">¡Ya jugaste hoy!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm sm:text-base">
            Podrás volver a jugar en <span className="font-bold text-purple-600 dark:text-purple-400">
              {formatTimeUntilReset(gameState.timeUntilReset)}
            </span>
          </p>
          <button
            onClick={resetGame}
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 text-sm sm:text-base"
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
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl mb-3 shadow-lg">
              <User className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Wordle de Jugadores</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">¡Adivina el nombre del jugador de fútbol!</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Un nuevo desafío cada día</p>
          </div>

          {/* Game Rules */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 border border-purple-100 dark:border-purple-800 transition-colors duration-300">
            <div className="flex items-center mb-4">
              <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                <User className="h-3 w-3 text-white" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-purple-900 dark:text-purple-300">¿Cómo jugar?</h3>
            </div>
            
            <div className="space-y-2 sm:space-y-3 text-purple-800 dark:text-purple-200">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0">1</div>
                <p className="text-xs sm:text-sm">Tienes <strong>6 intentos</strong> para adivinar el nombre del jugador</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0">2</div>
                <div className="text-xs sm:text-sm">
                  <p className="mb-1">Cada letra se colorea según su posición:</p>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-2">
                    <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-medium">🟢 Verde: Correcta</span>
                    <span className="px-2 py-1 bg-yellow-500 text-white rounded text-xs font-medium">🟡 Amarillo: Mal lugar</span>
                    <span className="px-2 py-1 bg-gray-500 text-white rounded text-xs font-medium">⚫ Gris: No está</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0">3</div>
                <p className="text-xs sm:text-sm">Puedes usar una <strong>pista opcional</strong> para ayudarte a descubrir quién es</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0">4</div>
                <p className="text-xs sm:text-sm">Solo puedes jugar <strong>una vez por día</strong> - ¡cada intento cuenta!</p>
              </div>
            </div>

            <div className="mt-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-purple-200 dark:border-purple-700">
              <div className="flex items-center space-x-2 text-purple-700 dark:text-purple-300">
                <Lightbulb className="h-4 w-4 flex-shrink-0" />
                <span className="font-semibold text-sm">Consejo:</span>
              </div>
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">
                Empieza con nombres comunes de jugadores famosos. Si necesitas ayuda, usa la pista opcional.
              </p>
            </div>
          </div>

          {/* Start Button */}
          <div className="text-center">
            <button
              onClick={startGame}
              disabled={loading}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-sm sm:text-base rounded-lg hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:transform-none"
            >
              <User className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Cargando...
                </>
              ) : (
                '¡Comenzar Wordle!'
              )}
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              Se seleccionará automáticamente un jugador aleatorio
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner message="Cargando Wordle..." color="text-purple-600 dark:text-purple-400" />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={resetGame} />;
  }

  if (gameState.gameMode === 'complete') {
    return (
      <GameResult
        score={gameWon ? guesses.length : 0}
        totalQuestions={MAX_GUESSES}
        difficulty={gameState.difficulty}
        wasSuccessful={gameWon}
        onReset={resetGame}
        successMessage={`🎉 ¡Excelente! Adivinaste el jugador en ${guesses.length} intentos. ¡Vuelve mañana para un nuevo desafío!`}
        failureMessage="💡 ¡Sigue intentando! Cada día hay un nuevo jugador para adivinar. ¡Vuelve mañana!"
      />
    );
  }

  if (!currentPlayer) return null;

  const targetLength = currentPlayer.jugador_nombre.length;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
        <GameHeader
          title="Wordle de Jugadores"
          subtitle={`${guesses.length}/${MAX_GUESSES} intentos • ${targetLength} letras`}
          score={gameState.score}
          bgColor="bg-gradient-to-r from-purple-500 to-indigo-600 dark:from-purple-600 dark:to-indigo-700"
        />

        <div className="p-4 md:p-6 lg:p-8">
          {/* Hint Section */}
          {!showHint ? (
            <div className="text-center mb-6">
              <button
                onClick={() => setShowHint(true)}
                className="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 text-sm md:text-base"
              >
                <Lightbulb className="h-4 w-4 mr-2" />
                Mostrar pista
              </button>
            </div>
          ) : (
            <div className="mb-6 md:mb-8">
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Pista:</h3>
                <p className="text-purple-800 dark:text-purple-200 text-sm md:text-base">
                  {currentPlayer.pistas[0]}
                </p>
              </div>
            </div>
          )}

          {/* Game Grid */}
          <div className="mb-6">
            <div className="grid gap-1 md:gap-2 mb-4 justify-center mx-auto" style={{ 
              gridTemplateColumns: `repeat(${targetLength}, 1fr)`, 
              maxWidth: `${Math.min(targetLength * 3.5, 20)}rem`
            }}>
              {/* Previous guesses */}
              {guesses.map((guess, guessIndex) => (
                guess.split('').map((letter, letterIndex) => (
                  <div
                    key={`${guessIndex}-${letterIndex}`}
                    className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-2 rounded-lg flex items-center justify-center text-base md:text-lg lg:text-xl font-bold text-white ${
                      getLetterStatus(letter, letterIndex, guess) === 'correct'
                        ? 'bg-green-500 border-green-500'
                        : getLetterStatus(letter, letterIndex, guess) === 'present'
                        ? 'bg-yellow-500 border-yellow-500'
                        : 'bg-gray-500 border-gray-500'
                    }`}
                  >
                    {letter}
                  </div>
                ))
              ))}
              
              {/* Current guess */}
              {guesses.length < MAX_GUESSES && (
                currentGuess.split('').concat(Array(targetLength - currentGuess.length).fill('')).map((letter, index) => (
                  <div
                    key={`current-${index}`}
                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-2 border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-base md:text-lg lg:text-xl font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-700"
                  >
                    {letter}
                  </div>
                ))
              )}
              
              {/* Empty rows */}
              {Array(Math.max(0, MAX_GUESSES - guesses.length - 1)).fill(null).map((_, rowIndex) => (
                Array(targetLength).fill(null).map((_, colIndex) => (
                  <div
                    key={`empty-${rowIndex}-${colIndex}`}
                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
                  />
                ))
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="mb-6">
            <div className="flex flex-col space-y-3 max-w-md mx-auto">
              <input
                type="text"
                value={currentGuess}
                onChange={(e) => {
                  const value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
                  if (value.length <= targetLength) {
                    setCurrentGuess(value);
                  }
                }}
                placeholder={`Escribe ${targetLength} letras...`}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm md:text-base uppercase text-center"
                maxLength={targetLength}
              />
              <button
                onClick={handleSubmitGuess}
                disabled={currentGuess.length !== targetLength}
                className="w-full px-6 py-3 bg-purple-600 dark:bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 text-sm md:text-base"
              >
                Enviar
              </button>
            </div>
            <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2">
              Presiona Enter para enviar tu respuesta
            </p>
          </div>

          {/* Virtual Keyboard */}
          <div className="space-y-1 md:space-y-2">
            {[
              ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
              ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
              ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
            ].map((row, rowIndex) => (
              <div key={rowIndex} className="flex justify-center space-x-1">
                {row.map((key) => (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className={`px-1.5 py-2 sm:px-2 sm:py-2 md:px-3 md:py-3 rounded font-semibold text-xs md:text-sm transition-colors duration-200 ${
                      key === 'ENTER' || key === 'BACKSPACE'
                        ? 'bg-purple-600 text-white hover:bg-purple-700 px-2 sm:px-3 md:px-4'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {key === 'BACKSPACE' ? '⌫' : key}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WordlePlayer;