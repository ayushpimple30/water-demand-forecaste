"use client";

import React from "react"

import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  Droplets,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CloudRain,
  Thermometer,
  Volume2,
} from "lucide-react";
import { useEffect } from "react";

// Sample data for water demand forecast
const weeklyForecastData = [
  { day: "Mon", demand: 245, predicted: 240 },
  { day: "Tue", demand: 258, predicted: 255 },
  { day: "Wed", demand: 275, predicted: 270 },
  { day: "Thu", demand: 290, predicted: 285 },
  { day: "Fri", demand: 310, predicted: 305 },
  { day: "Sat", demand: 285, predicted: 290 },
  { day: "Sun", demand: 260, predicted: 265 },
];

const zoneData = [
  { zone: "North", consumption: 120, capacity: 150 },
  { zone: "South", consumption: 95, capacity: 130 },
  { zone: "East", consumption: 140, capacity: 160 },
  { zone: "West", consumption: 85, capacity: 120 },
  { zone: "Central", consumption: 165, capacity: 180 },
];

const chartConfig: ChartConfig = {
  demand: {
    label: "Actual Demand",
    color: "var(--chart-1)",
  },
  predicted: {
    label: "Predicted",
    color: "var(--chart-2)",
  },
  consumption: {
    label: "Consumption",
    color: "var(--chart-1)",
  },
  capacity: {
    label: "Capacity",
    color: "var(--chart-3)",
  },
};

