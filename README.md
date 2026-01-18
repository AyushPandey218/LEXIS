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
word-game-react/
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
cd word-game-react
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

## Building for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/word-game-react",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

## Customization

### Adding More Words

Edit `src/utils/wordList.js` and add words to the `WORD_LIST` array:

```javascript
export const WORD_LIST = [
  'CLOUD', 'PIXEL', 'STORM',
  // Add your words here
];
```

### Changing Colors

Update the Tailwind config in `index.html`:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        "primary": "#00c2cc", // Change this
        // ...
      }
    }
  }
}
```

### Modifying Game Rules

Edit constants in `src/utils/gameLogic.js`:

```javascript
export const WORD_LENGTH = 5;    // Change word length
export const MAX_ATTEMPTS = 6;   // Change max attempts
```

## Features Implemented

- ✅ React + Vite setup
- ✅ React Router for navigation
- ✅ Landing page with difficulty selection
- ✅ Main game arena with word grid
- ✅ Virtual keyboard with color feedback
- ✅ Physical keyboard support
- ✅ Word validation and tile coloring
- ✅ Victory screen with stats
- ✅ Loss screen with correct word reveal
- ✅ Streak tracking with localStorage
- ✅ Timer functionality
- ✅ Responsive design
- ✅ Smooth animations and transitions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT License - Feel free to use this project for learning or personal use.

## Credits

Original design inspiration from the HTML prototypes.
Built with ❤️ using React and Vite.

---

**Enjoy playing LEXIS!** 🎮✨
