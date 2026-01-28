"use client";

import React from "react"

import { useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  TrendingUp,
  Droplets,
  Bell,
  Settings,
  Users,
  Menu,
  X,
  Volume2,
  VolumeX,
  Globe,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type View =
  | "dashboard"
  | "forecast"
  | "leakDetection"
  | "alerts"
  | "citizenAwareness"
  | "settings";

interface AppShellProps {
  children?: React.ReactNode;
  currentView: View;
  onViewChange: (view: View) => void;
}

export function AppShell({ children, currentView, onViewChange }: AppShellProps) {
  const { t, mode, language, setLanguage, setMode, speak, isSpeaking, stopSpeaking } =
    useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: { id: View; icon: React.ElementType; label: string }[] = [
    { id: "dashboard", icon: LayoutDashboard, label: t("dashboard") },
    { id: "forecast", icon: TrendingUp, label: t("forecast") },
    { id: "leakDetection", icon: Droplets, label: t("leakDetection") },
    { id: "alerts", icon: Bell, label: t("alerts") },
    { id: "citizenAwareness", icon: Users, label: t("citizenAwareness") },
    { id: "settings", icon: Settings, label: t("settings") },
  ];

  const handleNavClick = (view: View) => {
    onViewChange(view);
    setSidebarOpen(false);
    if (mode === "simple") {
      const item = navItems.find((n) => n.id === view);
      if (item) speak(item.label);
    }
  };

  const languageLabels = {
    en: "English",
    hi: "हिंदी",
    mr: "मराठी",
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          "hidden md:flex flex-col w-64 bg-sidebar text-sidebar-foreground",
          "border-r border-sidebar-border fixed h-full z-40"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sidebar-primary/20 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-sidebar-primary"
                fill="currentColor"
              >
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-lg text-sidebar-foreground">AquaSense AI</h1>
              <span className="text-xs text-sidebar-foreground/60">
                {mode === "simple" ? t("simpleMode").replace("Yes, ", "") : t("advancedMode").replace("No, ", "")}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left",
                "transition-all duration-200",
                currentView === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom controls */}
        <div className="p-4 border-t border-sidebar-border space-y-2">
          {/* Voice toggle for simple mode */}
          {mode === "simple" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={isSpeaking ? stopSpeaking : () => speak(t("dashboard"))}
              className="w-full justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground"
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 mr-2" />
              ) : (
                <Volume2 className="w-4 h-4 mr-2" />
              )}
              {isSpeaking ? "Stop Voice" : "Voice On"}
            </Button>
          )}

          {/* Language selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-between text-sidebar-foreground/80 hover:text-sidebar-foreground"
              >
                <span className="flex items-center">
                  <Globe className="w-4 h-4 mr-2" />
                  {languageLabels[language]}
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <DropdownMenuItem onClick={() => setLanguage("en")}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("hi")}>
                हिंदी (Hindi)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("mr")}>
                मराठी (Marathi)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mode toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMode(mode === "simple" ? "advanced" : "simple")}
            className="w-full justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground"
          >
            <Settings className="w-4 h-4 mr-2" />
            {t("changeMode")}
          </Button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-sidebar text-sidebar-foreground",
          "transform transition-transform duration-300 ease-out md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Close button */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-sidebar-accent"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo */}
        <div className="p-6 pt-16 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sidebar-primary/20 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-sidebar-primary"
                fill="currentColor"
              >
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-lg text-sidebar-foreground">AquaSense AI</h1>
              <span className="text-xs text-sidebar-foreground/60">
                {mode === "simple" ? t("simpleMode").replace("Yes, ", "") : t("advancedMode").replace("No, ", "")}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-4 rounded-xl text-left",
                "transition-all duration-200",
                mode === "simple" && "py-5",
                currentView === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className={cn("shrink-0", mode === "simple" ? "w-7 h-7" : "w-5 h-5")} />
              <span className={cn("font-medium", mode === "simple" && "text-lg")}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Bottom controls */}
        <div className="p-4 border-t border-sidebar-border space-y-2">
          {mode === "simple" && (
            <Button
              variant="ghost"
              size="lg"
              onClick={isSpeaking ? stopSpeaking : () => speak(t("dashboard"))}
              className="w-full justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground"
            >
              {isSpeaking ? (
                <VolumeX className="w-5 h-5 mr-2" />
              ) : (
                <Volume2 className="w-5 h-5 mr-2" />
              )}
              {isSpeaking ? "Stop Voice" : "Voice On"}
            </Button>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="lg"
                className="w-full justify-between text-sidebar-foreground/80 hover:text-sidebar-foreground"
              >
                <span className="flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  {languageLabels[language]}
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem onClick={() => setLanguage("en")}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("hi")}>
                हिंदी (Hindi)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("mr")}>
                मराठी (Marathi)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="lg"
            onClick={() => setMode(mode === "simple" ? "advanced" : "simple")}
            className="w-full justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground"
          >
            <Settings className="w-5 h-5 mr-2" />
            {t("changeMode")}
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-64">
        {/* Mobile header */}
        <header className="md:hidden sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className={cn(
                "p-2 rounded-xl hover:bg-secondary transition-colors",
                mode === "simple" && "p-3"
              )}
            >
              <Menu className={cn(mode === "simple" ? "w-7 h-7" : "w-5 h-5")} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                >
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
              </div>
              <span className="font-semibold text-foreground">AquaSense AI</span>
            </div>
            <div className="w-10" /> {/* Spacer for centering */}
          </div>
        </header>

        {/* Page content */}
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
