import { useState, useEffect } from 'react';

const STORAGE_KEY = 'lexis_streak_data';

/**
 * Custom hook to manage streak system with localStorage
 * Tracks current streak, max streak, and last played date
 * Only allows one streak update per day
 */
export const useStreak = () => {
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    maxStreak: 0,
    lastPlayedDate: null,
    updatedToday: false
  });

  // Load streak data from localStorage on mount
  useEffect(() => {
    const loadStreakData = () => {
      try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
          const parsed = JSON.parse(storedData);
          const today = new Date().toDateString();
          const updatedToday = parsed.lastPlayedDate === today;
          
          setStreakData({
            ...parsed,
            updatedToday
          });
        }
      } catch (error) {
        console.error('Error loading streak data:', error);
      }
    };

    loadStreakData();
  }, []);

  // Save streak data to localStorage
  const saveStreakData = (data) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStreakData({ ...data, updatedToday: true });
    } catch (error) {
      console.error('Error saving streak data:', error);
    }
  };

  // Increment streak on win
  const incrementStreak = () => {
    const today = new Date().toDateString();
    
    // Check if already updated today
    if (streakData.lastPlayedDate === today) {
      return false; // Already updated today
    }

    const newStreak = streakData.currentStreak + 1;
    const newMaxStreak = Math.max(newStreak, streakData.maxStreak);

    const newData = {
      currentStreak: newStreak,
      maxStreak: newMaxStreak,
      lastPlayedDate: today
    };

    saveStreakData(newData);
    return true;
  };

  // Reset streak on loss
  const resetStreak = () => {
    const today = new Date().toDateString();
    
    // Check if already updated today
    if (streakData.lastPlayedDate === today) {
      return false; // Already updated today
    }

    const newData = {
      currentStreak: 0,
      maxStreak: streakData.maxStreak,
      lastPlayedDate: today
    };

    saveStreakData(newData);
    return true;
  };

  // Check if streak can be updated today
  const canUpdateToday = () => {
    const today = new Date().toDateString();
    return streakData.lastPlayedDate !== today;
  };

  return {
    currentStreak: streakData.currentStreak,
    maxStreak: streakData.maxStreak,
    incrementStreak,
    resetStreak,
    canUpdateToday,
    updatedToday: streakData.updatedToday
  };
};
