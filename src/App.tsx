import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import HomePage from './components/HomePage';
import Quiz from './components/Quiz';
import GuessPlayer from './components/GuessPlayer';
import GuessTeam from './components/GuessTeam';
import GuessNational from './components/GuessNational';
import GuessStadium from './components/GuessStadium';
import PlayerComparison from './components/PlayerComparison';
import RapidFireTrivia from './components/RapidFireTrivia';
import GuessPlayerRetro from './components/GuessPlayerRetro';
import WordlePlayer from './components/WordlePlayer';
import WordleTeam from './components/WordleTeam';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import Layout from './components/Layout';
import ImageUploadManager from './components/ImageUploadManager';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/guess-player" element={<GuessPlayer />} />
            <Route path="/guess-team" element={<GuessTeam />} />
            <Route path="/guess-national" element={<GuessNational />} />
            <Route path="/guess-stadium" element={<GuessStadium />} />
            <Route path="/player-comparison" element={<PlayerComparison />} />
            <Route path="/rapid-fire-trivia" element={<RapidFireTrivia />} />
            <Route path="/guess-player-retro" element={<GuessPlayerRetro />} />
            <Route path="/wordle-player" element={<WordlePlayer />} />
            <Route path="/wordle-team" element={<WordleTeam />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/admin/images" element={<ImageUploadManager />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;