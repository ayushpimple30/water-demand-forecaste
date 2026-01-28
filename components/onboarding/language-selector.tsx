"use client";

import { useApp, type Language } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";
import { Volume2 } from "lucide-react";

const languages: {
  code: Language;
  name: string;
  nativeName: string;
  voicePreview: string;
}[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    voicePreview: "Welcome to AquaSense AI. Tap to select English.",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिंदी",
    voicePreview: "AquaSense AI में आपका स्वागत है। हिंदी चुनने के लिए टैप करें।",
  },
  {
    code: "mr",
    name: "Marathi",
    nativeName: "मराठी",
    voicePreview: "AquaSense AI मध्ये आपले स्वागत आहे। मराठी निवडण्यासाठी टॅप करा.",
  },
];

interface LanguageSelectorProps {
  onSelect: (language: Language) => void;
}

export function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  const { speak, isSpeaking } = useApp();

  const handleLanguageHover = (lang: (typeof languages)[0]) => {
    speak(lang.voicePreview);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Animated water drop icon */}
      <div className="mb-8 relative">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
          <svg
            viewBox="0 0 24 24"
            className="w-14 h-14 text-primary"
            fill="currentColor"
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-2 bg-primary/20 rounded-full blur-sm" />
      </div>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-center text-balance">
        AquaSense AI
      </h1>
      <p className="text-muted-foreground mb-12 text-center text-lg">
        Select Your Language / अपनी भाषा चुनें / तुमची भाषा निवडा
      </p>

      {/* Language buttons */}
      <div className="flex flex-col gap-4 w-full max-w-md">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onSelect(lang.code)}
            onMouseEnter={() => handleLanguageHover(lang)}
            onFocus={() => handleLanguageHover(lang)}
            className={cn(
              "relative group w-full p-6 rounded-2xl border-2 border-border",
              "bg-card hover:bg-secondary/50 transition-all duration-300",
              "hover:border-primary hover:shadow-lg hover:shadow-primary/10",
              "focus:outline-none focus:ring-4 focus:ring-primary/30 focus:border-primary",
              "active:scale-[0.98]"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col items-start">
                <span className="text-2xl font-semibold text-foreground">
                  {lang.nativeName}
                </span>
                {lang.code !== "en" && (
                  <span className="text-sm text-muted-foreground mt-1">
                    {lang.name}
                  </span>
                )}
              </div>
              <div
                className={cn(
                  "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center",
                  "group-hover:bg-primary/20 transition-colors",
                  isSpeaking && "animate-pulse"
                )}
              >
                <Volume2 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Voice indicator */}
      <p className="mt-8 text-sm text-muted-foreground text-center flex items-center gap-2">
        <Volume2 className="w-4 h-4" />
        Tap to hear voice preview
      </p>
    </div>
  );
}
