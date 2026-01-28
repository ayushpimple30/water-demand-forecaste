"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

export type Language = "en" | "hi" | "mr";
export type AppMode = "simple" | "advanced";

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    mr: string;
  };
}

export const translations: Translations = {
  // Language Selection
  selectLanguage: {
    en: "Select Your Language",
    hi: "अपनी भाषा चुनें",
    mr: "तुमची भाषा निवडा",
  },
  english: {
    en: "English",
    hi: "English",
    mr: "English",
  },
  hindi: {
    en: "Hindi",
    hi: "हिंदी",
    mr: "हिंदी",
  },
  marathi: {
    en: "Marathi",
    hi: "मराठी",
    mr: "मराठी",
  },
  // Mode Selection
  modeQuestion: {
    en: "Do you want simple guidance to use this app?",
    hi: "क्या आप इस ऐप को सरल तरीके से समझना चाहते हैं?",
    mr: "आपल्याला हे अ‍ॅप सोप्या पद्धतीने समजून घ्यायचे आहे का?",
  },
  simpleMode: {
    en: "Yes, Simple Mode",
    hi: "हां, सरल मोड",
    mr: "होय, साधा मोड",
  },
  advancedMode: {
    en: "No, Advanced Mode",
    hi: "नहीं, उन्नत मोड",
    mr: "नाही, प्रगत मोड",
  },
  simpleModeDesc: {
    en: "Voice guidance, large icons, easy to understand",
    hi: "आवाज मार्गदर्शन, बड़े आइकन, समझने में आसान",
    mr: "आवाज मार्गदर्शन, मोठे चिन्ह, समजण्यास सोपे",
  },
  advancedModeDesc: {
    en: "Full dashboards, charts, and detailed analytics",
    hi: "पूर्ण डैशबोर्ड, चार्ट और विस्तृत विश्लेषण",
    mr: "संपूर्ण डॅशबोर्ड, चार्ट आणि तपशीलवार विश्लेषण",
  },
  // Navigation
  dashboard: {
    en: "Dashboard",
    hi: "डैशबोर्ड",
    mr: "डॅशबोर्ड",
  },
  forecast: {
    en: "Forecast",
    hi: "पूर्वानुमान",
    mr: "अंदाज",
  },
  leakDetection: {
    en: "Leak Detection",
    hi: "रिसाव पहचान",
    mr: "गळती शोध",
  },
  alerts: {
    en: "Alerts",
    hi: "अलर्ट",
    mr: "सूचना",
  },
  settings: {
    en: "Settings",
    hi: "सेटिंग्स",
    mr: "सेटिंग्ज",
  },
  citizenAwareness: {
    en: "Citizen Awareness",
    hi: "नागरिक जागरूकता",
    mr: "नागरिक जागृती",
  },
  // Dashboard
  waterDemand: {
    en: "Water Demand",
    hi: "पानी की मांग",
    mr: "पाण्याची मागणी",
  },
  todayStatus: {
    en: "Today's Water Status",
    hi: "आज की पानी स्थिति",
    mr: "आजची पाण्याची स्थिती",
  },
  high: {
    en: "High",
    hi: "उच्च",
    mr: "उच्च",
  },
  medium: {
    en: "Medium",
    hi: "मध्यम",
    mr: "मध्यम",
  },
  low: {
    en: "Low",
    hi: "कम",
    mr: "कमी",
  },
  normal: {
    en: "Normal",
    hi: "सामान्य",
    mr: "सामान्य",
  },
  // Alerts
  highDemandAlert: {
    en: "High water use expected tomorrow",
    hi: "कल पानी का उपयोग अधिक होने की उम्मीद है",
    mr: "उद्या पाण्याचा वापर जास्त अपेक्षित आहे",
  },
  leakDetectedAlert: {
    en: "Leak detected nearby",
    hi: "पास में रिसाव का पता चला",
    mr: "जवळपास गळती आढळली",
  },
  lowRainfallAlert: {
    en: "Low rainfall risk",
    hi: "कम वर्षा का खतरा",
    mr: "कमी पावसाचा धोका",
  },
  // Simple Mode Messages
  saveWater: {
    en: "Save water today",
    hi: "आज पानी बचाएं",
    mr: "आज पाणी वाचवा",
  },
  demandHighToday: {
    en: "Water demand is high today",
    hi: "आज पानी की मांग अधिक है",
    mr: "आज पाण्याची मागणी जास्त आहे",
  },
  demandNormalToday: {
    en: "Water demand is normal today",
    hi: "आज पानी की मांग सामान्य है",
    mr: "आज पाण्याची मागणी सामान्य आहे",
  },
  // Conservation tips
  conservationTips: {
    en: "Conservation Tips",
    hi: "संरक्षण सुझाव",
    mr: "संवर्धन टिपा",
  },
  tip1: {
    en: "Turn off tap while brushing",
    hi: "ब्रश करते समय नल बंद करें",
    mr: "ब्रश करताना नळ बंद करा",
  },
  tip2: {
    en: "Fix leaking taps immediately",
    hi: "टपकने वाले नल तुरंत ठीक करें",
    mr: "गळणारे नळ लगेच दुरुस्त करा",
  },
  tip3: {
    en: "Use bucket instead of shower",
    hi: "शॉवर की जगह बाल्टी का उपयोग करें",
    mr: "शॉवरऐवजी बादली वापरा",
  },
  // Weather
  enableWeather: {
    en: "Enable weather data for better predictions?",
    hi: "बेहतर भविष्यवाणी के लिए मौसम डेटा सक्षम करें?",
    mr: "चांगल्या अंदाजासाठी हवामान डेटा सक्षम करायचा?",
  },
  temperature: {
    en: "Temperature",
    hi: "तापमान",
    mr: "तापमान",
  },
  rainfall: {
    en: "Rainfall",
    hi: "वर्षा",
    mr: "पाऊस",
  },
  // Units
  liters: {
    en: "Liters",
    hi: "लीटर",
    mr: "लिटर",
  },
  millionLiters: {
    en: "Million Liters",
    hi: "मिलियन लीटर",
    mr: "दशलक्ष लिटर",
  },
  // Time
  today: {
    en: "Today",
    hi: "आज",
    mr: "आज",
  },
  tomorrow: {
    en: "Tomorrow",
    hi: "कल",
    mr: "उद्या",
  },
  thisWeek: {
    en: "This Week",
    hi: "इस सप्ताह",
    mr: "या आठवड्यात",
  },
  thisMonth: {
    en: "This Month",
    hi: "इस महीने",
    mr: "या महिन्यात",
  },
  // Zones
  zone: {
    en: "Zone",
    hi: "क्षेत्र",
    mr: "झोन",
  },
  allZones: {
    en: "All Zones",
    hi: "सभी क्षेत्र",
    mr: "सर्व झोन",
  },
  // Actions
  viewDetails: {
    en: "View Details",
    hi: "विवरण देखें",
    mr: "तपशील पहा",
  },
  changeLanguage: {
    en: "Change Language",
    hi: "भाषा बदलें",
    mr: "भाषा बदला",
  },
  changeMode: {
    en: "Change Mode",
    hi: "मोड बदलें",
    mr: "मोड बदला",
  },
  // Pricing
  dynamicPricing: {
    en: "Dynamic Pricing",
    hi: "गतिशील मूल्य निर्धारण",
    mr: "डायनॅमिक किंमत",
  },
  advisoryOnly: {
    en: "Advisory Only",
    hi: "केवल सलाहकार",
    mr: "केवळ सल्लागार",
  },
};

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  isOnboarded: boolean;
  setIsOnboarded: (value: boolean) => void;
  t: (key: string) => string;
  speak: (text: string) => void;
  isSpeaking: boolean;
  stopSpeaking: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mode, setModeState] = useState<AppMode>("advanced");
  const [isOnboarded, setIsOnboardedState] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Load saved preferences on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("aquasense-language") as Language;
    const savedMode = localStorage.getItem("aquasense-mode") as AppMode;
    const savedOnboarded = localStorage.getItem("aquasense-onboarded");

    if (savedLanguage) setLanguageState(savedLanguage);
    if (savedMode) setModeState(savedMode);
    if (savedOnboarded === "true") setIsOnboardedState(true);

    setIsHydrated(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("aquasense-language", lang);
  };

  const setMode = (newMode: AppMode) => {
    setModeState(newMode);
    localStorage.setItem("aquasense-mode", newMode);
  };

  const setIsOnboarded = (value: boolean) => {
    setIsOnboardedState(value);
    localStorage.setItem("aquasense-onboarded", String(value));
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Set language for speech
    const langMap: Record<Language, string> = {
      en: "en-IN",
      hi: "hi-IN",
      mr: "mr-IN",
    };
    utterance.lang = langMap[language];
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Don't render children until hydrated to prevent mismatch
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        mode,
        setMode,
        isOnboarded,
        setIsOnboarded,
        t,
        speak,
        isSpeaking,
        stopSpeaking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
