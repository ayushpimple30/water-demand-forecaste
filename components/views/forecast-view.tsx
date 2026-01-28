"use client";

import { useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  Calendar,
  Brain,
  Info,
  Volume2,
  ChevronRight,
  Lightbulb,
} from "lucide-react";
import { useEffect } from "react";

// 7-day forecast data
const shortTermData = [
  { date: "Jan 28", demand: 285, lower: 270, upper: 300, confidence: 92 },
  { date: "Jan 29", demand: 310, lower: 290, upper: 330, confidence: 89 },
  { date: "Jan 30", demand: 295, lower: 275, upper: 315, confidence: 87 },
  { date: "Jan 31", demand: 280, lower: 260, upper: 300, confidence: 85 },
  { date: "Feb 1", demand: 320, lower: 295, upper: 345, confidence: 82 },
  { date: "Feb 2", demand: 340, lower: 310, upper: 370, confidence: 78 },
  { date: "Feb 3", demand: 300, lower: 270, upper: 330, confidence: 75 },
];

// 30-day forecast
const mediumTermData = [
  { week: "Week 1", demand: 295, lower: 275, upper: 315 },
  { week: "Week 2", demand: 310, lower: 285, upper: 335 },
  { week: "Week 3", demand: 325, lower: 295, upper: 355 },
  { week: "Week 4", demand: 340, lower: 305, upper: 375 },
];

// 90-day forecast
const longTermData = [
  { month: "Feb", demand: 310, lower: 280, upper: 340 },
  { month: "Mar", demand: 350, lower: 310, upper: 390 },
  { month: "Apr", demand: 380, lower: 330, upper: 430 },
];

const chartConfig: ChartConfig = {
  demand: {
    label: "Predicted Demand",
    color: "var(--chart-1)",
  },
  lower: {
    label: "Lower Bound",
    color: "var(--chart-2)",
  },
  upper: {
    label: "Upper Bound",
    color: "var(--chart-2)",
  },
};

const explainableInsights = [
  {
    factor: "Temperature Increase",
    impact: "+15%",
    description: "Expected 34°C on Feb 2 will increase residential cooling needs",
  },
  {
    factor: "Weekend Pattern",
    impact: "+8%",
    description: "Saturday/Sunday typically shows higher household consumption",
  },
  {
    factor: "Festival Season",
    impact: "+12%",
    description: "Republic Day celebrations expected to increase demand",
  },
  {
    factor: "Industrial Schedule",
    impact: "-5%",
    description: "Reduced factory operations on weekends",
  },
];

