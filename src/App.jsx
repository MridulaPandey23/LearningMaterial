import React, { useState } from "react";
import Home from "./components/Home";
import WavesModule from "./components/WavesModule";
import PracticeQuestions from "./components/PracticeQuestions";

export default function App() {
  const [showWaves, setShowWaves] = useState(false);
  const [showPractice, setShowPractice] = useState(false);

  return (
    <>
      {showWaves ? (
        <WavesModule setShowWaves={setShowWaves} />
      ) : showPractice ? (
        <PracticeQuestions setShowPractice={setShowPractice} />
      ) : (
        <Home setShowWaves={setShowWaves} setShowPractice={setShowPractice} />
      )}
    </>
  );
}
