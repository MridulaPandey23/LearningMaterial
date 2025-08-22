import React, { useRef, useEffect } from "react";

const WaveCanvas = ({ amplitude, frequency, wavelength }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const drawWave = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);

      for (let x = 0; x < canvas.width; x++) {
        let y = canvas.height / 2 +
          amplitude * Math.sin((2 * Math.PI * frequency * (x / wavelength)) + time * 0.005);
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 2;
      ctx.stroke();
      animationFrameId = requestAnimationFrame(drawWave);
    };

    drawWave();
    return () => cancelAnimationFrame(animationFrameId);
  }, [amplitude, frequency, wavelength]);

  return <canvas ref={canvasRef} width={600} height={300} className="border rounded-xl shadow-md bg-white/40 backdrop-blur-lg" />;
};

export default WaveCanvas;
