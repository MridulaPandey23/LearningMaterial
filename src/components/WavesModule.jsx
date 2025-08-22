import React, { useState } from "react";
import Controls from "./Controls";
import SlideContent, { slides } from "./SlideContent";
import Pagination from "./Pagination";

const WavesModule = ({ setShowWaves }) => {
  const [amplitude, setAmplitude] = useState(50);
  const [frequency, setFrequency] = useState(3);
  const [wavelength, setWavelength] = useState(150);
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-indigo-400 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>

      {/* Back button */}
      <button
        onClick={() => setShowWaves(false)}
        className="absolute top-6 left-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
      >
        ⬅ Back
      </button>

      {/* Title */}
      <h1 className="text-5xl font-extrabold mb-8 text-white drop-shadow-lg tracking-wide">
        🌊 Interactive Waves Module
      </h1>

      {/* Slide card */}
      <SlideContent
        currentSlide={currentSlide}
        amplitude={amplitude}
        frequency={frequency}
        wavelength={wavelength}
      />

      {/* Only show controls on first slide */}
      {currentSlide === 0 && (
        <div className="mt-10 w-full max-w-4xl p-8 bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 rounded-3xl shadow-2xl border border-white/40">
          <h2 className="text-2xl font-bold text-white mb-4">⚙ Controls</h2>
          <Controls
            amplitude={amplitude}
            setAmplitude={setAmplitude}
            frequency={frequency}
            setFrequency={setFrequency}
            wavelength={wavelength}
            setWavelength={setWavelength}
          />
        </div>
      )}

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-pink-500 to-red-500 text-white p-5 rounded-full shadow-xl hover:scale-110 transition-transform duration-300"
      >
        ◀
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-400 to-teal-500 text-white p-5 rounded-full shadow-xl hover:scale-110 transition-transform duration-300"
      >
        ▶
      </button>

      {/* Pagination dots fixed at bottom */}
      <div className="absolute bottom-6 flex justify-center w-full">
        <Pagination
          slides={slides}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />
      </div>
    </div>
  );
};

export default WavesModule;
