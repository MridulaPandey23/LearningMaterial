import React from "react";

const Controls = ({ amplitude, setAmplitude, frequency, setFrequency, wavelength, setWavelength }) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Amplitude */}
      <label>
        <span className="block mb-1 font-semibold text-pink-500">Amplitude: {amplitude}</span>
        <input type="range" min="10" max="100" value={amplitude}
          onChange={(e) => setAmplitude(Number(e.target.value))}
          className="w-full h-2 bg-gradient-to-r from-pink-400 to-red-500 rounded-lg cursor-pointer accent-pink-500" />
      </label>

      {/* Frequency */}
      <label>
        <span className="block mb-1 font-semibold text-green-500">Frequency: {frequency}</span>
        <input type="range" min="1" max="10" value={frequency}
          onChange={(e) => setFrequency(Number(e.target.value))}
          className="w-full h-2 bg-gradient-to-r from-green-400 to-emerald-600 rounded-lg cursor-pointer accent-green-500" />
      </label>

      {/* Wavelength */}
      <label>
        <span className="block mb-1 font-semibold text-yellow-500">Wavelength: {wavelength}</span>
        <input type="range" min="50" max="300" value={wavelength}
          onChange={(e) => setWavelength(Number(e.target.value))}
          className="w-full h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg cursor-pointer accent-yellow-500" />
      </label>
    </div>
  );
};

export default Controls;
