"use client";

import { useApp, type AppMode } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";
import { Volume2, BarChart3, Smile, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface ModeSelectorProps {
  onSelect: (mode: AppMode) => void;
}

export function ModeSelector({ onSelect }: ModeSelectorProps) {
  const { t, speak, isSpeaking, language } = useApp();

  // Speak the question on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      speak(t("modeQuestion"));
    }, 500);
    return () => clearTimeout(timer);
  }, [speak, t, language]);

  const handleModeHover = (mode: AppMode) => {
    if (mode === "simple") {
      speak(t("simpleModeDesc"));
    } else {
      speak(t("advancedModeDesc"));
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Animated water drop icon */}
      <div className="mb-8 relative">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="w-12 h-12 text-primary"
            fill="currentColor"
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
        </div>
      </div>

      {/* Question */}
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-center text-balance max-w-lg">
        {t("modeQuestion")}
      </h1>

      {/* Voice indicator */}
      <button
        onClick={() => speak(t("modeQuestion"))}
        className={cn(
          "flex items-center gap-2 text-sm text-primary mb-10 p-2 rounded-lg",
          "hover:bg-primary/10 transition-colors",
          isSpeaking && "animate-pulse"
        )}
      >
        <Volume2 className="w-5 h-5" />
        <span className="sr-only">Listen</span>
      </button>

      {/* Mode buttons */}
      <div className="flex flex-col gap-4 w-full max-w-md">
        {/* Simple Mode */}
        <button
          onClick={() => onSelect("simple")}
          onMouseEnter={() => handleModeHover("simple")}
          onFocus={() => handleModeHover("simple")}
          className={cn(
            "relative group w-full p-6 rounded-2xl border-2",
            "bg-success/10 border-success/30 hover:border-success",
            "hover:bg-success/20 transition-all duration-300",
            "hover:shadow-lg hover:shadow-success/10",
            "focus:outline-none focus:ring-4 focus:ring-success/30 focus:border-success",
            "active:scale-[0.98]"
          )}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-success/20 flex items-center justify-center shrink-0">
              <Smile className="w-8 h-8 text-success" />
            </div>
            <div className="flex flex-col items-start text-left flex-1">
              <span className="text-xl font-semibold text-foreground">
                {t("simpleMode")}
              </span>
              <span className="text-sm text-muted-foreground mt-1">
                {t("simpleModeDesc")}
              </span>
            </div>
            <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-success transition-colors" />
          </div>
        </button>

        {/* Advanced Mode */}
        <button
          onClick={() => onSelect("advanced")}
          onMouseEnter={() => handleModeHover("advanced")}
          onFocus={() => handleModeHover("advanced")}
          className={cn(
            "relative group w-full p-6 rounded-2xl border-2",
            "bg-primary/5 border-primary/30 hover:border-primary",
            "hover:bg-primary/10 transition-all duration-300",
            "hover:shadow-lg hover:shadow-primary/10",
            "focus:outline-none focus:ring-4 focus:ring-primary/30 focus:border-primary",
            "active:scale-[0.98]"
          )}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
            <div className="flex flex-col items-start text-left flex-1">
              <span className="text-xl font-semibold text-foreground">
                {t("advancedMode")}
              </span>
              <span className="text-sm text-muted-foreground mt-1">
                {t("advancedModeDesc")}
              </span>
            </div>
            <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </button>
      </div>
    </div>
  );
}
