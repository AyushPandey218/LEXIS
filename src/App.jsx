import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import GameArena from './pages/GameArena';
import VictoryScreen from './pages/VictoryScreen';
import LossScreen from './pages/LossScreen';
import HowToPlay from './pages/HowToPlay';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/game" element={<GameArena />} />
        <Route path="/victory" element={<VictoryScreen />} />
        <Route path="/loss" element={<LossScreen />} />
        <Route path="/how-to-play" element={<HowToPlay />} />
      </Routes>
    </Router>
  );
}

export default App;
