// app/components/Spinner.tsx
"use client";

import { useState } from "react";
import { SpinnerProps } from "../types";

export default function Spinner({
  segments,
  onSpinComplete,
  language,
}: SpinnerProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const spin = () => {
    if (spinning) return;

    setSpinning(true);
    const fullRotations = 5 + Math.random() * 5;
    const randomSegment = Math.floor(Math.random() * segments);
    const segmentAngle = 360 / segments;
    const targetRotation = fullRotations * 360 + randomSegment * segmentAngle;

    setRotation(targetRotation);

    setTimeout(() => {
      setSpinning(false);
      onSpinComplete(randomSegment + 1);
    }, 3000);
  };

  const segmentStyle = (index: number) => ({
    transform: `rotate(${(index * 360) / segments}deg)`,
  });

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-md">
        {language === "en" ? "Spin the Wheel!" : "��ዞሪያውን ዙሪያ ያዙሩት!"}
      </h2>

      <div className="relative mb-8 mx-auto w-64 h-64">
        <div
          className="spinner w-full h-full"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {Array.from({ length: segments }, (_, i) => (
            <div
              key={i}
              className="spinner-segment absolute top-0 left-0 w-full h-full"
              style={segmentStyle(i)}
            >
              <span className="text-white font-bold text-lg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-90">
                {i + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-red-600"></div>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg w-full"
      >
        {spinning
          ? language === "en"
            ? "Spinning..."
            : "በመዞር ላይ..."
          : language === "en"
          ? "Spin the Wheel!"
          : "መዞሪያውን ዙሪያ ያዙሩት!"}
      </button>
    </div>
  );
}
