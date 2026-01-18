import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HowToPlay = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col overflow-x-hidden w-full max-w-[100vw]">
      {/* Header */}
      <Header showBackButton={true} />

      {/* Main Content */}
      <main className="flex-1 flex justify-center py-6 md:py-10 px-4">
        <div className="max-w-[640px] w-full bg-white dark:bg-card-dark rounded-xl shadow-2xl border border-slate-200 dark:border-[#244747] overflow-hidden flex flex-col my-auto">
          {/* Headline */}
          <div className="pt-10 pb-6 px-8 text-center">
            <h1 className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight mb-2">How to Play</h1>
            <div className="h-1 w-12 bg-primary mx-auto rounded-full"></div>
          </div>

          {/* Main Content */}
          <div className="px-8 pb-10 space-y-8">
            {/* Basic Rules */}
            <div className="text-center space-y-3">
              <p className="text-slate-900 dark:text-white text-lg font-medium">
                Guess the hidden word in <span className="text-primary font-bold">6 tries</span>.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Each guess must be a valid 5-letter word. Hit the enter button to submit. After each guess, 
                the color of the tiles will change to show how close your guess was to the word.
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-[#244747] pt-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Examples</h3>
              
              {/* Example 1: Green */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-2">
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg bg-[#00C2CC] text-white font-bold text-xl">W</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">O</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">R</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">D</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">S</div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-bold">W</span> is in the word and in the <span className="text-[#00C2CC] font-bold">correct spot</span>.
                </p>
              </div>

              {/* Example 2: Yellow */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-2">
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">L</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">I</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg bg-[#EAB308] text-white font-bold text-xl">G</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">H</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">T</div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-bold">G</span> is in the word but in the <span className="text-[#EAB308] font-bold">wrong spot</span>.
                </p>
              </div>

              {/* Example 3: Gray */}
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">V</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">A</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">G</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg bg-[#6B7280] text-white font-bold text-xl">U</div>
                  <div className="tile w-12 h-12 flex items-center justify-center rounded-lg border-2 border-slate-300 dark:border-[#244747] text-slate-900 dark:text-white font-bold text-xl">E</div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-bold">U</span> is <span className="text-slate-600 dark:text-slate-500 font-bold">not in the word</span> in any spot.
                </p>
              </div>
            </div>

            {/* Footer Info */}
            <div className="bg-primary/5 dark:bg-primary/10 p-4 rounded-lg border border-primary/20 text-center">
              <p className="text-sm font-medium text-primary">💡 A helpful clue is provided for each word!</p>
            </div>

            {/* Action Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={() => navigate('/')}
                className="bg-primary hover:bg-primary/80 text-white font-extrabold text-lg px-12 py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-primary/20 w-full sm:w-auto"
              >
                Got It!
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HowToPlay;
