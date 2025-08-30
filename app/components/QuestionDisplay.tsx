// app/components/QuestionDisplay.tsx
"use client";

import { useState } from "react";
import { QuestionDisplayProps } from "../types";

export default function QuestionDisplay({
  player,
  question,
  questionType,
  onNewGame,
  language,
  onRegenerate,
  onAddPoint,
}: QuestionDisplayProps) {
  const [loading, setLoading] = useState(false);

  const handleRegenerate = async () => {
    setLoading(true);
    await onRegenerate();
    setLoading(false);
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-md">
        {language === "en"
          ? `Player ${player}, you got ${
              questionType === "truth" ? "Truth!" : "Dare!"
            }`
          : `ተጫዋች ${player}, ${
              questionType === "truth" ? "እውነት ነው!" : "ድፍረት ነው!"
            }`}
      </h2>

      <div className="bg-white/95 rounded-2xl p-6 mb-6 shadow-lg border-2 border-purple-200 min-h-[150px] flex items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"></div>
            <p className="text-purple-800">
              {language === "en"
                ? "Loading new question..."
                : "አዲስ ጥያቄ በመጫን ላይ..."}
            </p>
          </div>
        ) : (
          <p className="text-gray-800 text-lg amharic-text">{question}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={handleRegenerate}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {language === "en" ? "🔄 New" : "🔄 አዲስ"}
        </button>

        <button
          onClick={onAddPoint}
          className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition-all"
        >
          {language === "en" ? "⭐ Point" : "⭐ ነጥብ"}
        </button>
      </div>

      <button
        onClick={onNewGame}
        className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-xl font-semibold transition-all w-full shadow-lg"
      >
        {language === "en" ? "New Game" : "አዲስ ጨዋታ"}
      </button>
    </div>
  );
}
