"use client";

import React from "react"

import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  Settings,
  Globe,
  Volume2,
  Bell,
  Shield,
  Info,
  ChevronRight,
  Smartphone,
  Moon,
  Sun,
  BarChart3,
  Smile,
} from "lucide-react";

export function SettingsView() {
  const { t, mode, setMode, language, setLanguage, speak } = useApp();

  const languages = [
    { code: "en" as const, name: "English", nativeName: "English" },
    { code: "hi" as const, name: "Hindi", nativeName: "हिंदी" },
    { code: "mr" as const, name: "Marathi", nativeName: "मराठी" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {t("settings")}
        </h1>
        <p className="text-muted-foreground">
          Customize your AquaSense AI experience
        </p>
      </div>

      {/* Language Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            {t("changeLanguage")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                if (mode === "simple") {
                  speak(`Language changed to ${lang.name}`);
                }
              }}
              className={cn(
                "w-full p-4 rounded-xl border flex items-center justify-between",
                "transition-all hover:bg-secondary/50",
                language === lang.code
                  ? "border-primary bg-primary/5"
                  : "border-border"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    language === lang.code ? "bg-primary/20" : "bg-secondary"
                  )}
                >
                  <span className="font-bold text-foreground">
                    {lang.code.toUpperCase()}
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">{lang.nativeName}</p>
                  {lang.code !== "en" && (
                    <p className="text-sm text-muted-foreground">{lang.name}</p>
                  )}
                </div>
              </div>
              {language === lang.code && (
                <Badge className="bg-primary text-primary-foreground">Active</Badge>
              )}
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Mode Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            {t("changeMode")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Simple Mode */}
          <button
            onClick={() => {
              setMode("simple");
              speak("Simple mode activated");
            }}
            className={cn(
              "w-full p-4 rounded-xl border flex items-center justify-between",
              "transition-all hover:bg-secondary/50",
              mode === "simple"
                ? "border-success bg-success/5"
                : "border-border"
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  mode === "simple" ? "bg-success/20" : "bg-secondary"
                )}
              >
                <Smile
                  className={cn("w-6 h-6", mode === "simple" ? "text-success" : "text-muted-foreground")}
                />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">{t("simpleMode").replace("Yes, ", "")}</p>
                <p className="text-sm text-muted-foreground">{t("simpleModeDesc")}</p>
              </div>
            </div>
            {mode === "simple" && (
              <Badge className="bg-success text-success-foreground">Active</Badge>
            )}
          </button>

          {/* Advanced Mode */}
          <button
            onClick={() => setMode("advanced")}
            className={cn(
              "w-full p-4 rounded-xl border flex items-center justify-between",
              "transition-all hover:bg-secondary/50",
              mode === "advanced"
                ? "border-primary bg-primary/5"
                : "border-border"
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  mode === "advanced" ? "bg-primary/20" : "bg-secondary"
                )}
              >
                <BarChart3
                  className={cn("w-6 h-6", mode === "advanced" ? "text-primary" : "text-muted-foreground")}
                />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">{t("advancedMode").replace("No, ", "")}</p>
                <p className="text-sm text-muted-foreground">{t("advancedModeDesc")}</p>
              </div>
            </div>
            {mode === "advanced" && (
              <Badge className="bg-primary text-primary-foreground">Active</Badge>
            )}
          </button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingToggle
            icon={Bell}
            title="Push Notifications"
            description="Receive alerts on your device"
            defaultChecked
          />
          <SettingToggle
            icon={Volume2}
            title="Voice Alerts"
            description="Speak alerts aloud in Simple Mode"
            defaultChecked={mode === "simple"}
          />
          <SettingToggle
            icon={Smartphone}
            title="SMS Alerts"
            description="Receive critical alerts via SMS"
          />
        </CardContent>
      </Card>

      {/* Accessibility */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smile className="w-5 h-5 text-primary" />
            Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingToggle
            icon={Sun}
            title="High Contrast Mode"
            description="Increase visual contrast for better readability"
          />
          <SettingToggle
            icon={Volume2}
            title="Screen Reader Support"
            description="Enable enhanced screen reader compatibility"
            defaultChecked
          />
          <SettingToggle
            icon={Moon}
            title="Reduce Motion"
            description="Minimize animations for accessibility"
          />
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Privacy & Data
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-success/10 border border-success/30 rounded-xl mb-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Your Privacy is Protected</p>
                <p className="text-sm text-muted-foreground mt-1">
                  AquaSense AI uses only aggregated, anonymized data. No personal information 
                  or household-level tracking is performed. All AI decisions are transparent 
                  and explainable.
                </p>
              </div>
            </div>
          </div>
          <SettingLink title="Data Usage Policy" />
          <SettingLink title="AI Transparency Statement" />
          <SettingLink title="Terms of Service" />
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            About AquaSense AI
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <span className="text-muted-foreground">Version</span>
              <span className="font-medium text-foreground">1.0.0</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <span className="text-muted-foreground">Build</span>
              <span className="font-medium text-foreground">IEEE Hackathon 2026</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <span className="text-muted-foreground">AI Model</span>
              <span className="font-medium text-foreground">LSTM + Prophet Hybrid</span>
            </div>
          </div>

          {/* Reset App */}
          <div className="mt-6 pt-6 border-t border-border">
            <Button
              variant="outline"
              className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
              onClick={() => {
                if (confirm("Reset all settings and start fresh?")) {
                  localStorage.clear();
                  window.location.reload();
                }
              }}
            >
              Reset App
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingToggle({
  icon: Icon,
  title,
  description,
  defaultChecked = false,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-medium text-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function SettingLink({ title }: { title: string }) {
  return (
    <button className="w-full flex items-center justify-between p-3 hover:bg-secondary/50 rounded-lg transition-colors">
      <span className="text-foreground">{title}</span>
      <ChevronRight className="w-5 h-5 text-muted-foreground" />
    </button>
  );
}
