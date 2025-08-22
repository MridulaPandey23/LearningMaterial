import React from "react";

const Home = ({ setShowWaves, setShowPractice }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 p-6">
      <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-12 animate-bounce">
        📘 Interactive Learning Portal
      </h1>

      <div className="grid gap-8 max-w-3xl w-full">
        {/* Waves Module Card */}
        <div
          onClick={() => setShowWaves(true)}
          className="cursor-pointer p-8 rounded-2xl bg-white/30 backdrop-blur-lg border border-white/40 shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
        >
          <h2 className="text-3xl font-bold text-yellow-300 mb-2">🌊 Waves (Slides)</h2>
          <p className="text-white font-medium">
            Learn about amplitude, frequency, and wavelength with interactive
            simulations and colorful animations.
          </p>
        </div>

        {/* Practice Questions Card */}
        <div
          onClick={() => setShowPractice(true)}
          className="cursor-pointer p-8 rounded-2xl bg-white/30 backdrop-blur-lg border border-white/40 shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
        >
          <h2 className="text-3xl font-bold text-green-300 mb-2">📝 Practice Questions</h2>
          <p className="text-white font-medium">
            Test your knowledge of Waves with 10–15 interactive questions and get instant feedback.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
