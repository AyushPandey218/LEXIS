<p align="center">
  <img src="docs/assets/banner.png" alt="LEXIS — find the hidden five-letter word in six tries, with a clue when you need one" width="100%">
</p>

<p align="center">
  <a href="https://lexis-sigma.vercel.app/"><img alt="Play now" src="https://img.shields.io/badge/play-lexis--sigma.vercel.app-22d3da?style=for-the-badge&labelColor=08151a"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-8fd3ff?style=for-the-badge&logo=react&logoColor=white&labelColor=08151a">
  <img alt="Vite 7" src="https://img.shields.io/badge/Vite-7-c9a6ff?style=for-the-badge&logo=vite&logoColor=white&labelColor=08151a">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-CSS-7ee0b0?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=08151a">
</p>

<p align="center">
  <b>Unlock your vocabulary.</b><br>
  A word-guessing game inspired by Wordle: six tries, five letters, one clue.
</p>

<p align="center">
  <a href="https://lexis-sigma.vercel.app/"><b>▶ Play LEXIS</b></a>
  &nbsp;·&nbsp;
  <a href="#-how-to-play">How to play</a>
  &nbsp;·&nbsp;
  <a href="#-develop">Run it locally</a>
</p>

<table>
  <tr>
    <td width="58%" valign="middle">
      <a href="https://lexis-sigma.vercel.app/"><img src="docs/assets/preview.webp" alt="LEXIS home page and a game in progress on a phone" width="100%"></a>
    </td>
    <td width="42%" valign="middle">
      <h2>Five letters.<br>Six tries.</h2>
      <p>🔤 100 words, each with a clue<br>⏱️ Timer and daily streak<br>📱 Plays on desktop and phone</p>
    </td>
  </tr>
</table>

---

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎯 Colour-coded feedback</h3>
      After every guess, each letter lights up: cyan if it's in the right spot, yellow if it's in the word but somewhere else, grey if it isn't there at all.
    </td>
    <td width="50%" valign="top">
      <h3>💡 A clue for every word</h3>
      Each of the 100 words comes with a short hint, shown beside the board when you need a nudge.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>⌨️ Type or tap</h3>
      Use your physical keyboard or the on-screen one, which colours its keys as you learn more about the word.
    </td>
    <td valign="top">
      <h3>🔥 Streaks</h3>
      Win to grow your streak, lose and it resets. It's saved in your browser and counts once per day.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3>🏁 Victory and loss screens</h3>
      See the word, your time and attempts, then play again or share your result.
    </td>
    <td valign="top">
      <h3>🔊 Little touches</h3>
      Sound effects you can switch off, a game timer, and a How to Play guide with examples.
    </td>
  </tr>
</table>

## 📱 Screens

<p align="center">
  <img src="docs/assets/phone-landing.webp" width="23%" alt="Home: choose a level and press Play Now">
  <img src="docs/assets/phone-game.webp" width="23%" alt="Game: two guesses in, with the clue and coloured keyboard">
  <img src="docs/assets/phone-victory.webp" width="23%" alt="Victory: the word, time and attempts">
  <img src="docs/assets/phone-how-to-play.webp" width="23%" alt="How to Play with examples">
</p>
<p align="center"><sub>Home · Game · Victory · How to play</sub></p>

<p align="center">
  <img src="docs/assets/screen-game.webp" width="80%" alt="A game in progress on desktop">
</p>

## 🎮 How to play

| Rule | How it works |
|---|---|
| **Goal** | Guess the hidden five-letter word in six tries or fewer. |
| **Guess** | Type a word and press **Enter**; **Backspace** deletes a letter. |
| **🟦 Cyan** | The letter is in the word, in the right spot. |
| **🟨 Yellow** | The letter is in the word, but in a different spot. |
| **⬛ Grey** | The letter isn't in the word. |
| **Streak** | Wins add to it, a loss resets it, and it updates once per day. |

## 🛠️ Built with

| Part | Tool |
|---|---|
| App | React 19, React Router 7, Vite 7 |
| Styling | Tailwind CSS (via CDN), Space Grotesk and Noto Sans, Material Symbols icons |
| Game | Plain JavaScript game logic (`src/utils/gameLogic.js`) and a 100-word list with clues |
| Storage | `localStorage` for the streak — no account, no server |
| Hosting | Vercel |

## 👩‍💻 Develop

Needs Node.js 18+.

```bash
git clone https://github.com/AyushPandey218/LEXIS.git
cd LEXIS
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

<details>
<summary><b>Project layout</b></summary>

```text
src/components/   Header, Footer, WordGrid, Keyboard, SocialLinks
src/pages/        Landing, GameArena, Victory, Loss, How to Play
src/hooks/        useStreak (localStorage streaks)
src/utils/        gameLogic, wordList (words + clues), soundEffects
src/styles/       Global styles and animations
```
</details>

## 📄 Licence

No licence has been chosen yet, so all rights are reserved by default.

<p align="center"><sub>LEXIS · UNLOCK YOUR VOCABULARY · built by <a href="https://github.com/AyushPandey218">Ayush Pandey</a></sub></p>
