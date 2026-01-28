"use client";

import { useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { AppShell } from "@/components/layout/app-shell";
import { Dashboard } from "@/components/views/dashboard";
import { ForecastView } from "@/components/views/forecast-view";
import { LeakDetectionView } from "@/components/views/leak-detection-view";
import { AlertsView } from "@/components/views/alerts-view";
import { CitizenAwarenessView } from "@/components/views/citizen-awareness-view";
import { SettingsView } from "@/components/views/settings-view";

type View =
  | "dashboard"
  | "forecast"
  | "leakDetection"
  | "alerts"
  | "citizenAwareness"
  | "settings";

export default function Home() {
  const { isOnboarded } = useApp();
  const [currentView, setCurrentView] = useState<View>("dashboard");

  // Show onboarding flow if not completed
  if (!isOnboarded) {
    return <OnboardingFlow />;
  }

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "forecast":
        return <ForecastView />;
      case "leakDetection":
        return <LeakDetectionView />;
      case "alerts":
        return <AlertsView />;
      case "citizenAwareness":
        return <CitizenAwarenessView />;
      case "settings":
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </AppShell>
  );
}
