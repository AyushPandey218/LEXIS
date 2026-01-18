import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStreak } from '../hooks/useStreak';
import SocialLinks from '../components/SocialLinks';

const LandingPage = () => {
  const navigate = useNavigate();
  const { currentStreak } = useStreak();
  const [difficulty, setDifficulty] = useState('Medium');

  const handlePlayNow = () => {
    navigate('/game', { state: { difficulty } });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white selection:bg-primary/30 selection:text-primary min-h-screen flex flex-col relative overflow-x-hidden w-full max-w-[100vw]">
      {/* Subtle Letter Tile Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10 letter-tile-bg">
        <div className="grid grid-cols-12 gap-4 p-8">
          {/* Mock Letter Tiles */}
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">A</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">W</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">O</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">R</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">D</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">S</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">L</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">E</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">X</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">I</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">C</div>
          <div className="aspect-square border border-primary/20 flex items-center justify-center text-4xl font-bold">A</div>
        </div>
      </div>

      {/* Top Navigation Bar */}
      <div className="relative z-10 w-full flex justify-center py-5">
        <div className="max-w-[1200px] w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/40">
              <svg className="text-primary size-6" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.015em] uppercase">Lexis</h2>
          </div>
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            <a 
              href="https://buymeacoffee.com/ayush_wg218"
              title="Support on Buy Me a Coffee" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-yellow-500 font-bold text-sm uppercase tracking-wider hover:bg-yellow-500/20 hover:border-yellow-500/50 transition-all"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.216 6.415l-.132-.666c-.119-.598-.388-1.163-1.001-1.379-.197-.069-.42-.098-.57-.241-.152-.143-.196-.366-.231-.572-.065-.378-.125-.756-.192-1.133-.057-.325-.102-.69-.25-.987-.195-.4-.597-.634-.996-.788a5.723 5.723 0 00-.626-.194c-1-.263-2.05-.36-3.077-.416a25.834 25.834 0 00-3.7.062c-.915.083-1.88.184-2.75.5-.318.116-.646.256-.888.501-.297.302-.393.77-.177 1.146.154.267.415.456.692.58.36.162.737.284 1.123.366 1.075.238 2.189.331 3.287.37 1.218.05 2.437.01 3.65-.118.299-.033.598-.073.896-.119.352-.054.578-.513.474-.834-.124-.383-.457-.531-.834-.473-.466.074-.96.108-1.382.146-1.177.08-2.358.082-3.536.006a22.228 22.228 0 01-1.157-.107c-.086-.01-.18-.025-.258-.036-.243-.036-.484-.08-.724-.13-.111-.027-.111-.185 0-.212h.005c.277-.06.557-.108.838-.147h.002c.131-.009.263-.032.394-.048a25.076 25.076 0 013.426-.12c.674.019 1.347.067 2.017.144l.228.031c.267.04.533.088.798.145.392.085.895.113 1.07.542.055.137.08.288.111.431l.319 1.484a.237.237 0 01-.199.284h-.003c-.037.006-.075.01-.112.015a36.704 36.704 0 01-4.743.295 37.059 37.059 0 01-4.699-.304c-.14-.017-.293-.042-.417-.06-.326-.048-.649-.108-.973-.161-.393-.065-.768-.032-1.123.161-.29.16-.527.404-.675.701-.154.316-.199.66-.267 1-.069.34-.176.707-.135 1.056.087.753.613 1.365 1.37 1.502a39.69 39.69 0 0011.343.376.483.483 0 01.535.53l-.071.697-1.018 9.907c-.041.41-.047.832-.125 1.237-.122.637-.553 1.028-1.182 1.171-.577.131-1.165.2-1.756.205-.656.004-1.31-.025-1.966-.022-.699.004-1.556-.06-2.095-.58-.475-.458-.54-1.174-.605-1.793l-.731-7.013-.322-3.094c-.037-.351-.286-.695-.678-.678-.336.015-.718.3-.678.679l.228 2.185.949 9.112c.147 1.344 1.174 2.068 2.446 2.272.742.12 1.503.144 2.257.156.966.016 1.942.053 2.892-.122 1.408-.258 2.465-1.198 2.616-2.657.34-3.332.683-6.663 1.024-9.995l.215-2.087a.484.484 0 01.39-.426c.402-.078.787-.212 1.074-.518.455-.488.546-1.124.385-1.766zm-1.478.772c-.145.137-.363.201-.578.233-2.416.359-4.866.54-7.308.46-1.748-.06-3.477-.254-5.207-.498-.17-.024-.353-.055-.47-.18-.22-.236-.111-.71-.054-.995.052-.26.152-.609.463-.646.484-.057 1.046.148 1.526.22.577.088 1.156.159 1.737.212 2.48.226 5.002.19 7.472-.14.45-.06.899-.13 1.345-.21.399-.072.84-.206 1.08.206.166.281.188.657.162.974a.544.544 0 01-.169.364zm-6.159 3.9c-.862.37-1.84.788-3.109.788a5.884 5.884 0 01-1.569-.217l.877 9.004c.065.78.717 1.38 1.5 1.38 0 0 1.243.065 1.658.065.447 0 1.786-.065 1.786-.065.783 0 1.434-.6 1.499-1.38l.94-9.95a3.996 3.996 0 00-1.322-.238c-.826 0-1.491.284-2.26.613z"/>
              </svg>
              <span className="hidden sm:inline">Support</span>
            </a>
            
            <SocialLinks />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 grow flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-[640px] flex flex-col items-center gap-12">
          {/* Logo Section */}
          <div className="text-center space-y-2">
            <h1 className="text-white tracking-[0.2em] text-[56px] md:text-[84px] font-bold leading-none px-4 text-center">LEXIS</h1>
            <p className="text-primary font-medium tracking-widest uppercase text-sm">Unlock your vocabulary</p>
          </div>

          {/* Bento Box Game Menu */}
          <div className="w-full bg-surface-dark/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col gap-8">
            {/* Difficulty Selection */}
            <div className="space-y-4">
              <h4 className="text-primary/70 text-xs font-bold leading-normal tracking-[0.3em] uppercase text-center">Select Complexity</h4>
              <div className="flex">
                <div className="flex h-14 flex-1 items-center justify-center rounded-2xl bg-accent-dark/50 border border-white/5 p-1.5">
                  <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-xl px-2 transition-all ${difficulty === 'Easy' ? 'bg-background-dark text-white' : 'text-primary/60'} text-sm font-bold uppercase tracking-widest`}>
                    <span className="truncate">Easy</span>
                    <input 
                      className="invisible w-0" 
                      name="difficulty" 
                      type="radio" 
                      value="Easy"
                      checked={difficulty === 'Easy'}
                      onChange={(e) => setDifficulty(e.target.value)}
                    />
                  </label>
                  <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-xl px-2 transition-all ${difficulty === 'Medium' ? 'bg-background-dark text-white' : 'text-primary/60'} text-sm font-bold uppercase tracking-widest`}>
                    <span className="truncate">Medium</span>
                    <input 
                      className="invisible w-0" 
                      name="difficulty" 
                      type="radio" 
                      value="Medium"
                      checked={difficulty === 'Medium'}
                      onChange={(e) => setDifficulty(e.target.value)}
                    />
                  </label>
                  <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-xl px-2 transition-all ${difficulty === 'Hard' ? 'bg-background-dark text-white' : 'text-primary/60'} text-sm font-bold uppercase tracking-widest`}>
                    <span className="truncate">Hard</span>
                    <input 
                      className="invisible w-0" 
                      name="difficulty" 
                      type="radio" 
                      value="Hard"
                      checked={difficulty === 'Hard'}
                      onChange={(e) => setDifficulty(e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="flex flex-col gap-4">
              <button 
                onClick={handlePlayNow}
                className="group relative w-full flex cursor-pointer items-center justify-center overflow-hidden rounded-2xl h-16 bg-primary text-background-dark text-xl font-bold leading-normal tracking-[0.1em] hover:shadow-[0_0_30px_rgba(0,194,204,0.4)] transition-all active:scale-[0.98]"
              >
                <span className="relative z-10 uppercase">Play Now</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </button>
              <button 
                onClick={() => navigate('/how-to-play')}
                className="w-full flex cursor-pointer items-center justify-center rounded-2xl h-14 border border-primary/30 text-primary text-sm font-bold uppercase tracking-widest hover:bg-primary/10 transition-colors gap-2"
              >
                <span className="material-symbols-outlined text-lg">help_outline</span>
                How to Play
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Visual Accents */}
      <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed top-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <footer className="relative z-10 w-full flex justify-center py-8">
        <p className="text-white/60 text-sm font-medium flex items-center gap-2">
          Developed with <span className="text-red-500 text-lg">❤️</span> by <span className="text-primary font-bold">Ayush Pandey</span>
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
