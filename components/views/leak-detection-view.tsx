"use client";

import React from "react"

import { useState, useEffect } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ReferenceLine } from "recharts";
import { cn } from "@/lib/utils";
import {
  Droplets,
  AlertTriangle,
  MapPin,
  Clock,
  Activity,
  Volume2,
  ChevronRight,
  CheckCircle,
  XCircle,
} from "lucide-react";

// Simulated leak data
const leakData = [
  {
    id: 1,
    zone: "North Zone",
    sector: "Sector 5",
    severity: "high",
    estimatedLoss: "15,000 L/day",
    detectedAt: "2 hours ago",
    status: "active",
    coordinates: { lat: 19.076, lng: 72.877 },
    anomalyType: "Sudden pressure drop",
  },
  {
    id: 2,
    zone: "Central Zone",
    sector: "Sector 12",
    severity: "medium",
    estimatedLoss: "8,000 L/day",
    detectedAt: "6 hours ago",
    status: "investigating",
    coordinates: { lat: 19.089, lng: 72.891 },
    anomalyType: "Night-time usage spike",
  },
  {
    id: 3,
    zone: "East Zone",
    sector: "Sector 8",
    severity: "low",
    estimatedLoss: "3,000 L/day",
    detectedAt: "12 hours ago",
    status: "active",
    coordinates: { lat: 19.062, lng: 72.912 },
    anomalyType: "Gradual flow increase",
  },
];

// Zone heatmap data
const zoneHeatmapData = [
  { zone: "North", leaks: 3, risk: "high" },
  { zone: "South", leaks: 1, risk: "low" },
  { zone: "East", leaks: 2, risk: "medium" },
  { zone: "West", leaks: 0, risk: "low" },
  { zone: "Central", leaks: 4, risk: "high" },
];

// Anomaly detection chart data
const anomalyChartData = [
  { time: "00:00", flow: 120, baseline: 125 },
  { time: "02:00", flow: 115, baseline: 110 },
  { time: "04:00", flow: 180, baseline: 105 },
  { time: "06:00", flow: 210, baseline: 130 },
  { time: "08:00", flow: 240, baseline: 180 },
  { time: "10:00", flow: 280, baseline: 220 },
  { time: "12:00", flow: 310, baseline: 260 },
  { time: "14:00", flow: 290, baseline: 250 },
  { time: "16:00", flow: 320, baseline: 240 },
  { time: "18:00", flow: 350, baseline: 230 },
  { time: "20:00", flow: 280, baseline: 200 },
  { time: "22:00", flow: 190, baseline: 150 },
];

const chartConfig: ChartConfig = {
  flow: {
    label: "Actual Flow",
    color: "var(--chart-1)",
  },
  baseline: {
    label: "Expected Baseline",
    color: "var(--chart-3)",
  },
};

