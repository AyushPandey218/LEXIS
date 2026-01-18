// Game logic utilities

export const WORD_LENGTH = 5;
export const MAX_ATTEMPTS = 6;

// Tile states
export const TILE_STATUS = {
  CORRECT: 'correct',
  PRESENT: 'present',
  ABSENT: 'absent',
  EMPTY: 'empty',
  CURRENT: 'current'
};

/**
 * Validate a guess and return the status of each letter
 * @param {string} guess - The guessed word
 * @param {string} target - The target word
 * @returns {Array} Array of objects with letter and status
 */
export const validateGuess = (guess, target) => {
  const guessArray = guess.toUpperCase().split('');
  const targetArray = target.toUpperCase().split('');
  const result = [];
  
  // Create a frequency map of letters in the target word
  const targetLetterCount = {};
  targetArray.forEach(letter => {
    targetLetterCount[letter] = (targetLetterCount[letter] || 0) + 1;
  });
  
  // First pass: mark correct letters
  guessArray.forEach((letter, index) => {
    if (letter === targetArray[index]) {
      result[index] = { letter, status: TILE_STATUS.CORRECT };
      targetLetterCount[letter]--;
    } else {
      result[index] = { letter, status: null };
    }
  });
  
  // Second pass: mark present and absent letters
  guessArray.forEach((letter, index) => {
    if (result[index].status === null) {
      if (targetLetterCount[letter] && targetLetterCount[letter] > 0) {
        result[index].status = TILE_STATUS.PRESENT;
        targetLetterCount[letter]--;
      } else {
        result[index].status = TILE_STATUS.ABSENT;
      }
    }
  });
  
  return result;
};

/**
 * Check if a word is valid (5 letters)
 * @param {string} word 
 * @returns {boolean}
 */
export const isValidWord = (word) => {
  return word.length === WORD_LENGTH && /^[A-Z]+$/i.test(word);
};

/**
 * Get keyboard key status based on guesses
 * @param {Array} guesses - Array of validated guesses
 * @returns {Object} Object mapping letters to their status
 */
export const getKeyboardStatus = (guesses) => {
  const keyStatus = {};
  
  guesses.forEach(guess => {
    guess.forEach(({ letter, status }) => {
      // Priority: correct > present > absent
      if (!keyStatus[letter] || 
          (status === TILE_STATUS.CORRECT) ||
          (status === TILE_STATUS.PRESENT && keyStatus[letter] !== TILE_STATUS.CORRECT)) {
        keyStatus[letter] = status;
      }
    });
  });
  
  return keyStatus;
};

/**
 * Format time in MM:SS
 * @param {number} seconds 
 * @returns {string}
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
