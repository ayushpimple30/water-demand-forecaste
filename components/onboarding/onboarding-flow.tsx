"use client";

import { useState } from "react";
import { useApp, type Language, type AppMode } from "@/components/providers/app-provider";
import { LanguageSelector } from "./language-selector";
import { ModeSelector } from "./mode-selector";

type OnboardingStep = "language" | "mode";

export function OnboardingFlow() {
  const { setLanguage, setMode, setIsOnboarded } = useApp();
  const [step, setStep] = useState<OnboardingStep>("language");

  const handleLanguageSelect = (language: Language) => {
    setLanguage(language);
    setStep("mode");
  };

  const handleModeSelect = (mode: AppMode) => {
    setMode(mode);
    setIsOnboarded(true);
  };

  if (step === "language") {
    return <LanguageSelector onSelect={handleLanguageSelect} />;
  }

  return <ModeSelector onSelect={handleModeSelect} />;
}