export function ForecastView() {
  const { t, mode, speak } = useApp();
  const [selectedPeriod, setSelectedPeriod] = useState<"7d" | "30d" | "90d">("7d");

  useEffect(() => {
    if (mode === "simple") {
      speak(t("highDemandAlert"));
    }
  }, [mode, speak, t]);

  if (mode === "simple") {
    return <SimpleForecastView />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {t("forecast")}
        </h1>
        <p className="text-muted-foreground">
          AI-powered water demand predictions with explainable insights
        </p>
      </div>

      {/* Period Selector */}
      <Tabs value={selectedPeriod} onValueChange={(v) => setSelectedPeriod(v as "7d" | "30d" | "90d")}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="7d">7 Days</TabsTrigger>
          <TabsTrigger value="30d">30 Days</TabsTrigger>
          <TabsTrigger value="90d">90 Days</TabsTrigger>
        </TabsList>

        {/* 7 Day Forecast */}
        <TabsContent value="7d" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Short-term Forecast (7 Days)
                <Badge variant="outline" className="ml-2">
                  87% Avg Confidence
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[350px] w-full">
                <AreaChart data={shortTermData}>
                  <defs>
                    <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" domain={[250, 380]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ReferenceLine y={300} stroke="var(--destructive)" strokeDasharray="3 3" label="Threshold" />
                  <Area
                    type="monotone"
                    dataKey="upper"
                    stroke="transparent"
                    fill="url(#confidenceGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="lower"
                    stroke="transparent"
                    fill="var(--background)"
                  />
                  <Area
                    type="monotone"
                    dataKey="demand"
                    stroke="var(--chart-1)"
                    fill="url(#demandGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
              <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-1" />
                  <span className="text-muted-foreground">Predicted Demand (ML)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-3 bg-chart-2/20 rounded" />
                  <span className="text-muted-foreground">Confidence Band</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 border-t-2 border-dashed border-destructive" />
                  <span className="text-muted-foreground">Alert Threshold</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Daily Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {shortTermData.slice(0, 4).map((day, i) => (
              <Card key={day.date} className={cn(day.demand > 300 && "border-warning/50")}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{day.date}</span>
                    {i === 0 && <Badge>Today</Badge>}
                    {day.demand > 300 && <Badge variant="outline" className="border-warning text-warning">High</Badge>}
                  </div>
                  <p className="text-2xl font-bold text-foreground">{day.demand} ML</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Confidence: {day.confidence}%
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 30 Day Forecast */}
        <TabsContent value="30d" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Medium-term Forecast (30 Days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart data={mediumTermData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="week" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="upper"
                    stroke="var(--chart-2)"
                    strokeDasharray="3 3"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="lower"
                    stroke="var(--chart-2)"
                    strokeDasharray="3 3"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="demand"
                    stroke="var(--chart-1)"
                    strokeWidth={3}
                    dot={{ fill: "var(--chart-1)", r: 6 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 90 Day Forecast */}
        <TabsContent value="90d" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Long-term Forecast (90 Days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <AreaChart data={longTermData}>
                  <defs>
                    <linearGradient id="longTermGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="demand"
                    stroke="var(--chart-1)"
                    fill="url(#longTermGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
              <div className="p-4 bg-info/10 border border-info/30 rounded-lg mt-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-info shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Seasonal Trend Alert</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Water demand is expected to increase by 22% through April due to rising temperatures 
                      and reduced rainfall. Consider implementing conservation measures.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Explainable AI Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            AI Explanation - Why These Predictions?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {explainableInsights.map((insight) => (
              <div
                key={insight.factor}
                className="p-4 bg-secondary/50 rounded-xl border border-border"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{insight.factor}</span>
                  <Badge
                    variant="outline"
                    className={cn(
                      insight.impact.startsWith("+")
                        ? "border-warning text-warning"
                        : "border-success text-success"
                    )}
                  >
                    {insight.impact}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">AI Model Information</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Predictions are generated using a hybrid LSTM + Prophet model trained on 3 years of 
                  historical data. The model considers weather, seasonality, population density, 
                  industrial schedules, and special events.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SimpleForecastView() {
  const { t, speak, isSpeaking } = useApp();

  const forecasts = [
    { day: t("today"), level: "high", demand: "285 ML" },
    { day: t("tomorrow"), level: "high", demand: "310 ML" },
    { day: "Wed", level: "medium", demand: "295 ML" },
    { day: "Thu", level: "medium", demand: "280 ML" },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-warning/10 border-warning/30";
      case "medium":
        return "bg-info/10 border-info/30";
      default:
        return "bg-success/10 border-success/30";
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case "high":
        return t("high");
      case "medium":
        return t("medium");
      default:
        return t("low");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("forecast")}</h1>
          <p className="text-muted-foreground">Upcoming water demand</p>
        </div>
      </div>

      {/* Main Alert Card */}
      <Card
        className="bg-warning/10 border-warning/30 cursor-pointer"
        onClick={() => speak(t("highDemandAlert"))}
      >
        <CardContent className="p-6 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-warning/20 flex items-center justify-center">
            <TrendingUp className="w-10 h-10 text-warning" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            {t("highDemandAlert")}
          </h2>
          <button
            className={cn(
              "flex items-center gap-2 mx-auto text-primary",
              isSpeaking && "animate-pulse"
            )}
          >
            <Volume2 className="w-5 h-5" />
            <span className="text-sm">Tap to listen</span>
          </button>
        </CardContent>
      </Card>

      {/* Simple Forecast Cards */}
      <div className="space-y-3">
        {forecasts.map((forecast) => (
          <Card
            key={forecast.day}
            className={cn(
              "cursor-pointer hover:scale-[1.01] transition-transform",
              getLevelColor(forecast.level)
            )}
            onClick={() =>
              speak(`${forecast.day}: ${getLevelText(forecast.level)} demand, ${forecast.demand}`)
            }
          >
            <CardContent className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center",
                    forecast.level === "high" && "bg-warning/20",
                    forecast.level === "medium" && "bg-info/20",
                    forecast.level === "low" && "bg-success/20"
                  )}
                >
                  <TrendingUp
                    className={cn(
                      "w-7 h-7",
                      forecast.level === "high" && "text-warning",
                      forecast.level === "medium" && "text-info",
                      forecast.level === "low" && "text-success"
                    )}
                  />
                </div>
                <div>
                  <p className="font-semibold text-lg text-foreground">{forecast.day}</p>
                  <p className="text-muted-foreground">{forecast.demand}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className={cn(
                    "text-base px-3 py-1",
                    forecast.level === "high" && "border-warning text-warning",
                    forecast.level === "medium" && "border-info text-info",
                    forecast.level === "low" && "border-success text-success"
                  )}
                >
                  {getLevelText(forecast.level)}
                </Badge>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
