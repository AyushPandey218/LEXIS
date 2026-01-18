// Sound effect utilities using Web Audio API

class SoundEffects {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
  }

  init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playTone(frequency, duration, type = 'sine', volume = 0.3) {
    if (!this.enabled) return;
    
    try {
      this.init();
      
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  // Key press sound
  keyPress() {
    this.playTone(400, 0.05, 'sine', 0.1);
  }

  // Delete/backspace sound
  deleteKey() {
    this.playTone(300, 0.05, 'sine', 0.1);
  }

  // Correct letter in correct position
  correct() {
    this.playTone(800, 0.15, 'sine', 0.2);
  }

  // Letter present but wrong position
  present() {
    this.playTone(600, 0.15, 'sine', 0.15);
  }

  // Letter not in word
  absent() {
    this.playTone(200, 0.1, 'sine', 0.1);
  }

  // Victory celebration sound
  victory() {
    // Play ascending notes
    const notes = [523.25, 587.33, 659.25, 783.99]; // C, D, E, G
    notes.forEach((freq, index) => {
      setTimeout(() => {
        this.playTone(freq, 0.3, 'sine', 0.25);
      }, index * 100);
    });
  }

  // Loss sound
  loss() {
    // Play descending notes
    const notes = [440, 392, 349.23]; // A, G, F
    notes.forEach((freq, index) => {
      setTimeout(() => {
        this.playTone(freq, 0.25, 'sine', 0.2);
      }, index * 100);
    });
  }

  // Invalid word sound
  invalid() {
    this.playTone(150, 0.2, 'sawtooth', 0.15);
  }

  // Submit guess sound
  submit() {
    this.playTone(500, 0.1, 'sine', 0.15);
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  isEnabled() {
    return this.enabled;
  }
}

// Export a singleton instance
export const soundEffects = new SoundEffects();
