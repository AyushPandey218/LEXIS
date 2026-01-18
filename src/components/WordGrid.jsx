import { TILE_STATUS, MAX_ATTEMPTS, WORD_LENGTH } from '../utils/gameLogic';

const WordGrid = ({ guesses, currentGuess, currentRow }) => {
  const renderTile = (rowIndex, colIndex) => {
    // If this is a completed guess
    if (rowIndex < guesses.length && guesses[rowIndex][colIndex]) {
      const { letter, status } = guesses[rowIndex][colIndex];
      let tileClass = 'letter-grid-tile rounded-lg transform transition-all duration-300 ';
      
      if (status === TILE_STATUS.CORRECT) {
        tileClass += 'tile-correct shadow-[0_0_15px_rgba(0,194,204,0.3)] animate-[flipIn_0.5s_ease]';
      } else if (status === TILE_STATUS.PRESENT) {
        tileClass += 'tile-present shadow-[0_0_10px_rgba(234,179,8,0.2)] animate-[flipIn_0.5s_ease]';
      } else if (status === TILE_STATUS.ABSENT) {
        tileClass += 'tile-absent opacity-80 animate-[flipIn_0.5s_ease]';
      }
      
      return (
        <div 
          key={colIndex} 
          className={tileClass}
          style={{ animationDelay: `${colIndex * 100}ms` }}
        >
          {letter}
        </div>
      );
    }
    
    // If this is the current row
    if (rowIndex === currentRow && colIndex < currentGuess.length) {
      return (
        <div 
          key={colIndex} 
          className="letter-grid-tile rounded-lg border-primary bg-primary/5 text-primary animate-[popIn_0.1s_ease]"
        >
          {currentGuess[colIndex]}
        </div>
      );
    }
    
    // Empty tile on current row
    if (rowIndex === currentRow) {
      return <div key={colIndex} className="letter-grid-tile rounded-lg border-white/10 transition-all"></div>;
    }
    
    // Empty tile
    return <div key={colIndex} className="letter-grid-tile rounded-lg border-white/5 bg-white/[0.02] transition-all"></div>;
  };

  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-md w-full px-4 sm:px-0">
      {Array.from({ length: MAX_ATTEMPTS }).map((_, rowIndex) => (
        Array.from({ length: WORD_LENGTH }).map((_, colIndex) => 
          renderTile(rowIndex, colIndex)
        )
      ))}
    </div>
  );
};

export default WordGrid;
