import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import WordGrid from '../components/WordGrid';
import Keyboard from '../components/Keyboard';
import { getRandomWord } from '../utils/wordList';
import { validateGuess, getKeyboardStatus, WORD_LENGTH, MAX_ATTEMPTS, formatTime } from '../utils/gameLogic';
import { soundEffects } from '../utils/soundEffects';

const GameArena = () => {
  const navigate = useNavigate();
  const [targetWord, setTargetWord] = useState('');
  const [currentClue, setCurrentClue] = useState('');
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [currentRow, setCurrentRow] = useState(0);
  const [keyStatus, setKeyStatus] = useState({});
  const [gameStatus, setGameStatus] = useState('playing'); // playing, won, lost
  const [timer, setTimer] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Initialize game
  useEffect(() => {
    const wordData = getRandomWord();
    setTargetWord(wordData.word);
    setCurrentClue(wordData.clue);
  }, []);

  // Timer
  useEffect(() => {
    if (gameStatus === 'playing') {
      const interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameStatus]);

  // Handle keyboard input
  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== 'playing') return;

    if (key === 'ENTER') {
      if (currentGuess.length === WORD_LENGTH) {
        soundEffects.submit();
        submitGuess();
      }
    } else if (key === 'BACKSPACE') {
      soundEffects.deleteKey();
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (currentGuess.length < WORD_LENGTH) {
      soundEffects.keyPress();
      setCurrentGuess(prev => prev + key);
    }
  }, [currentGuess, gameStatus, targetWord]);

  // Physical keyboard listener
  useEffect(() => {
    const handlePhysicalKeyPress = (e) => {
      if (gameStatus !== 'playing') return;

      if (e.key === 'Enter') {
        handleKeyPress('ENTER');
      } else if (e.key === 'Backspace') {
        handleKeyPress('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handlePhysicalKeyPress);
    return () => window.removeEventListener('keydown', handlePhysicalKeyPress);
  }, [handleKeyPress, gameStatus]);

  const submitGuess = () => {
    const validatedGuess = validateGuess(currentGuess, targetWord);
    const newGuesses = [...guesses, validatedGuess];
    setGuesses(newGuesses);
    
    // Play sound effects for each letter
    validatedGuess.forEach((tile, index) => {
      setTimeout(() => {
        if (tile.status === 'correct') soundEffects.correct();
        else if (tile.status === 'present') soundEffects.present();
        else soundEffects.absent();
      }, index * 150);
    });
    
    // Update keyboard status
    const newKeyStatus = getKeyboardStatus(newGuesses);
    setKeyStatus(newKeyStatus);

    // Check if won
    if (currentGuess.toUpperCase() === targetWord.toUpperCase()) {
      setGameStatus('won');
      setTimeout(() => {
        navigate('/victory', { 
          state: { 
            word: targetWord, 
            attempts: newGuesses.length,
            time: timer 
          } 
        });
      }, 1500);
    } 
    // Check if lost
    else if (currentRow + 1 >= MAX_ATTEMPTS) {
      setGameStatus('lost');
      setTimeout(() => {
        navigate('/loss', { 
          state: { 
            word: targetWord, 
            attempts: newGuesses.length,
            time: timer 
          } 
        });
      }, 1500);
    } 
    // Continue game
    else {
      setCurrentRow(prev => prev + 1);
      setCurrentGuess('');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      {/* Top Navigation HUD */}
      <header className="border-b border-primary/20 bg-background-light/50 dark:bg-background-dark/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 bg-primary/20 rounded-lg border border-primary/40">
              <svg className="text-primary w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
              </svg>
            </div>
            <h1 className="text-lg sm:text-2xl font-bold tracking-[-0.015em] uppercase">Lexis</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
            {/* Timer Component */}
            <div className="flex gap-2">
              <div className="flex flex-col items-center">
                <div className="bg-primary/10 border border-primary/30 px-2 sm:px-3 py-1 rounded-lg">
                  <p className="text-primary font-bold text-sm sm:text-lg leading-none">{formatTime(timer)}</p>
                </div>
              </div>
            </div>
            {/* Sound Toggle */}
            <button
              onClick={() => {
                const newState = soundEffects.toggle();
                setSoundEnabled(newState);
              }}
              className="p-1.5 sm:p-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
              title={soundEnabled ? "Mute Sound" : "Unmute Sound"}
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">
                {soundEnabled ? 'volume_up' : 'volume_off'}
              </span>
            </button>
            <button 
              onClick={() => navigate('/')}
              className="p-1.5 sm:p-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
              title="Back to Menu"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">home</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-3 sm:p-6 flex flex-col items-center justify-center gap-6 sm:gap-10 min-h-[calc(100vh-70px)] sm:min-h-[calc(100vh-80px)]">
        {/* Game Arena Grid */}
        <WordGrid 
          guesses={guesses}
          currentGuess={currentGuess}
          currentRow={currentRow}
        />

        {/* Clue Display - Mobile */}
        <div className="sm:hidden w-full max-w-md px-4">
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 backdrop-blur-sm shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-base">lightbulb</span>
              <p className="text-[10px] uppercase font-bold text-primary tracking-widest">Clue</p>
            </div>
            <p className="text-xs font-medium leading-tight text-white/90">
              {currentClue || 'A mysterious 5-letter word awaits your guess.'}
            </p>
          </div>
        </div>

        {/* Virtual Keyboard */}
        <Keyboard 
          onKeyPress={handleKeyPress}
          keyStatus={keyStatus}
        />

        {/* Achievement Badges - Hidden on small mobile */}
        <div className="hidden sm:flex gap-3 md:gap-4 p-4 border-t border-white/5 w-full justify-center opacity-50">
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-help" title="Win in under 60 seconds">
            <span className="material-symbols-outlined text-primary text-base md:text-xl">bolt</span>
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Speedster</span>
          </div>
          <div className="w-px h-4 bg-white/10"></div>
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-help" title="Guess correctly on first try">
            <span className="material-symbols-outlined text-primary text-base md:text-xl">auto_awesome</span>
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Oracle</span>
          </div>
          <div className="w-px h-4 bg-white/10"></div>
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-help" title="Reach level 10">
            <span className="material-symbols-outlined text-primary text-base md:text-xl">military_tech</span>
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Veteran</span>
          </div>
        </div>
      </main>

      {/* Clue Display - Desktop (Bottom Right) */}
      <div className="hidden sm:block fixed bottom-4 md:bottom-6 right-4 md:right-6 p-4 md:p-5 rounded-xl bg-primary/10 border border-primary/30 max-w-[240px] md:max-w-[280px] backdrop-blur-sm shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary text-base md:text-lg">lightbulb</span>
          <p className="text-[10px] uppercase font-bold text-primary tracking-widest">Clue</p>
        </div>
        <p className="text-xs md:text-sm font-medium leading-tight text-white/90">
          {currentClue || 'A mysterious 5-letter word awaits your guess.'}
        </p>
      </div>
    </div>
  );
};

export default GameArena;
