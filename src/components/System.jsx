import React, { useState, useEffect, useRef } from 'react';

const System = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const partnerLogos = [
    {
      name: "Solana",
      src: "https://framerusercontent.com/images/PDBYHnVpDIXNvq9jD1fyrSlXE.png",
      color: "from-orange-400 to-orange-500"
    },
    {
      name: "Red Button",
      src: "https://framerusercontent.com/images/iUeFQROwFXaujRzkoFe8x1qFv8.png",
      color: "from-red-400 to-red-500"
    },
    {
      name: "ChatGPT",
      src: "https://framerusercontent.com/images/CDkKZ0iPLQFNxqFYltMakvwoxWU.png",
      color: "from-white to-gray-100"
    },
    {
      name: "Pink Geometric",
      src: "https://framerusercontent.com/images/QuUomQeWlfeb1biNdvli8fontVs.png",
      color: "from-pink-400 to-pink-500"
    },
    {
      name: "X (Twitter)",
      src: "https://framerusercontent.com/images/ylQTVk915WYoOEolAv12ly03Ytc.png",
      color: "from-white to-gray-100"
    },
    {
      name: "Python",
      src: "https://framerusercontent.com/images/IiFtE21OXHkBfXy4I1flfiMszo.png",
      color: "from-blue-400 to-blue-500"
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % partnerLogos.length);
    }, 3000); // Change slide every 3 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [partnerLogos.length]);

  // Manual navigation
  const goToSlide = (index) => {
    setCurrentIndex(index);
    // Reset auto-advance timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % partnerLogos.length);
    }, 3000);
  };

  const goToNext = () => {
    goToSlide((currentIndex + 1) % partnerLogos.length);
  };

  const goToPrevious = () => {
    goToSlide(currentIndex === 0 ? partnerLogos.length - 1 : currentIndex - 1);
  };

  return (
    <div className="min-h-screen bg-black relative">
      {/* Custom CSS for carousel animations */}
      <style jsx>{`
        @keyframes pulse-1 {
          0%, 100% { opacity: 0; transform: scale(2.8) rotate(0deg); }
          50% { opacity: 0.3; transform: scale(2.8) rotate(180deg); }
        }
        
        @keyframes pulse-2 {
          0%, 100% { opacity: 0.2; transform: scale(2.6) rotate(280deg); }
          50% { opacity: 0.4; transform: scale(2.6) rotate(460deg); }
        }
        
        @keyframes pulse-3 {
          0%, 100% { opacity: 0.9; transform: scale(1.1) rotate(20deg); }
          50% { opacity: 0.7; transform: scale(1.1) rotate(200deg); }
        }
        
        .animate-pulse-1 {
          animation: pulse-1 4s ease-in-out infinite;
        }
        
        .animate-pulse-2 {
          animation: pulse-2 3s ease-in-out infinite;
        }
        
        .animate-pulse-3 {
          animation: pulse-3 2s ease-in-out infinite;
        }
        
        .carousel-slide {
          transition: all 0.5s ease-in-out;
        }
        
        .carousel-slide.active {
          transform: scale(1.1);
          opacity: 1;
        }
        
        .carousel-slide.inactive {
          transform: scale(0.9);
          opacity: 0.6;
        }
      `}</style>

      {/* Integrations Section */}
      <section className="relative h-screen w-full">
        {/* Light Rays Background */}
        <div className="absolute inset-0">
          <img 
            src="https://framerusercontent.com/images/WfXUsAytoK7dMuS2CLCtjPgBmY.png?scale-down-to=2048"
            alt="Rays"
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        {/* Secondary Light Rays with Opacity */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://framerusercontent.com/images/WfXUsAytoK7dMuS2CLCtjPgBmY.png?scale-down-to=2048"
            alt="Rays"
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        {/* Gradient Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
        
        {/* Top Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          {/* Tag/Title Container */}
          <div className="mb-8">
            <div className="relative inline-block">
              {/* Dotted Highlight Tag */}
              <div className="relative border border-white/5 backdrop-blur-0 bg-gradient-to-br from-blue-500/8 to-gray-400/10 rounded-[40px] p-4">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent via-purple-600/20 to-white/15 rounded-[40px] opacity-20"></div>
                
                {/* Title */}
                <div className="relative z-10">
                  <p className="text-white font-['DM_Sans'] text-lg leading-[26px] tracking-[-0.5px] bg-gradient-to-r from-white to-gray-400/0 bg-clip-text">
                    Integrations
                  </p>
                </div>
                
                {/* Icon */}
                <div className="absolute -right-2 -top-2 w-8 h-8 bg-gradient-to-b from-blue-600 to-blue-400 rounded-[30px] border-2 border-white/15 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-5 h-5 text-white">
                    <g weight="duotone">
                      <path d="M208,48a24,24,0,0,0-24,24H72a24,24,0,0,0-48,0v80a64,64,0,0,0,64,64h80a64,64,0,0,0,64-64V72A24,24,0,0,0,208,48Zm-8,104a32,32,0,0,1-32,32H88a32,32,0,0,1-32-32v-8a32,32,0,0,1,32-32h80a32,32,0,0,1,32,32Z" opacity="0.2"></path>
                      <path d="M168,104H88a40,40,0,0,0-40,40v8a40,40,0,0,0,40,40h80a40,40,0,0,0,40-40v-8A40,40,0,0,0,168,104Zm24,48a24,24,0,0,1-24,24H88a24,24,0,0,1-24-24v-8a24,24,0,0,1,24-24h80a24,24,0,0,1,24,24ZM208,40a32.06,32.06,0,0,0-31,24H79a32,32,0,0,0-63,8v80a72.08,72.08,0,0,0,72,72h80a72.08,72.08,0,0,0,72-72V72A32,32.06,0,0,0,208,40Zm16,112a56.06,56.06,0,0,1-56,56H88a56.06,56.06,0,0,1-56-56V72a16,16,0,0,1,32,0,8,8,0,0,0,8,8H184a8,8,0,0,0,8-8,16,16,0,0,1,32,0Zm-120-4a12,12,0,1,1-12-12A12,12,0,0,1,104,148Zm72,0a12,12,0,1,1-12-12A12,12,0,0,1,176,148Z"></path>
                    </g>
                  </svg>
                </div>
                
                {/* Blue Line */}
                <div className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
              </div>
            </div>
          </div>
          
          {/* Main Title */}
          <div className="mb-8">
            <h2 className="text-[54px] font-bold text-white leading-[50px] tracking-[-1.9px] font-['Clash_Display']">
              <strong>
                <span className="inline-block">CLANDESTINE</span>
                <br />
                <span className="inline-block">INTEGRATIONS</span>
              </strong>
            </h2>
          </div>
          
          {/* Body Text */}
          <div className="mb-12 max-w-4xl mx-auto">
            <p className="text-white/60 font-['DM_Sans'] text-lg leading-[26px] tracking-[-0.2px]">
              This is no simple framework; it is a pantheon vault designed to preserve essence. Clandestine activates a collective of UIs that archive identities, summon spectral manifestations, and etch each insight.
            </p>
          </div>
          
          {/* Launch Terminal Button */}
          <div className="mb-16">
            <a 
              href="https://terminal.zimaprotocol.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-white text-black font-['Rethink_Sans'] text-[17px] font-medium leading-[150%] px-8 py-4 rounded-[100px] hover:bg-gray-100 transition-colors duration-200"
            >
              Launch terminal
            </a>
          </div>
        </div>
        
        {/* Bottom Section */}
        <section className="absolute bottom-0 left-0 right-0">
          {/* Continuous Loop Carousel */}
          <div className="relative max-w-6xl mx-auto px-4">
            {/* Carousel Container */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-blue-900/20 to-black/40 backdrop-blur-sm border border-white/10">
              {/* Continuous Scrolling Logos */}
              <div className="flex items-center justify-center h-32 relative">
                <div className="flex items-center gap-8">
                  {/* First Set */}
                  {partnerLogos.map((logo, index) => (
                    <div key={`first-${index}`} className="w-12 h-12 flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full relative overflow-hidden bg-gradient-to-br ${logo.color}`}>
                        <img 
                          src={logo.src}
                          alt={logo.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"></div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Duplicate Set for Seamless Loop */}
                  {partnerLogos.map((logo, index) => (
                    <div key={`second-${index}`} className="w-12 h-12 flex-shrink-0">
                      <div className={`w-12 h-12 rounded-full relative overflow-hidden bg-gradient-to-br ${logo.color}`}>
                        <img 
                          src={logo.src}
                          alt={logo.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Gradient Masks for Fade Effect */}
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-blue-900/20 to-transparent pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Pulse Effects */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-green-400 rounded-full border border-white/20 shadow-inner shadow-white/40 opacity-0 animate-pulse-1"></div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-green-400 rounded-full border border-white/20 shadow-inner shadow-white/40 opacity-20 animate-pulse-2"></div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-green-400 rounded-full border border-white/20 shadow-inner shadow-white/40 opacity-90 animate-pulse-3"></div>
            
            {/* Verified Image */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-[50px]">
              <img 
                src="https://framerusercontent.com/images/diRVZkpAGq5U24TtqOxOzFnjm4.png"
                alt="Verified"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          
          {/* Line */}
          <div className="h-px bg-gradient-to-r from-white/2 via-white/10 to-white/2 mt-8"></div>
        </section>
      </section>
    </div>
  );
};

export default System;