import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Integrations from './components/Integrations';
import Footer from './components/Footer';
import Whitepaper from './components/Whitepaper';
import Roadmap from './components/Roadmap';
import System from './components/System';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <img 
              src="/framerusercontent.com/imgs/DLabsLogo.png" 
              alt="Drache Labs Logo" 
              className="w-20 h-20 object-contain animate-pulse"
            />
            <div className="terminal-text text-6xl font-bold text-white">
              DRACHE
            </div>
          </div>
          <div className="text-matrix-400 text-xl animate-pulse">
            Initializing Matrix...
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen matrix-bg relative">
        {/* Matrix Rain Background */}
        <div className="matrix-rain"></div>
        
        <Header />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <About />
              <Features />
              <Integrations />
            </main>
          } />
          <Route path="/whitepaper" element={<Whitepaper />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/integrations" element={<System />} />

        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
