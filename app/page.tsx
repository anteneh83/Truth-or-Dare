// app/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import PlayerInput from "./components/PlayerInput";
import Spinner from "./components/Spinner";
import QuestionDisplay from "./components/QuestionDisplay";
import LanguageSelector from "./components/LanguageSelector";
import { GameState, Language } from "./types";

interface BgElementStyle {
  width: number;
  height: number;
  top: string;
  left: string;
  opacity: number;
  backgroundColor: string;
  animationDelay: string;
  animationDuration: string;
}

interface BgElement {
  key: number;
  style: BgElementStyle;
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    playerCount: 0,
    currentPlayer: null,
    selectedQuestion: null,
    gamePhase: "playerInput",
    questionType: null,
  });
  const [language, setLanguage] = useState<Language>("en");
  const [score, setScore] = useState<number[]>([]);
  const [showTutorial, setShowTutorial] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bgElements, setBgElements] = useState<BgElement[]>([]);

  useEffect(() => {
    // Hide tutorial after 5 seconds
    const timer = setTimeout(() => {
      setShowTutorial(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Generate background elements on the client side only
    const newBgElements: BgElement[] = [...Array(20)].map((_, i) => ({
      key: i,
      style: {
        width: Math.random() * 30 + 10,
        height: Math.random() * 30 + 10,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        opacity: Math.random() * 0.5 + 0.1,
        backgroundColor: [
          "#ff6b6b",
          "#4ecdc4",
          "#45b7d1",
          "#96ceb4",
          "#ffeaa7",
        ][Math.floor(Math.random() * 5)],
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${Math.random() * 10 + 10}s`,
      },
    }));
    setBgElements(newBgElements);
  }, []);

  const handlePlayerCountSubmit = (count: number) => {
    setGameState((prev) => ({
      ...prev,
      playerCount: count,
      gamePhase: "spinning",
    }));
    setScore(Array(count).fill(0));
  };

  const handleSpinComplete = (player: number) => {
    setGameState((prev) => ({
      ...prev,
      currentPlayer: player,
      gamePhase: "choice",
    }));
  };

  const handleNewGame = () => {
    setGameState({
      playerCount: 0,
      currentPlayer: null,
      selectedQuestion: null,
      gamePhase: "playerInput",
      questionType: null,
    });
  };

  const addPoint = () => {
    if (gameState.currentPlayer) {
      const newScore = [...score];
      newScore[gameState.currentPlayer - 1] += 1;
      setScore(newScore);
    }
  };

  const generateQuestion = useCallback(
    async (type: "truth" | "dare") => {
      setLoading(true);
      setError(null);

      const prompt =
        language === "en"
          ? `A random and funny ${type} question for a party game. Just the question, nothing else.`
          : `አጭር እና አስቂኝ የሆነ የ${type} ጥያቄ በአማርኛ ቋንቋ ብቻ ስጠኝ። ምንም ሌላ ተጨማሪ ቃል አትጨምር።`;

      try {
        const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
        const payload = {
          contents: [{ parts: [{ text: prompt }] }],
        };

        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error("Failed to fetch question from API.");
        }

        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

        if (!text) {
          throw new Error("Could not retrieve a question from the API.");
        }

        setGameState((prev) => ({
          ...prev,
          selectedQuestion: text,
          questionType: type,
          gamePhase: "question",
        }));
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    },
    [language]
  );

  const handleChoice = async (choice: "truth" | "dare") => {
    await generateQuestion(choice);
  };

  const handleRegenerate = useCallback(async () => {
    if (gameState.questionType) {
      await generateQuestion(gameState.questionType);
    }
  }, [generateQuestion, gameState.questionType]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {bgElements.map((element) => (
          <div
            key={element.key}
            className="absolute rounded-full animate-float"
            style={element.style}
          />
        ))}
      </div>

      {/* Tutorial overlay */}
      {showTutorial && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md text-center">
            <h2 className="text-2xl font-bold text-purple-800 mb-4">
              {language === "en" ? "How to Play" : "እንዴት መጫወት እንደሚቻል"}
            </h2>
            <ul className="text-left space-y-2 mb-4">
              <li>
                •{" "}
                {language === "en"
                  ? "Enter number of players"
                  : "የተጫዋቾችን ብዛት ያስገቡ"}
              </li>
              <li>
                •{" "}
                {language === "en"
                  ? "Spin the wheel to select a player"
                  : "ተጫዋቹን ለመምረጥ መዞሪያውን ዙሪያ ያዙሩት"}
              </li>
              <li>
                •{" "}
                {language === "en"
                  ? "Choose Truth or Dare"
                  : "እውነት ወይስ ድፍረት ይምረጡ"}
              </li>
              <li>
                •{" "}
                {language === "en"
                  ? "Complete the challenge and have fun!"
                  : "ፈተናውን ይጨርሱ እና ይደሰቱ!"}
              </li>
            </ul>
            <button
              onClick={() => setShowTutorial(false)}
              className="bg-purple-600 text-white px-6 py-2 rounded-full font-semibold"
            >
              {language === "en" ? "Got it!" : "ገባኝ!"}
            </button>
          </div>
        </div>
      )}

      <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-2xl border border-white/20 max-w-md w-full">
        {/* Error message */}
        {error && (
          <div className="bg-red-500 text-white p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        {/* Header with language selector and score */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white drop-shadow-md">
            {language === "en" ? "Truth or Dare" : "እውነት ወይስ ድፍረት"}
          </h1>
          <LanguageSelector language={language} setLanguage={setLanguage} />
        </div>

        {/* Score display when game is active */}
        {gameState.gamePhase !== "playerInput" && score.length > 0 && (
          <div className="mb-6 bg-black/20 rounded-xl p-3">
            <h3 className="text-white text-center font-semibold mb-2">
              {language === "en" ? "Scores" : "ውጤቶች"}
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {score.map((s, i) => (
                <div
                  key={i}
                  className="bg-purple-500 text-white rounded-full px-3 py-1 text-sm flex items-center"
                >
                  <span className="font-bold">P{i + 1}:</span>
                  <span className="ml-1">{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {gameState.gamePhase === "playerInput" && (
          <PlayerInput
            onPlayerCountSubmit={handlePlayerCountSubmit}
            language={language}
          />
        )}

        {gameState.gamePhase === "spinning" && (
          <Spinner
            segments={gameState.playerCount}
            onSpinComplete={handleSpinComplete}
            language={language}
          />
        )}

        {gameState.gamePhase === "choice" && gameState.currentPlayer && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-md">
              {language === "en"
                ? `Player ${gameState.currentPlayer}, choose:`
                : `ተጫዋች ${gameState.currentPlayer}, ይምረጡ:`}
            </h2>
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => handleChoice("truth")}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {loading
                  ? language === "en"
                    ? "Loading..."
                    : "በመጫን ላይ..."
                  : language === "en"
                  ? "Truth"
                  : "እውነት"}
              </button>
              <button
                onClick={() => handleChoice("dare")}
                disabled={loading}
                className="bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {loading
                  ? language === "en"
                    ? "Loading..."
                    : "በመጫን ላይ..."
                  : language === "en"
                  ? "Dare"
                  : "ድፍረት"}
              </button>
            </div>
          </div>
        )}

        {gameState.gamePhase === "question" &&
          gameState.currentPlayer &&
          gameState.selectedQuestion &&
          gameState.questionType && (
            <QuestionDisplay
              player={gameState.currentPlayer}
              question={gameState.selectedQuestion}
              questionType={gameState.questionType}
              onNewGame={handleNewGame}
              language={language}
              onRegenerate={handleRegenerate}
              onAddPoint={addPoint}
            />
          )}
      </div>

      {/* Footer */}
      <div className="mt-6 text-white/70 text-sm text-center">
        {language === "en"
          ? "Have fun and play responsibly!"
          : "ይደሰቱ እና በኃላፊነት ይጫወቱ!"}
      </div>
    </main>
  );
}
