"use client";

import React from "react"

import { useState, useEffect } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Droplets,
  TrendingDown,
  Trophy,
  Lightbulb,
  Volume2,
  Star,
  Target,
  Leaf,
  ChevronRight,
  Sparkles,
} from "lucide-react";

// Gamification data
const savingsData = {
  dailyTarget: 200,
  dailySaved: 145,
  weeklyTarget: 1400,
  weeklySaved: 980,
  monthlyTarget: 6000,
  monthlySaved: 4200,
  streak: 5,
  level: 3,
  points: 2450,
  nextLevelPoints: 3000,
};

const tips = [
  {
    id: 1,
    title: "Turn off tap while brushing",
    impact: "Save 6 liters/day",
    icon: Droplets,
    category: "daily",
  },
  {
    id: 2,
    title: "Use bucket instead of shower",
    impact: "Save 40 liters/day",
    icon: Droplets,
    category: "daily",
  },
  {
    id: 3,
    title: "Fix leaking taps immediately",
    impact: "Save 15,000 liters/year",
    icon: Droplets,
    category: "maintenance",
  },
  {
    id: 4,
    title: "Water plants in early morning",
    impact: "Reduce evaporation by 30%",
    icon: Leaf,
    category: "garden",
  },
  {
    id: 5,
    title: "Collect AC water for plants",
    impact: "Save 20 liters/day",
    icon: Droplets,
    category: "reuse",
  },
];

const achievements = [
  { id: 1, name: "First Drop", description: "Started saving water", earned: true, icon: Star },
  { id: 2, name: "Week Warrior", description: "7-day saving streak", earned: true, icon: Trophy },
  { id: 3, name: "Eco Champion", description: "Saved 1000L in a month", earned: true, icon: Leaf },
  { id: 4, name: "Master Saver", description: "Reached Level 5", earned: false, icon: Target },
];

export function CitizenAwarenessView() {
  const { t, mode, speak } = useApp();

  useEffect(() => {
    if (mode === "simple") {
      speak(t("saveWater"));
    }
  }, [mode, speak, t]);

  // Both modes share the same animated dashboard, but with different complexity levels
  return mode === "simple" ? <SimpleCitizenView /> : <AdvancedCitizenView />;
}

