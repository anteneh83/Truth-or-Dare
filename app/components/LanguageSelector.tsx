// app/components/LanguageSelector.tsx
"use client";

interface LanguageSelectorProps {
  language: "en" | "am";
  setLanguage: (lang: "en" | "am") => void;
}

export default function LanguageSelector({
  language,
  setLanguage,
}: LanguageSelectorProps) {
  return (
    <div className="flex bg-black/20 rounded-full p-1">
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
          language === "en"
            ? "bg-white text-purple-900"
            : "text-white hover:bg-white/10"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("am")}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
          language === "am"
            ? "bg-white text-purple-900"
            : "text-white hover:bg-white/10"
        }`}
      >
        AM
      </button>
    </div>
  );
}
