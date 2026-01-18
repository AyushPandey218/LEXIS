import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStreak } from '../hooks/useStreak';
import { formatTime } from '../utils/gameLogic';
import { soundEffects } from '../utils/soundEffects';
import Header from '../components/Header';
import Footer from '../components/Footer';

const VictoryScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentStreak, incrementStreak } = useStreak();
  const { word = 'WORD', attempts = 1, time = 0 } = location.state || {};

  useEffect(() => {
    // Increment streak on victory
    incrementStreak();
    // Play victory sound
    soundEffects.victory();
  }, []);

  const handlePlayAgain = () => {
    navigate('/game');
  };

  const handleBackToMenu = () => {
    navigate('/');
  };

  const handleShare = async () => {
    const shareText = `🎉 I solved today's LEXIS puzzle!\n\n📝 Word: ${word}\n⏱️ Time: ${formatTime(time)}\n💡 Attempts: ${attempts}/6\n\nCan you beat my score? Play now at ${window.location.origin}`;

    // Try using Web Share API first (mobile friendly)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'LEXIS - Word Game Victory!',
          text: shareText,
          url: window.location.origin,
        });
      } catch (error) {
        // User cancelled or error occurred
        if (error.name !== 'AbortError') {
          copyToClipboard(shareText);
        }
      }
    } else {
      // Fallback: Copy to clipboard
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('✅ Results copied to clipboard! Share it with your friends!');
    }).catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('✅ Results copied to clipboard! Share it with your friends!');
    });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden w-full max-w-[100vw]">
      {/* Header */}
      <Header showBackButton={true} />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center relative">
      {/* Background Arena (Blurred) */}
      <div className="absolute inset-0 z-0 blur-md opacity-40 scale-105">
        <div className="layout-container flex h-full flex-col">
          <div className="px-4 md:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              <header className="flex items-center justify-between border-b border-solid border-[#20494b] px-4 md:px-10 py-3">
                <div className="flex items-center gap-4 text-white">
                  <div className="size-6 bg-primary rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-background-dark text-sm">grid_view</span>
                  </div>
                  <h2 className="text-white text-lg font-bold">WordQuest</h2>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20"></div>
                  <div className="w-8 h-8 rounded-full bg-primary/20"></div>
                </div>
              </header>
              <div className="grid grid-cols-5 gap-2 p-10 max-w-sm mx-auto">
                {/* Simulated Word Grid */}
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Backdrop Blur */}
      <div className="absolute inset-0 bg-background-dark/60 z-10"></div>

      {/* Victory Results Modal */}
      <div className="relative z-20 w-full max-w-[500px] px-4">
        <div className="glass-panel dark:bg-[#152a2b] bg-white rounded-xl shadow-2xl overflow-hidden border border-primary/20 p-6 sm:p-8 flex flex-col items-center">
          {/* Confetti & Celebration Visuals */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
            <div className="absolute top-0 left-1/4 w-2 h-2 bg-primary rounded-full translate-y-8 rotate-45"></div>
            <div className="absolute top-1/4 right-1/4 w-3 h-1 bg-[#F240A5] rounded-full rotate-12"></div>
            <div className="absolute top-1/2 left-10 w-2 h-4 bg-success-green rounded-full -rotate-45"></div>
            <div className="absolute bottom-1/4 right-10 w-2 h-2 bg-primary rounded-full"></div>
          </div>

          {/* Header Section */}
          <div className="text-center relative">
            <div className="confetti-gradient absolute inset-0 blur-3xl opacity-20 -z-10"></div>
            <h1 className="text-white tracking-[0.15em] sm:tracking-[0.2em] text-[36px] sm:text-[48px] font-bold leading-none victory-glow pb-2">VICTORY</h1>
            <p className="text-primary text-xs sm:text-sm font-medium tracking-widest uppercase mb-6 sm:mb-8">Puzzle Solved</p>
          </div>

          {/* Target Word Display */}
          <div className="w-full mb-6 sm:mb-8">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30 rounded-xl p-4 sm:p-6 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <p className="text-primary/70 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1">The Guessed Word</p>
              <div className="flex items-center justify-between">
                <h2 className="text-white text-3xl sm:text-4xl font-bold tracking-tight">{word}</h2>
                <span className="material-symbols-outlined text-primary text-2xl sm:text-3xl">verified</span>
              </div>
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full mb-8 sm:mb-10 max-w-md mx-auto">
            <div className="flex flex-col items-center justify-center bg-primary/5 border border-[#2e686b]/40 rounded-lg p-4 sm:p-5 transition-all hover:border-primary/50">
              <span className="material-symbols-outlined text-primary/70 mb-2 text-xl sm:text-2xl">schedule</span>
              <p className="text-white/60 text-[10px] sm:text-xs font-medium uppercase tracking-wider">Time</p>
              <p className="text-white text-lg sm:text-xl font-bold">{formatTime(time)}</p>
            </div>
            <div className="flex flex-col items-center justify-center bg-primary/5 border border-[#2e686b]/40 rounded-lg p-4 sm:p-5 transition-all hover:border-primary/50">
              <span className="material-symbols-outlined text-primary/70 mb-2 text-xl sm:text-2xl">lightbulb</span>
              <p className="text-white/60 text-[10px] sm:text-xs font-medium uppercase tracking-wider">Attempts</p>
              <p className="text-white text-lg sm:text-xl font-bold">{attempts} / 6</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 sm:gap-3 w-full">
            <button 
              onClick={handlePlayAgain}
              className="flex w-full items-center justify-center gap-2 sm:gap-3 bg-primary hover:bg-[#00d8e4] text-background-dark py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base transition-all transform hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(0,194,204,0.3)]"
            >
              <span className="material-symbols-outlined font-bold">play_arrow</span>
              PLAY AGAIN
            </button>
            
            {/* Share Button */}
            <button 
              onClick={handleShare}
              className="flex w-full items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-primary to-[#00d8e4] hover:from-[#00d8e4] hover:to-primary text-white py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base transition-all transform hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(0,194,204,0.2)]"
            >
              <span className="material-symbols-outlined">share</span>
              SHARE RESULTS
            </button>
            
            <button 
              onClick={handleBackToMenu}
              className="flex w-full items-center justify-center gap-2 sm:gap-3 bg-transparent border border-primary/40 hover:border-primary text-white py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base transition-all hover:bg-primary/5"
            >
              <span className="material-symbols-outlined">home</span>
              BACK TO MENU
            </button>
          </div>

          {/* Footer Meta */}
          <p className="mt-4 sm:mt-6 text-white/40 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest flex items-center gap-2">
            <span className="w-1 h-1 bg-primary/40 rounded-full"></span>
            Next Challenge Awaits
            <span className="w-1 h-1 bg-primary/40 rounded-full"></span>
          </p>
        </div>
      </div>

      {/* Subtle Floating Particles */}
      <div className="fixed top-20 right-[20%] w-32 h-32 bg-primary/10 rounded-full blur-[60px] pointer-events-none"></div>
      <div className="fixed bottom-20 left-[15%] w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default VictoryScreen;
