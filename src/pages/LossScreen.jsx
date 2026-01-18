import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStreak } from '../hooks/useStreak';
import { formatTime } from '../utils/gameLogic';
import { soundEffects } from '../utils/soundEffects';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LossScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { resetStreak } = useStreak();
  const { word = 'PIXEL', attempts = 6, time = 0 } = location.state || {};

  useEffect(() => {
    // Reset streak on loss
    resetStreak();
    // Play loss sound
    soundEffects.loss();
  }, []);

  const handleTryAgain = () => {
    navigate('/game');
  };

  const handleBackToMenu = () => {
    navigate('/');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden font-display w-full max-w-[100vw]">
      {/* Header */}
      <Header showBackButton={true} />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center relative">
      {/* Blurred Game Arena Background Mockup */}
      <div className="absolute inset-0 z-0 flex flex-col p-4 md:p-10 opacity-40 blur-sm pointer-events-none">
        <header className="flex justify-between items-center mb-20">
          <div className="h-8 w-32 bg-gray-300 dark:bg-card-dark rounded-md"></div>
          <div className="flex gap-4">
            <div className="h-10 w-10 bg-gray-300 dark:bg-card-dark rounded-xl"></div>
            <div className="h-10 w-10 bg-gray-300 dark:bg-card-dark rounded-xl"></div>
          </div>
        </header>
        <div className="grid grid-cols-5 gap-3 max-w-md mx-auto">
          {/* Row 1 */}
          <div className="aspect-square border-2 border-primary/40 rounded-lg flex items-center justify-center text-3xl font-bold text-primary/50">L</div>
          <div className="aspect-square border-2 border-primary/40 rounded-lg flex items-center justify-center text-3xl font-bold text-primary/50">E</div>
          <div className="aspect-square border-2 border-primary/40 rounded-lg flex items-center justify-center text-3xl font-bold text-primary/50">M</div>
          <div className="aspect-square border-2 border-primary/40 rounded-lg flex items-center justify-center text-3xl font-bold text-primary/50">O</div>
          <div className="aspect-square border-2 border-primary/40 rounded-lg flex items-center justify-center text-3xl font-bold text-primary/50">N</div>
          {/* Empty rows */}
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-square border-2 border-gray-400 dark:border-card-dark rounded-lg"></div>
          ))}
        </div>
      </div>

      {/* Modal Overlay Container */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/40">
        <div className="layout-content-container flex flex-col max-w-[480px] w-full bg-background-light dark:bg-background-dark rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden">
          {/* Top Nav Style Header */}
          <header className="flex items-center justify-between border-b border-solid border-gray-200 dark:border-[#432a28] px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center gap-2 sm:gap-3 text-primary">
              <span className="material-symbols-outlined text-xl sm:text-2xl">heart_broken</span>
              <h2 className="text-gray-900 dark:text-white text-base sm:text-lg font-bold leading-tight tracking-tight">Game Over</h2>
            </div>
            <button 
              onClick={handleBackToMenu}
              className="flex items-center justify-center rounded-xl h-8 w-8 sm:h-9 sm:w-9 bg-gray-200 dark:bg-[#432a28] text-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-[#523533] transition-colors"
              title="Back to Menu"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">close</span>
            </button>
          </header>

          {/* Main Content */}
          <div className="px-6 sm:px-8 py-8 sm:py-10 flex flex-col items-center">
            {/* Headline Text */}
            <h1 className="text-gray-900 dark:text-white tracking-tight text-[28px] sm:text-[36px] font-black leading-tight text-center pb-2">Nice Try!</h1>
            {/* Title Text */}
            <h2 className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-medium uppercase tracking-[0.1em] text-center pb-4 sm:pb-6">
              The correct word was:
            </h2>
            {/* Word Display */}
            <div className="w-full bg-gray-100 dark:bg-card-dark p-4 sm:p-6 rounded-xl border-2 border-dashed border-primary/30 flex justify-center mb-6 sm:mb-8">
              <p className="text-primary text-3xl sm:text-5xl font-black leading-tight tracking-[0.15em] uppercase">{word}</p>
            </div>

            {/* Stats Grid */}
            <div className="flex w-full gap-3 sm:gap-4 mb-8 sm:mb-10">
              <div className="flex flex-1 flex-col gap-1 rounded-xl p-4 sm:p-5 bg-gray-50 dark:bg-transparent border border-gray-200 dark:border-[#603c39]">
                <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Guesses Made</p>
                <p className="text-gray-900 dark:text-white text-2xl sm:text-3xl font-bold leading-tight">{attempts} / 6</p>
              </div>
              <div className="flex flex-1 flex-col gap-1 rounded-xl p-4 sm:p-5 bg-gray-50 dark:bg-transparent border border-gray-200 dark:border-[#603c39]">
                <p className="text-gray-500 dark:text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Time Elapsed</p>
                <p className="text-gray-900 dark:text-white text-2xl sm:text-3xl font-bold leading-tight">{formatTime(time)}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col w-full gap-2 sm:gap-3">
              <button 
                onClick={handleTryAgain}
                className="w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 sm:h-14 bg-primary text-white gap-2 text-sm sm:text-base font-bold leading-normal tracking-wide shadow-lg shadow-primary/20 hover:brightness-110 transition-all"
              >
                <span className="material-symbols-outlined">refresh</span>
                TRY AGAIN
              </button>
              <button 
                onClick={handleBackToMenu}
                className="w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 sm:h-14 bg-gray-200 dark:bg-[#432a28] text-gray-700 dark:text-white gap-2 text-sm sm:text-base font-bold leading-normal tracking-wide hover:bg-gray-300 dark:hover:bg-[#523533] transition-all"
              >
                <span className="material-symbols-outlined">menu</span>
                BACK TO MENU
              </button>
            </div>
          </div>

          {/* Footer Decorative Element */}
          <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
        </div>
      </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LossScreen;
