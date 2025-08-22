import React from "react";
import WaveCanvas from "./WaveCanvas";

const slides = [
  {
    title: "Wave Simulation",
    content: (amplitude, frequency, wavelength) => (
      <div className="flex flex-col items-center">
        <WaveCanvas amplitude={amplitude} frequency={frequency} wavelength={wavelength} />
        <p className="mt-6 text-lg text-white font-medium bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          🎨 Use the sliders below to change the wave properties and watch it update in real-time!
        </p>
      </div>
    ),
  },
  {
    title: "Amplitude Explained",
    content: (amplitude) => (
      <p className="text-xl text-gray-900 dark:text-white font-semibold">
        It is the <span className="text-blue-500">maximum height</span> of the wave.  
        Higher amplitude → **taller waves**.  
        In sound, this means **louder volume 🎶**.
      </p>
    ),
  },
  {
    title: "Frequency Explained",
    content: (amplitude, frequency) => (
      <p className="text-xl text-gray-900 dark:text-white font-semibold">
        Higher frequency → **waves closer together**.  
        In sound, this means a **higher pitch 🎵**.
      </p>
    ),
  },
  {
    title: "Wavelength Explained",
    content: (amplitude, frequency, wavelength) => (
      <p className="text-xl text-gray-900 dark:text-white font-semibold">
        Distance between two peaks or troughs.  
        Long wavelength → **waves spread out**.  
        Short wavelength → **waves packed tightly ⚡**.
      </p>
    ),
  },
  {
    title: "Wave Speed",
    content: () => (
      <p className="text-xl text-gray-900 dark:text-white font-semibold">
        Wave speed is given by the formula:  
        <span className="text-purple-500 font-bold"> v = f × λ </span>  
        (speed = frequency × wavelength).  
        🌊 If frequency increases, wavelength decreases (for constant speed).
      </p>
    ),
  },
  {
    title: "Types of Waves",
    content: () => (
      <div className="text-xl text-gray-900 dark:text-white font-semibold space-y-8">
        {/* Transverse wave diagram */}
        <div>
          <p className="mb-2">📈 <span className="text-blue-400 font-bold">Transverse Waves</span> → particles move ⬆️⬇️ while wave moves ➡️</p>
          <svg viewBox="0 0 200 60" className="w-full h-20">
            <path d="M0,30 Q25,10 50,30 T100,30 T150,30 T200,30" stroke="#3b82f6" strokeWidth="3" fill="transparent"/>
            <line x1="0" y1="30" x2="200" y2="30" stroke="#6b7280" strokeDasharray="4"/>
          </svg>
        </div>

        {/* Longitudinal wave diagram */}
        <div>
          <p className="mb-2">📊 <span className="text-green-400 font-bold">Longitudinal Waves</span> → particles move ↔️ along wave direction</p>
          <svg viewBox="0 0 200 40" className="w-full h-12">
            {[...Array(10)].map((_, i) => (
              <rect key={i} x={i*20} y="5" width="8" height="30" fill={i % 2 === 0 ? "#10b981" : "#6ee7b7"} />
            ))}
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: "Real-life Examples",
    content: () => (
      <div className="text-xl text-gray-900 dark:text-white font-semibold space-y-3">
        <p>🎶 Sound waves → longitudinal, travel in air.</p>
        <p>💡 Light waves → transverse, travel in vacuum.</p>
        <p>🌊 Water waves → combination of transverse & longitudinal.</p>
      </div>
    ),
  },
  {
    title: "Summary",
    content: () => (
      <ul className="text-xl text-gray-900 dark:text-white font-semibold list-disc list-inside space-y-2">
        <li>Amplitude → Loudness</li>
        <li>Frequency → Pitch</li>
        <li>Wavelength → Distance between peaks</li>
        <li>Speed → v = f × λ</li>
        <li>Two main types → Transverse & Longitudinal</li>
      </ul>
    ),
  },
];

const SlideContent = ({ currentSlide, amplitude, frequency, wavelength }) => {
  const slide = slides[currentSlide];
  return (
    <div className="w-full max-w-4xl p-10 rounded-3xl shadow-2xl border border-white/40 bg-white/30 backdrop-blur-lg text-center transition-all duration-500">
      <h2 className="text-3xl font-bold mb-6 text-transparent bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text drop-shadow-lg">
        {slide.title}
      </h2>
      {slide.content(amplitude, frequency, wavelength)}
    </div>
  );
};

export default SlideContent;
export { slides };