export function Dashboard() {
  const { t, mode, speak } = useApp();

  // Voice announcement for simple mode
  useEffect(() => {
    if (mode === "simple") {
      const timer = setTimeout(() => {
        speak(t("demandHighToday"));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [mode, speak, t]);

  // Simple mode dashboard
  if (mode === "simple") {
    return <SimpleDashboard />;
  }

  // Advanced mode dashboard
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {t("dashboard")}
        </h1>
        <p className="text-muted-foreground">
          Real-time water demand monitoring and forecasting
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Today's Demand"
          value="285 ML"
          change="+12%"
          trend="up"
          icon={Droplets}
        />
        <MetricCard
          title="Supply Status"
          value="92%"
          change="Normal"
          trend="stable"
          icon={TrendingUp}
        />
        <MetricCard
          title="Active Leaks"
          value="3"
          change="-2 from yesterday"
          trend="down"
          icon={AlertTriangle}
        />
        <MetricCard
          title="Temperature"
          value="32°C"
          change="Sunny"
          trend="stable"
          icon={Thermometer}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Forecast Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              7-Day Demand Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <AreaChart data={weeklyForecastData}>
                <defs>
                  <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="demand"
                  stroke="var(--chart-1)"
                  fill="url(#demandGradient)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="var(--chart-2)"
                  fill="url(#predictedGradient)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ChartContainer>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 border-t-2 border-dashed border-chart-2 px-2" />
                <span className="text-muted-foreground">Predicted</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Zone-wise Consumption */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-primary" />
              Zone-wise Consumption (ML)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <BarChart data={zoneData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal />
                <XAxis type="number" className="text-xs" />
                <YAxis dataKey="zone" type="category" className="text-xs" width={60} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="consumption"
                  fill="var(--chart-1)"
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                />
                <Bar
                  dataKey="capacity"
                  fill="var(--chart-3)"
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                  opacity={0.4}
                />
              </BarChart>
            </ChartContainer>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Consumption</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-3 opacity-40" />
                <span className="text-muted-foreground">Capacity</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and Weather Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Alerts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Recent Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <AlertItem
              severity="high"
              message="High demand expected in Central Zone tomorrow"
              time="2 hours ago"
            />
            <AlertItem
              severity="medium"
              message="Potential leak detected in North Zone, Sector 5"
              time="4 hours ago"
            />
            <AlertItem
              severity="low"
              message="Water quality check scheduled for East Zone"
              time="6 hours ago"
            />
          </CardContent>
        </Card>

        {/* Weather Impact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-info" />
              Weather Impact
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <Thermometer className="w-5 h-5 text-warning" />
                <span className="font-medium">Temperature</span>
              </div>
              <span className="font-bold">32°C</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
              <div className="flex items-center gap-3">
                <CloudRain className="w-5 h-5 text-info" />
                <span className="font-medium">Rain Forecast</span>
              </div>
              <span className="font-bold">20%</span>
            </div>
            <div className="p-3 bg-warning/10 border border-warning/30 rounded-lg">
              <p className="text-sm text-warning-foreground">
                High temperatures may increase demand by 15-20% this week
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SimpleDashboard() {
  const { t, speak, isSpeaking } = useApp();

  const handleSpeak = (message: string) => {
    speak(message);
  };

  return (
    <div className="space-y-6">
      {/* Big Status Card */}
      <Card
        className="bg-warning/10 border-warning/30 cursor-pointer hover:bg-warning/15 transition-colors"
        onClick={() => handleSpeak(t("demandHighToday"))}
      >
        <CardContent className="p-8 text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-warning/20 flex items-center justify-center">
            <Droplets className="w-12 h-12 text-warning" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {t("demandHighToday")}
          </h2>
          <Badge variant="outline" className="text-lg px-4 py-1 bg-warning/20 border-warning/30 text-warning-foreground">
            {t("high")}
          </Badge>
          <button
            className={cn(
              "flex items-center gap-2 mx-auto mt-4 text-primary",
              isSpeaking && "animate-pulse"
            )}
          >
            <Volume2 className="w-6 h-6" />
            <span className="text-sm">Tap to listen</span>
          </button>
        </CardContent>
      </Card>

      {/* Simple Status Grid */}
      <div className="grid grid-cols-2 gap-4">
        <SimpleStatusCard
          icon={Droplets}
          label={t("waterDemand")}
          status={t("high")}
          color="warning"
          onClick={() => handleSpeak(t("demandHighToday"))}
        />
        <SimpleStatusCard
          icon={AlertTriangle}
          label={t("leakDetection")}
          status="3"
          color="destructive"
          onClick={() => handleSpeak(t("leakDetectedAlert"))}
        />
        <SimpleStatusCard
          icon={Thermometer}
          label={t("temperature")}
          status="32°C"
          color="info"
          onClick={() => handleSpeak("Temperature is 32 degrees")}
        />
        <SimpleStatusCard
          icon={CloudRain}
          label={t("rainfall")}
          status={t("low")}
          color="success"
          onClick={() => handleSpeak(t("lowRainfallAlert"))}
        />
      </div>

      {/* Conservation Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{t("conservationTips")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <TipCard message={t("tip1")} onClick={() => handleSpeak(t("tip1"))} />
          <TipCard message={t("tip2")} onClick={() => handleSpeak(t("tip2"))} />
          <TipCard message={t("tip3")} onClick={() => handleSpeak(t("tip3"))} />
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "stable";
  icon: React.ElementType;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <div className="flex items-center gap-1 text-sm">
              {trend === "up" && <TrendingUp className="w-4 h-4 text-warning" />}
              {trend === "down" && <TrendingDown className="w-4 h-4 text-success" />}
              <span
                className={cn(
                  "text-muted-foreground",
                  trend === "up" && "text-warning",
                  trend === "down" && "text-success"
                )}
              >
                {change}
              </span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AlertItem({
  severity,
  message,
  time,
}: {
  severity: "high" | "medium" | "low";
  message: string;
  time: string;
}) {
  const severityColors = {
    high: "bg-destructive/10 border-destructive/30 text-destructive",
    medium: "bg-warning/10 border-warning/30 text-warning",
    low: "bg-info/10 border-info/30 text-info",
  };

  return (
    <div
      className={cn(
        "p-3 rounded-lg border flex items-start gap-3",
        severityColors[severity]
      )}
    >
      <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{message}</p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
    </div>
  );
}

function SimpleStatusCard({
  icon: Icon,
  label,
  status,
  color,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  status: string;
  color: "warning" | "destructive" | "info" | "success";
  onClick: () => void;
}) {
  const colorClasses = {
    warning: "bg-warning/10 border-warning/30",
    destructive: "bg-destructive/10 border-destructive/30",
    info: "bg-info/10 border-info/30",
    success: "bg-success/10 border-success/30",
  };

  const iconColors = {
    warning: "text-warning",
    destructive: "text-destructive",
    info: "text-info",
    success: "text-success",
  };

  return (
    <Card
      className={cn(
        "cursor-pointer hover:scale-[1.02] transition-transform",
        colorClasses[color]
      )}
      onClick={onClick}
    >
      <CardContent className="p-6 text-center">
        <div
          className={cn(
            "w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center",
            `bg-${color}/20`
          )}
          style={{ backgroundColor: `var(--${color})`, opacity: 0.2 }}
        >
          <Icon className={cn("w-8 h-8", iconColors[color])} />
        </div>
        <p className="text-sm text-muted-foreground mb-1">{label}</p>
        <p className="text-xl font-bold text-foreground">{status}</p>
      </CardContent>
    </Card>
  );
}

function TipCard({ message, onClick }: { message: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 bg-success/10 border border-success/30 rounded-xl text-left hover:bg-success/15 transition-colors flex items-center gap-3"
    >
      <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center shrink-0">
        <Droplets className="w-5 h-5 text-success" />
      </div>
      <span className="text-foreground font-medium">{message}</span>
      <Volume2 className="w-5 h-5 text-muted-foreground ml-auto shrink-0" />
    </button>
  );
}
