import React, { useState } from 'react';

const Whitepaper = () => {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  const toggleAccordion = () => {
    setIsAccordionOpen(!isAccordionOpen);
  };

  return (
    <div className="min-h-screen relative pt-32">
      {/* Top Content Section */}
      <section className="relative">
        <div className="relative">
          {/* Background */}
          <div className="absolute inset-0">
            <div className="relative h-full w-full">
              {/* Design 2 Background */}
              <div className="absolute inset-0">
                <img
                  src="https://framerusercontent.com/images/IJB1pgcBugatOTAc7yAHhqLQu0.svg"
                  alt="Heading Background"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Canvas Container */}
              <div className="absolute inset-0">
                <div className="w-full h-full overflow-hidden bg-transparent rounded-[200px] relative">
                  <div id="Sixteen">
                    <canvas
                      className="w-full h-full absolute pointer-events-none"
                      width="902"
                      height="362"
                    ></canvas>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="relative z-10 flex items-center justify-center min-h-[600px]">
            <div className="text-center max-w-4xl mx-auto px-4">
              <div className="mb-8">
                <h1 className="text-[52px] font-bold leading-[50px] tracking-[-1.9px] text-white text-center mb-6">
                  <strong>WHITEPAPER</strong>
                </h1>
                <p className="text-lg font-medium leading-[150%] text-[#7e8087] text-center max-w-3xl mx-auto">
                  Clandestine Protocol decodes the deep state of the blockchain, operating on the principle that there are no coincidences—only unseen connections. It translates chaotic, real-time on-chain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Viewer Section */}
      <section className="relative py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/ backdrop-blur-sm rounded-2xl border border-white/10 p-8 md:p-12">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
                <div className="h-[800px] bg-gray-50">
                  <iframe
                    src="https://drive.google.com/file/d/1oSMF9sLtacV8F_K50BnrzRviJ0rVgTbX/preview"
                    width="100%"
                    height="100%"
                    style={{ border: 'none' }}
                    title="Clandestine Protocol Whitepaper"
                    allowFullScreen
                  ></iframe>
                </div>
              </div> {/* ✅ closed bg-white container */}
            </div> {/* ✅ closed max-w-6xl */}
          </div> {/* ✅ closed backdrop-blur-sm */}
        </div> {/* ✅ closed max-w-7xl */}
      </section>

      {/* Third Section - Risk Disclaimer & Footer */}
      <section className="relative py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Risk Disclaimer FAQ */}
          <div className="mb-16">
            <div className="bg-[#0f0f0f] border border-[#303030] rounded-2xl overflow-hidden">
              {/* Accordion Header - Always Visible */}
              <div
                className="p-8 md:p-5 cursor-pointer hover:bg-[#1a1a1a] transition-colors duration-200"
                onClick={toggleAccordion}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-white leading-[150%]">
                    IMPORTANT RISK DISCLAIMER: HIGHLY SPECULATIVE – PROCEED AT YOUR OWN RISK
                  </h3>

                  {/* Toggle Icon */}
                  <div className="bg-[#171717] rounded-full w-12 h-12 flex items-center justify-center transition-transform duration-200">
                    <div className={`transform transition-transform duration-200 ${isAccordionOpen ? 'rotate-180' : ''}`}>
                      <img
                        src="https://framerusercontent.com/images/gAhDpBunUQjatqZJOiupEGvA2I.svg"
                        alt="Toggle Icon"
                        className="w-5 h-5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion Content - Conditionally Visible */}
              {isAccordionOpen && (
                <div className="border-t border-[#1c1c1c]">
                  <div className="p-8 md:p-5 pt-0">
                    <div className="text-[#858585] text-lg leading-[150%] space-y-4">
                      <p className="font-medium">DO NOT PURCHASE TOKENS IF YOU CANNOT AFFORD TO LOSE YOUR ENTIRE INVESTMENT. NO GUARANTEES OF VALUE, LIQUIDITY, OR SUCCESS.</p>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-white font-medium mb-2">1. Nature of the Project</h4>
                          <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Tokens are an experimental cryptocurrency on Solana, not a security, investment, or promise of returns.</li>
                            <li>They involve emerging tech risks like volatility, technical failures, hacks, and regulatory changes (e.g., under U.S. securities laws via the Howey Test).</li>
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-white font-medium mb-2">2. Key Risks</h4>
                          <ul className="list-disc list-inside space-y-1 ml-4">
                            <li><strong>Financial Loss:</strong> Tokens may become worthless due to market crashes, lack of liquidity, or project failure.</li>
                            <li><strong>No Protections:</strong> No FDIC/SIPC insurance, refunds, or entitlements to ownership/dividends.</li>
                            <li><strong>External Factors:</strong> Subject to fraud, user errors (e.g., lost wallets), manipulation (e.g., wash-trading, front-running), and evolving regulations (e.g., SEC enforcement as of 2025).</li>
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-white font-medium mb-2">3. No Advice or Warranties</h4>
                          <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>This site and materials provide information only—not financial, legal, tax, or investment advice.</li>
                            <li>We make no representations about accuracy, suitability, or future performance.</li>
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-white font-medium mb-2">4. User Responsibilities</h4>
                          <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Conduct your own research (DYOR) and consult independent experts.</li>
                            <li>Ensure compliance with laws in your jurisdiction, including taxes and restrictions on crypto purchases.</li>
                            <li>By participating, you accept all risks and agree to hold the team harmless from losses, to the fullest extent permitted by law.</li>
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-white font-medium mb-2">5. Updates and Agreement</h4>
                          <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>This disclaimer may change; review the latest version.</li>
                            <li>Accessing this site or buying tokens constitutes agreement to these terms.</li>
                          </ul>
                        </div>
                      </div>

                      <p className="font-bold text-center text-white mt-8">IF UNSURE, DO NOT PARTICIPATE.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Section */}

        </div>
      </section>

      {/* Footer Section */}
      <div className="relative h-100 bg-black  px-12">
        <div className="relative rounded-[32px] overflow-hidden  px-12 ">
          {/* Background Image */}
          <div className=" inset-0  px-12 ">
            <img
              src="https://framerusercontent.com/images/XQzF3jpm7OHviN9Zwh93z9SsKA0.jpg?scale-down-to=2048"
              alt="Footer Background"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Footer Content */}
          <footer className="relative backdrop-blur-[16px] bg-black/12 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="flex justify-center">
                <div className="flex items-center space-x-8">
                  {/* Dexscreener */}
                  <a
                    href="https://dexscreener.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-71 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://framerusercontent.com/images/SFJCUCbivkU9anR4CeK0iNRJkg.webp?lossless=1"
                      alt="Dexscreener"
                      className="w-12 h-12"
                    />
                  </a>

                  {/* Telegram */}
                  <a
                    href="https://telegram.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-40 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://framerusercontent.com/images/JfCNukqUlNIPvIfhJErOFmCrU.png?lossless=1"
                      alt="Telegram"
                      className="w-12 h-12"
                    />
                  </a>

                  {/* X (Twitter) */}
                  <a
                    href="https://x.com/LabsClandestine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-71 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://framerusercontent.com/images/QEecMro4emRHqqkHNfVqGF5j4.png?lossless=1"
                      alt="X (Twitter)"
                      className="w-12 h-12"
                    />
                  </a>

                  {/* Github */}
                  <a
                    href="https://github.com/TheDevTeam420/Project-X"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-44 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://framerusercontent.com/images/IpzYtBKzzy4rAdbP5V6SF2amXY.png"
                      alt="Github"
                      className="w-12 h-12"
                    />
                  </a>

                  {/* Gitbook */}
                  <a
                    href="https://docs.illuminatibothiddenticker.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-100 hover:opacity-80 transition-opacity drop-shadow-lg"
                  >
                    <img
                      src="https://framerusercontent.com/images/EpyukAM4Z6ml0Wy37W1v1Rw9NA.png?lossless=1"
                      alt="Gitbook"
                      className="w-12 h-12"
                    />
                  </a>
                </div>
              </nav>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Whitepaper;