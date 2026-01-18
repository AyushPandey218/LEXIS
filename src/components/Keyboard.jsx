import { TILE_STATUS } from '../utils/gameLogic';

const KEYBOARD_LAYOUT = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
];

const Keyboard = ({ onKeyPress, keyStatus }) => {
  const getKeyClass = (key) => {
    const status = keyStatus[key];
    const baseClass = "key-cap flex-1 border transition-all";
    
    if (status === TILE_STATUS.CORRECT) {
      return `${baseClass} tile-correct`;
    } else if (status === TILE_STATUS.PRESENT) {
      return `${baseClass} tile-present`;
    } else if (status === TILE_STATUS.ABSENT) {
      return `${baseClass} tile-absent opacity-50`;
    } else {
      return `${baseClass} bg-slate-panel/40 dark:bg-slate-panel/60 border-white/10 hover:border-primary/50`;
    }
  };

  const handleKeyClick = (key) => {
    onKeyPress(key);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col gap-1.5 sm:gap-2.5 p-3 sm:p-6 rounded-2xl bg-slate-panel/20 border border-white/5">
      {/* Row 1 */}
      <div className="flex justify-center gap-1 sm:gap-2">
        {KEYBOARD_LAYOUT[0].map((key) => (
          <div
            key={key}
            className={getKeyClass(key)}
            onClick={() => handleKeyClick(key)}
          >
            {key}
          </div>
        ))}
      </div>

      {/* Row 2 */}
      <div className="flex justify-center gap-1 sm:gap-2 px-2 sm:px-6">
        {KEYBOARD_LAYOUT[1].map((key) => (
          <div
            key={key}
            className={getKeyClass(key)}
            onClick={() => handleKeyClick(key)}
          >
            {key}
          </div>
        ))}
      </div>

      {/* Row 3 */}
      <div className="flex justify-center gap-1 sm:gap-2">
        {KEYBOARD_LAYOUT[2].map((key) => (
          <div
            key={key}
            className={
              key === 'ENTER' || key === 'BACKSPACE'
                ? `key-cap flex-[1.5] ${key === 'ENTER' ? 'bg-primary/20 text-primary border-primary/30' : 'bg-slate-panel/40 dark:bg-slate-panel/60 border-white/10'} uppercase text-[10px] sm:text-xs`
                : getKeyClass(key)
            }
            onClick={() => handleKeyClick(key)}
          >
            {key === 'BACKSPACE' ? (
              <span className="material-symbols-outlined text-base sm:text-xl">backspace</span>
            ) : (
              key
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Keyboard;
