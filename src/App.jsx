import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LinksPage from './pages/LinksPage';
import BookingPage from './pages/BookingPage';
import { ThemeProvider } from './context/ThemeContext';
import IntroAnimation from './components/IntroAnimation';

function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <ThemeProvider>
      <Router>
        {/* Intro overlay — shown on every load */}
        {!introComplete && (
          <IntroAnimation onComplete={() => setIntroComplete(true)} />
        )}

        {/* Main app — always mounted but invisible until intro exits */}
        <div
          className="min-h-screen selection:bg-brand-purple/30 selection:text-brand-cyan"
          style={{
            opacity: introComplete ? 1 : 0,
            transition: 'opacity 0.6s ease',
            pointerEvents: introComplete ? 'auto' : 'none',
          }}
        >
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<HomePage />} />
            <Route path="/skills" element={<HomePage />} />
            <Route path="/experience" element={<HomePage />} />
            <Route path="/projects" element={<HomePage />} />
            <Route path="/certificates" element={<HomePage />} />
            <Route path="/contact" element={<HomePage />} />
            
            <Route path="/links" element={<LinksPage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
