import React, { useState } from "react";

const questions = [
  { question: "What does the amplitude of a wave represent?", options: ["Speed", "Height", "Wavelength", "Pitch"], answer: "Height" },
  { question: "If frequency increases, wavelength?", options: ["Increases", "Decreases", "Same", "Zero"], answer: "Decreases" },
  { question: "Higher frequency in sound means:", options: ["Lower pitch", "Higher pitch", "Louder", "No change"], answer: "Higher pitch" },
  { question: "Wavelength is measured between:", options: ["Two peaks", "Two troughs", "Peak & trough", "Both A & B"], answer: "Both A & B" },
  { question: "Which affects loudness?", options: ["Amplitude", "Frequency", "Speed", "Wavelength"], answer: "Amplitude" },
  { question: "SI unit of frequency?", options: ["m/s", "Hz", "N", "J"], answer: "Hz" },
  { question: "If amplitude doubles, loudness becomes:", options: ["Twice", "Four times", "Half", "Same"], answer: "Four times" },
  { question: "Which wave requires medium?", options: ["Sound", "Light", "Both", "None"], answer: "Sound" },
  { question: "Speed of sound in air?", options: ["150 m/s", "330 m/s", "1000 m/s", "3000 m/s"], answer: "330 m/s" },
];

const PracticeQuestions = ({ setShowPractice }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const handleNext = () => {
    if (selected === questions[current].answer) setScore(score + 1);
    setSelected(null);
    if (current + 1 < questions.length) setCurrent(current + 1);
    else setFinished(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 p-10 relative">
      {/* Back */}
      <button onClick={() => setShowPractice(false)} className="absolute top-6 left-6 bg-gradient-to-r from-red-500 to-pink-500 text-white px-5 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform">⬅ Back</button>

      <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-lg">📝 Waves Practice Questions</h1>

      {!finished ? (
        <div className="w-full max-w-3xl p-8 bg-white/30 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/40 text-center">
          <h2 className="text-2xl font-bold text-purple-600 mb-6">{questions[current].question}</h2>
          <div className="grid gap-4">
            {questions[current].options.map((opt, i) => (
              <button key={i} onClick={() => setSelected(opt)} className={`p-3 rounded-xl font-semibold transition-all ${
                selected === opt ? "bg-yellow-300 text-blue-700 scale-105" : "bg-white/50 text-gray-800 hover:bg-yellow-200"
              }`}>
                {opt}
              </button>
            ))}
          </div>
          <button onClick={handleNext} disabled={!selected} className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform disabled:opacity-50">
            {current + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      ) : (
        <div className="w-full max-w-lg p-8 bg-white/30 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/40 text-center">
          <h2 className="text-3xl font-bold text-green-500 mb-4">✅ Quiz Completed!</h2>
          <p className="text-xl text-white font-medium">Your Score: {score} / {questions.length}</p>
          <button onClick={() => setShowPractice(false)} className="mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
            Go Back
          </button>
        </div>
      )}
    </div>
  );
};

export default PracticeQuestions;
