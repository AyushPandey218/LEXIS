# LEXIS - Word Guessing Game

A modern React word guessing game built with React + Vite, featuring a beautiful UI with Tailwind CSS, complete game logic, and streak tracking using localStorage.

## Features

- 🎮 **Full Game Logic**: 5-letter word guessing with 6 attempts
- 🎨 **Beautiful UI**: Exact replication of original HTML design with Tailwind CSS
- ⌨️ **Dual Keyboard Support**: Physical keyboard and on-screen keyboard
- 🔥 **Streak System**: Track your winning streak with localStorage persistence
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎯 **Color-Coded Feedback**: Green (correct), yellow (present), gray (absent)
- 🏆 **Victory & Loss Screens**: Dedicated screens with stats and replay options
- 🚀 **Fast Performance**: Built with Vite for lightning-fast development and build

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Styling (via CDN)
- **Material Symbols** - Icons
- **localStorage** - Persistent data storage

## Project Structure

```
LEXIS/
├── src/
│   ├── components/
│   │   ├── Keyboard.jsx          # On-screen keyboard component
│   │   └── WordGrid.jsx           # Game grid component
│   ├── pages/
│   │   ├── LandingPage.jsx        # Home screen
│   │   ├── GameArena.jsx          # Main game screen
│   │   ├── VictoryScreen.jsx      # Win screen
│   │   └── LossScreen.jsx         # Loss screen
│   ├── hooks/
│   │   └── useStreak.js           # Custom hook for streak management
│   ├── utils/
│   │   ├── wordList.js            # Word bank and random selection
│   │   └── gameLogic.js           # Game validation and logic
│   ├── styles/
│   │   └── global.css             # Global styles and animations
│   ├── App.jsx                    # Main app with routing
│   └── main.jsx                   # Entry point
├── index.html                     # HTML template with Tailwind CDN
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd LEXIS
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## Game Rules

1. **Objective**: Guess the 5-letter word in 6 attempts or less
2. **How to Play**:
   - Type your guess using your keyboard or click the on-screen keyboard
   - Press ENTER to submit your guess
   - Use BACKSPACE to delete letters
3. **Color Feedback**:
   - 🟦 **Cyan (Correct)**: Letter is in the word and in the correct position
   - 🟨 **Yellow (Present)**: Letter is in the word but in the wrong position
   - ⬛ **Gray (Absent)**: Letter is not in the word
4. **Streak System**:
   - Win games to increase your streak
   - Lose a game to reset your streak
   - Only one streak update per day allowed