export function LeakDetectionView() {
  const { t, mode, speak } = useApp();
  const [selectedZone, setSelectedZone] = useState<string>("all");

  useEffect(() => {
    if (mode === "simple") {
      speak(t("leakDetectedAlert"));
    }
  }, [mode, speak, t]);

  if (mode === "simple") {
    return <SimpleLeakDetectionView />;
  }

  const filteredLeaks =
    selectedZone === "all"
      ? leakData
      : leakData.filter((leak) => leak.zone.toLowerCase().includes(selectedZone));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t("leakDetection")}
          </h1>
          <p className="text-muted-foreground">
            IoT-based anomaly detection and leak monitoring
          </p>
        </div>
        <Select value={selectedZone} onValueChange={setSelectedZone}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Select Zone" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allZones")}</SelectItem>
            <SelectItem value="north">North Zone</SelectItem>
            <SelectItem value="south">South Zone</SelectItem>
            <SelectItem value="east">East Zone</SelectItem>
            <SelectItem value="west">West Zone</SelectItem>
            <SelectItem value="central">Central Zone</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          title="Active Leaks"
          value="3"
          icon={Droplets}
          variant="destructive"
        />
        <SummaryCard
          title="Under Investigation"
          value="1"
          icon={Activity}
          variant="warning"
        />
        <SummaryCard
          title="Resolved Today"
          value="2"
          icon={CheckCircle}
          variant="success"
        />
        <SummaryCard
          title="Est. Daily Loss"
          value="26,000 L"
          icon={AlertTriangle}
          variant="info"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leak List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Detected Leaks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredLeaks.map((leak) => (
              <LeakCard key={leak.id} leak={leak} />
            ))}
          </CardContent>
        </Card>

        {/* Zone Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Zone Risk Heatmap
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {zoneHeatmapData.map((zone) => (
              <div
                key={zone.zone}
                className={cn(
                  "p-4 rounded-xl border flex items-center justify-between",
                  zone.risk === "high" && "bg-destructive/10 border-destructive/30",
                  zone.risk === "medium" && "bg-warning/10 border-warning/30",
                  zone.risk === "low" && "bg-success/10 border-success/30"
                )}
              >
                <div>
                  <p className="font-medium text-foreground">{zone.zone} Zone</p>
                  <p className="text-sm text-muted-foreground">
                    {zone.leaks} active leak{zone.leaks !== 1 && "s"}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    zone.risk === "high" && "border-destructive text-destructive",
                    zone.risk === "medium" && "border-warning text-warning",
                    zone.risk === "low" && "border-success text-success"
                  )}
                >
                  {zone.risk.toUpperCase()}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Anomaly Detection Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Flow Anomaly Detection - North Zone, Sector 5
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <LineChart data={anomalyChartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="time" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ReferenceLine
                y={200}
                stroke="var(--destructive)"
                strokeDasharray="5 5"
                label={{ value: "Alert Threshold", position: "right" }}
              />
              <Line
                type="monotone"
                dataKey="baseline"
                stroke="var(--chart-3)"
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="flow"
                stroke="var(--chart-1)"
                strokeWidth={2}
                dot={{ fill: "var(--chart-1)", r: 4 }}
              />
            </LineChart>
          </ChartContainer>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-1" />
              <span className="text-muted-foreground">Actual Flow (L/min)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 border-t-2 border-dashed border-chart-3" />
              <span className="text-muted-foreground">Expected Baseline</span>
            </div>
          </div>
          <div className="mt-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Anomaly Detected</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Unusual flow pattern detected at 04:00 AM (75% above baseline). This indicates 
                  a potential leak in the main supply line. Night-time spikes often indicate 
                  underground leaks.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon: Icon,
  variant,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  variant: "destructive" | "warning" | "success" | "info";
}) {
  const variantStyles = {
    destructive: "bg-destructive/10 border-destructive/30",
    warning: "bg-warning/10 border-warning/30",
    success: "bg-success/10 border-success/30",
    info: "bg-info/10 border-info/30",
  };

  const iconStyles = {
    destructive: "text-destructive",
    warning: "text-warning",
    success: "text-success",
    info: "text-info",
  };

  return (
    <Card className={cn("border", variantStyles[variant])}>
      <CardContent className="p-4 flex items-center gap-4">
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center",
            variant === "destructive" && "bg-destructive/20",
            variant === "warning" && "bg-warning/20",
            variant === "success" && "bg-success/20",
            variant === "info" && "bg-info/20"
          )}
        >
          <Icon className={cn("w-6 h-6", iconStyles[variant])} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function LeakCard({
  leak,
}: {
  leak: {
    id: number;
    zone: string;
    sector: string;
    severity: string;
    estimatedLoss: string;
    detectedAt: string;
    status: string;
    anomalyType: string;
  };
}) {
  const severityStyles = {
    high: "border-destructive/50 bg-destructive/5",
    medium: "border-warning/50 bg-warning/5",
    low: "border-info/50 bg-info/5",
  };

  const severityBadgeStyles = {
    high: "border-destructive text-destructive",
    medium: "border-warning text-warning",
    low: "border-info text-info",
  };

  const statusBadgeStyles = {
    active: "bg-destructive/20 text-destructive",
    investigating: "bg-warning/20 text-warning",
    resolved: "bg-success/20 text-success",
  };

  return (
    <div
      className={cn(
        "p-4 rounded-xl border transition-all hover:shadow-md",
        severityStyles[leak.severity as keyof typeof severityStyles]
      )}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
              leak.severity === "high" && "bg-destructive/20",
              leak.severity === "medium" && "bg-warning/20",
              leak.severity === "low" && "bg-info/20"
            )}
          >
            <Droplets
              className={cn(
                "w-6 h-6",
                leak.severity === "high" && "text-destructive",
                leak.severity === "medium" && "text-warning",
                leak.severity === "low" && "text-info"
              )}
            />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground">
                {leak.zone} - {leak.sector}
              </h3>
              <Badge
                variant="outline"
                className={severityBadgeStyles[leak.severity as keyof typeof severityBadgeStyles]}
              >
                {leak.severity.toUpperCase()}
              </Badge>
              <Badge className={statusBadgeStyles[leak.status as keyof typeof statusBadgeStyles]}>
                {leak.status.charAt(0).toUpperCase() + leak.status.slice(1)}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{leak.anomalyType}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Droplets className="w-4 h-4" />
                {leak.estimatedLoss}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {leak.detectedAt}
              </span>
            </div>
          </div>
        </div>
        <Button variant="outline" size="sm" className="shrink-0 bg-transparent">
          View Details
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}

function SimpleLeakDetectionView() {
  const { t, speak, isSpeaking } = useApp();

  const leaks = [
    {
      zone: "North Zone",
      severity: "high",
      message: "Big leak found",
    },
    {
      zone: "Central Zone",
      severity: "medium",
      message: "Leak being checked",
    },
    {
      zone: "East Zone",
      severity: "low",
      message: "Small leak found",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive/10 border-destructive/30";
      case "medium":
        return "bg-warning/10 border-warning/30";
      default:
        return "bg-info/10 border-info/30";
    }
  };

  const getSeverityIconColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-destructive";
      case "medium":
        return "text-warning";
      default:
        return "text-info";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
          <Droplets className="w-6 h-6 text-destructive" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("leakDetection")}</h1>
          <p className="text-muted-foreground">3 leaks found</p>
        </div>
      </div>

      {/* Main Alert */}
      <Card
        className="bg-destructive/10 border-destructive/30 cursor-pointer"
        onClick={() => speak(t("leakDetectedAlert"))}
      >
        <CardContent className="p-6 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center animate-pulse">
            <AlertTriangle className="w-10 h-10 text-destructive" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            {t("leakDetectedAlert")}
          </h2>
          <p className="text-muted-foreground">Tap card to learn more</p>
          <button
            className={cn(
              "flex items-center gap-2 mx-auto mt-4 text-primary",
              isSpeaking && "animate-pulse"
            )}
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </CardContent>
      </Card>

      {/* Leak Cards */}
      <div className="space-y-3">
        {leaks.map((leak) => (
          <Card
            key={leak.zone}
            className={cn(
              "cursor-pointer hover:scale-[1.01] transition-transform",
              getSeverityColor(leak.severity)
            )}
            onClick={() => speak(`${leak.zone}: ${leak.message}`)}
          >
            <CardContent className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center",
                    leak.severity === "high" && "bg-destructive/20",
                    leak.severity === "medium" && "bg-warning/20",
                    leak.severity === "low" && "bg-info/20"
                  )}
                >
                  <Droplets
                    className={cn("w-7 h-7", getSeverityIconColor(leak.severity))}
                  />
                </div>
                <div>
                  <p className="font-semibold text-lg text-foreground">{leak.zone}</p>
                  <p className="text-muted-foreground">{leak.message}</p>
                </div>
              </div>
              <Volume2 className="w-5 h-5 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Card */}
      <Card className="bg-success/10 border-success/30">
        <CardContent className="p-6 text-center">
          <CheckCircle className="w-12 h-12 text-success mx-auto mb-3" />
          <p className="font-medium text-foreground">2 leaks fixed today</p>
        </CardContent>
      </Card>
    </div>
  );
}
