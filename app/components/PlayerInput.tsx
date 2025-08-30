// app/components/PlayerInput.tsx
"use client";

interface PlayerInputProps {
  onPlayerCountSubmit: (count: number) => void;
  language: "en" | "am";
}

export default function PlayerInput({
  onPlayerCountSubmit,
  language,
}: PlayerInputProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const count = parseInt(formData.get("playerCount") as string);

    if (count > 0 && count <= 20) {
      onPlayerCountSubmit(count);
    }
  };

  return (
    <div className="text-center">
      <div className="mb-6">
        <div className="w-20 h-20 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-4xl mb-4 shadow-lg">
          🎮
        </div>
        <h2 className="text-xl text-white font-semibold">
          {language === "en" ? "Number of Players" : "የተጫዋቾች ብዛት"}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input
            type="number"
            id="playerCount"
            name="playerCount"
            min="2"
            max="20"
            defaultValue="4"
            className="px-6 py-4 rounded-2xl text-center text-xl border-2 border-purple-300 bg-white/90 text-purple-900 font-bold w-full focus:outline-none focus:ring-4 focus:ring-purple-400"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg w-full"
        >
          {language === "en" ? "Start Game" : "ጨዋታውን ይጀምሩ"}
        </button>
      </form>
    </div>
  );
}