function AdvancedCitizenView() {
  const { t } = useApp();
  const dailyProgress = (savingsData.dailySaved / savingsData.dailyTarget) * 100;
  const weeklyProgress = (savingsData.weeklySaved / savingsData.weeklyTarget) * 100;
  const levelProgress =
    ((savingsData.points - (savingsData.level - 1) * 1000) /
      (savingsData.nextLevelPoints - (savingsData.level - 1) * 1000)) *
    100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {t("citizenAwareness")}
        </h1>
        <p className="text-muted-foreground">
          Track your water conservation journey and earn rewards
        </p>
      </div>

      {/* Today's Status - Animated */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20 p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Animated Water Drop */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                <div className="w-24 h-24 rounded-full bg-primary/30 flex items-center justify-center">
                  <WaterDropAnimation progress={dailyProgress} />
                </div>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">
                  {Math.round(dailyProgress)}% today
                </Badge>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {t("todayStatus")}
              </h2>
              <p className="text-4xl font-bold text-primary mb-1">
                {savingsData.dailySaved}L
              </p>
              <p className="text-muted-foreground">
                saved out of {savingsData.dailyTarget}L target
              </p>

              {/* Streak */}
              <div className="flex items-center gap-2 mt-4 justify-center md:justify-start">
                <div className="flex items-center gap-1 px-3 py-1 bg-warning/20 rounded-full">
                  <Sparkles className="w-4 h-4 text-warning" />
                  <span className="font-semibold text-warning">
                    {savingsData.streak} day streak!
                  </span>
                </div>
              </div>
            </div>

            {/* Level Progress */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-accent/30 flex items-center justify-center mb-2">
                <span className="text-3xl font-bold text-accent-foreground">
                  L{savingsData.level}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {savingsData.points} / {savingsData.nextLevelPoints} pts
              </p>
              <Progress value={levelProgress} className="w-24 h-2 mt-2" />
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SavingsCard
          title="Today"
          saved={savingsData.dailySaved}
          target={savingsData.dailyTarget}
          unit="L"
        />
        <SavingsCard
          title={t("thisWeek")}
          saved={savingsData.weeklySaved}
          target={savingsData.weeklyTarget}
          unit="L"
        />
        <SavingsCard
          title={t("thisMonth")}
          saved={savingsData.monthlySaved}
          target={savingsData.monthlyTarget}
          unit="L"
        />
      </div>

      {/* Conservation Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-warning" />
            {t("conservationTips")}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tips.map((tip) => (
            <TipCard key={tip.id} tip={tip} />
          ))}
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </CardContent>
      </Card>

      {/* Dynamic Pricing Advisory */}
      <Card className="border-info/30 bg-info/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-info" />
            {t("dynamicPricing")}
            <Badge variant="outline" className="ml-2 border-info text-info">
              {t("advisoryOnly")}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PricingTier tier="Basic" range="0-200L" rate="Rs. 5/L" recommended />
            <PricingTier tier="Standard" range="201-500L" rate="Rs. 8/L" />
            <PricingTier tier="Premium" range="500L+" rate="Rs. 12/L" />
          </div>
          <p className="text-sm text-muted-foreground mt-4 text-center">
            * AI-suggested pricing to encourage conservation. Advisory only - no automatic billing.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function SimpleCitizenView() {
  const { t, speak, isSpeaking } = useApp();
  const dailyProgress = (savingsData.dailySaved / savingsData.dailyTarget) * 100;

  const simpleTips = tips.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
          <Leaf className="w-6 h-6 text-success" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("citizenAwareness")}</h1>
          <p className="text-muted-foreground">{t("saveWater")}</p>
        </div>
      </div>

      {/* Big Animated Status Card */}
      <Card
        className="bg-success/10 border-success/30 cursor-pointer overflow-hidden"
        onClick={() => speak(t("saveWater"))}
      >
        <CardContent className="p-8 text-center">
          {/* Animated Water Drop */}
          <div className="relative mx-auto w-32 h-32 mb-6">
            <div className="absolute inset-0 rounded-full bg-success/20 animate-ping" />
            <div className="relative w-full h-full rounded-full bg-success/30 flex items-center justify-center">
              <WaterDropAnimation progress={dailyProgress} large />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">{t("saveWater")}</h2>
          <p className="text-5xl font-bold text-success mb-2">{savingsData.dailySaved}L</p>
          <p className="text-muted-foreground text-lg">saved today!</p>

          {/* Progress Bar */}
          <div className="mt-6 max-w-xs mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold text-success">{Math.round(dailyProgress)}%</span>
            </div>
            <div className="h-4 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-success rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${dailyProgress}%` }}
              />
            </div>
          </div>

          {/* Streak Badge */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-warning/20 rounded-full">
            <Sparkles className="w-5 h-5 text-warning" />
            <span className="font-bold text-warning">{savingsData.streak} day streak!</span>
          </div>

          <button
            className={cn(
              "flex items-center gap-2 mx-auto mt-6 text-primary",
              isSpeaking && "animate-pulse"
            )}
          >
            <Volume2 className="w-5 h-5" />
            <span className="text-sm">Tap to listen</span>
          </button>
        </CardContent>
      </Card>

      {/* Simple Tips */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">{t("conservationTips")}</h3>
        {simpleTips.map((tip) => (
          <Card
            key={tip.id}
            className="bg-primary/5 border-primary/20 cursor-pointer hover:scale-[1.01] transition-transform"
            onClick={() => speak(tip.title)}
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Droplets className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-lg text-foreground">{tip.title}</p>
                <p className="text-muted-foreground">{tip.impact}</p>
              </div>
              <Volume2 className="w-5 h-5 text-muted-foreground shrink-0" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <Card className="bg-warning/5 border-warning/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-warning/20 flex items-center justify-center shrink-0">
              <Trophy className="w-8 h-8 text-warning" />
            </div>
            <div>
              <p className="font-bold text-lg text-foreground">Level {savingsData.level} Saver!</p>
              <p className="text-muted-foreground">{savingsData.points} points earned</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function WaterDropAnimation({ progress, large = false }: { progress: number; large?: boolean }) {
  const size = large ? "w-20 h-20" : "w-16 h-16";
  const iconSize = large ? "w-10 h-10" : "w-8 h-8";

  return (
    <div className={cn("relative", size)}>
      <svg viewBox="0 0 24 24" className={cn("text-primary", iconSize)} fill="currentColor">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
      {/* Animated ripple effect */}
      <div
        className="absolute inset-0 rounded-full border-2 border-primary/50 animate-ping"
        style={{ animationDuration: "2s" }}
      />
    </div>
  );
}

function SavingsCard({
  title,
  saved,
  target,
  unit,
}: {
  title: string;
  saved: number;
  target: number;
  unit: string;
}) {
  const progress = (saved / target) * 100;
  const isOnTrack = progress >= 70;

  return (
    <Card className={cn(isOnTrack ? "border-success/30" : "border-warning/30")}>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <div className="flex items-end gap-1 mb-3">
          <span className={cn("text-3xl font-bold", isOnTrack ? "text-success" : "text-warning")}>
            {saved}
          </span>
          <span className="text-muted-foreground">/ {target} {unit}</span>
        </div>
        <Progress value={progress} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2">
          {isOnTrack ? "On track!" : "Keep going!"}
        </p>
      </CardContent>
    </Card>
  );
}

function TipCard({
  tip,
}: {
  tip: { id: number; title: string; impact: string; icon: React.ElementType; category: string };
}) {
  return (
    <div className="p-4 bg-secondary/50 rounded-xl border border-border flex items-start gap-3 hover:bg-secondary/70 transition-colors cursor-pointer">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
        <tip.icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{tip.title}</p>
        <p className="text-sm text-success mt-1">{tip.impact}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
    </div>
  );
}

function AchievementCard({
  achievement,
}: {
  achievement: { id: number; name: string; description: string; earned: boolean; icon: React.ElementType };
}) {
  return (
    <div
      className={cn(
        "p-4 rounded-xl border text-center transition-all",
        achievement.earned
          ? "bg-warning/10 border-warning/30"
          : "bg-muted/50 border-border opacity-50"
      )}
    >
      <div
        className={cn(
          "w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center",
          achievement.earned ? "bg-warning/20" : "bg-muted"
        )}
      >
        <achievement.icon
          className={cn("w-6 h-6", achievement.earned ? "text-warning" : "text-muted-foreground")}
        />
      </div>
      <p className="font-medium text-foreground text-sm">{achievement.name}</p>
      <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
      {achievement.earned && (
        <Badge className="mt-2 bg-warning/20 text-warning border-warning/30" variant="outline">
          Earned
        </Badge>
      )}
    </div>
  );
}

function PricingTier({
  tier,
  range,
  rate,
  recommended = false,
}: {
  tier: string;
  range: string;
  rate: string;
  recommended?: boolean;
}) {
  return (
    <div
      className={cn(
        "p-4 rounded-xl border text-center",
        recommended ? "bg-success/10 border-success/30" : "bg-secondary/50 border-border"
      )}
    >
      {recommended && (
        <Badge className="bg-success text-success-foreground mb-2">Recommended</Badge>
      )}
      <p className="font-semibold text-foreground">{tier}</p>
      <p className="text-sm text-muted-foreground">{range}</p>
      <p className={cn("text-2xl font-bold mt-2", recommended ? "text-success" : "text-foreground")}>
        {rate}
      </p>
    </div>
  );
}
