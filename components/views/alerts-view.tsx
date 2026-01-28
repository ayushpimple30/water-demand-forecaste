"use client";

import React from "react"

import { useState, useEffect } from "react";
import { useApp } from "@/components/providers/app-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  Bell,
  AlertTriangle,
  Droplets,
  CloudRain,
  TrendingUp,
  Volume2,
  Check,
  Clock,
  ChevronRight,
  Settings,
} from "lucide-react";

interface Alert {
  id: number;
  type: "demand" | "leak" | "weather" | "system";
  severity: "high" | "medium" | "low";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  zone?: string;
}

const alertsData: Alert[] = [
  {
    id: 1,
    type: "demand",
    severity: "high",
    title: "High Demand Alert",
    message: "Water demand expected to exceed capacity by 15% tomorrow in Central Zone",
    timestamp: "10 minutes ago",
    isRead: false,
    zone: "Central",
  },
  {
    id: 2,
    type: "leak",
    severity: "high",
    title: "Leak Detected",
    message: "Potential major leak detected in North Zone, Sector 5. Estimated loss: 15,000 L/day",
    timestamp: "2 hours ago",
    isRead: false,
    zone: "North",
  },
  {
    id: 3,
    type: "weather",
    severity: "medium",
    title: "Heat Wave Warning",
    message: "Temperature expected to reach 38°C this weekend. Prepare for 20% demand increase",
    timestamp: "4 hours ago",
    isRead: true,
  },
  {
    id: 4,
    type: "leak",
    severity: "medium",
    title: "Suspected Leak",
    message: "Night-time usage anomaly detected in Central Zone, Sector 12",
    timestamp: "6 hours ago",
    isRead: true,
    zone: "Central",
  },
  {
    id: 5,
    type: "system",
    severity: "low",
    title: "Maintenance Scheduled",
    message: "Routine maintenance scheduled for East Zone pumping station tomorrow 6 AM",
    timestamp: "8 hours ago",
    isRead: true,
    zone: "East",
  },
  {
    id: 6,
    type: "weather",
    severity: "low",
    title: "Low Rainfall Forecast",
    message: "Below average rainfall expected for the next 30 days. Conservation advisory issued",
    timestamp: "1 day ago",
    isRead: true,
  },
];

export function AlertsView() {
  const { t, mode, speak } = useApp();
  const [alerts, setAlerts] = useState(alertsData);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    if (mode === "simple") {
      const unreadCount = alerts.filter((a) => !a.isRead).length;
      speak(`You have ${unreadCount} new alerts`);
    }
  }, [mode, speak, alerts]);

  const markAsRead = (id: number) => {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === id ? { ...alert, isRead: true } : alert))
    );
  };

  const markAllAsRead = () => {
    setAlerts((prev) => prev.map((alert) => ({ ...alert, isRead: true })));
  };

  const filteredAlerts =
    activeTab === "all"
      ? alerts
      : activeTab === "unread"
        ? alerts.filter((a) => !a.isRead)
        : alerts.filter((a) => a.type === activeTab);

  const unreadCount = alerts.filter((a) => !a.isRead).length;

  if (mode === "simple") {
    return <SimpleAlertsView alerts={alerts} onMarkAsRead={markAsRead} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t("alerts")}
          </h1>
          <p className="text-muted-foreground">
            Smart notifications and system alerts
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="text-sm">
            {unreadCount} unread
          </Badge>
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <Check className="w-4 h-4 mr-2" />
            Mark all read
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Alerts"
          value={alerts.length.toString()}
          icon={Bell}
          color="primary"
        />
        <StatCard
          label="High Priority"
          value={alerts.filter((a) => a.severity === "high").length.toString()}
          icon={AlertTriangle}
          color="destructive"
        />
        <StatCard
          label="Unread"
          value={unreadCount.toString()}
          icon={Clock}
          color="warning"
        />
        <StatCard
          label="Resolved"
          value="12"
          icon={Check}
          color="success"
        />
      </div>

      {/* Tabs and Alert List */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-2xl grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">
            Unread ({unreadCount})
          </TabsTrigger>
          <TabsTrigger value="demand">Demand</TabsTrigger>
          <TabsTrigger value="leak">Leaks</TabsTrigger>
          <TabsTrigger value="weather">Weather</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <Card>
            <CardContent className="p-0 divide-y divide-border">
              {filteredAlerts.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">No alerts in this category</p>
                </div>
              ) : (
                filteredAlerts.map((alert) => (
                  <AlertItem
                    key={alert.id}
                    alert={alert}
                    onMarkAsRead={() => markAsRead(alert.id)}
                  />
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Alert Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            Alert Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <AlertSetting
            label="High Demand Alerts"
            description="Notify when demand exceeds capacity threshold"
            defaultChecked
          />
          <AlertSetting
            label="Leak Detection Alerts"
            description="Notify when potential leaks are detected"
            defaultChecked
          />
          <AlertSetting
            label="Weather Impact Alerts"
            description="Notify about weather conditions affecting demand"
            defaultChecked
          />
          <AlertSetting
            label="Voice Alerts (Simple Mode)"
            description="Enable spoken alerts in simple mode"
            defaultChecked
          />
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  color: "primary" | "destructive" | "warning" | "success";
}) {
  const colorStyles = {
    primary: "bg-primary/10 text-primary",
    destructive: "bg-destructive/10 text-destructive",
    warning: "bg-warning/10 text-warning",
    success: "bg-success/10 text-success",
  };

  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", colorStyles[color])}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function AlertItem({
  alert,
  onMarkAsRead,
}: {
  alert: Alert;
  onMarkAsRead: () => void;
}) {
  const typeIcons = {
    demand: TrendingUp,
    leak: Droplets,
    weather: CloudRain,
    system: Settings,
  };

  const severityStyles = {
    high: "bg-destructive/10 border-l-destructive",
    medium: "bg-warning/10 border-l-warning",
    low: "bg-info/10 border-l-info",
  };

  const Icon = typeIcons[alert.type];

  return (
    <div
      className={cn(
        "p-4 border-l-4 transition-colors hover:bg-secondary/30",
        severityStyles[alert.severity],
        !alert.isRead && "bg-opacity-100",
        alert.isRead && "bg-opacity-30"
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
            alert.severity === "high" && "bg-destructive/20 text-destructive",
            alert.severity === "medium" && "bg-warning/20 text-warning",
            alert.severity === "low" && "bg-info/20 text-info"
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className={cn("font-semibold text-foreground", !alert.isRead && "font-bold")}>
              {alert.title}
            </h3>
            {!alert.isRead && (
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            )}
            <Badge
              variant="outline"
              className={cn(
                "text-xs",
                alert.severity === "high" && "border-destructive text-destructive",
                alert.severity === "medium" && "border-warning text-warning",
                alert.severity === "low" && "border-info text-info"
              )}
            >
              {alert.severity.toUpperCase()}
            </Badge>
            {alert.zone && (
              <Badge variant="secondary" className="text-xs">
                {alert.zone} Zone
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {alert.timestamp}
            </span>
            {!alert.isRead && (
              <button
                onClick={onMarkAsRead}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <Check className="w-3 h-3" />
                Mark as read
              </button>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="shrink-0">
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function AlertSetting({
  label,
  description,
  defaultChecked = false,
}: {
  label: string;
  description: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
      <div>
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function SimpleAlertsView({
  alerts,
  onMarkAsRead,
}: {
  alerts: Alert[];
  onMarkAsRead: (id: number) => void;
}) {
  const { t, speak, isSpeaking } = useApp();
  const unreadAlerts = alerts.filter((a) => !a.isRead);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "demand":
        return TrendingUp;
      case "leak":
        return Droplets;
      case "weather":
        return CloudRain;
      default:
        return Bell;
    }
  };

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
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Bell className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("alerts")}</h1>
          <p className="text-muted-foreground">{unreadAlerts.length} new alerts</p>
        </div>
      </div>

      {/* Unread Count Card */}
      {unreadAlerts.length > 0 && (
        <Card
          className="bg-primary/10 border-primary/30 cursor-pointer"
          onClick={() => speak(`You have ${unreadAlerts.length} new alerts`)}
        >
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
              <Bell className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">
              {unreadAlerts.length} New Alerts
            </h2>
            <button
              className={cn(
                "flex items-center gap-2 mx-auto mt-3 text-primary",
                isSpeaking && "animate-pulse"
              )}
            >
              <Volume2 className="w-5 h-5" />
              <span className="text-sm">Tap to listen</span>
            </button>
          </CardContent>
        </Card>
      )}

      {/* Alert Cards */}
      <div className="space-y-3">
        {alerts.slice(0, 5).map((alert) => {
          const Icon = getAlertIcon(alert.type);
          return (
            <Card
              key={alert.id}
              className={cn(
                "cursor-pointer hover:scale-[1.01] transition-transform",
                getSeverityColor(alert.severity),
                !alert.isRead && "ring-2 ring-primary/30"
              )}
              onClick={() => {
                speak(alert.title + ". " + alert.message);
                onMarkAsRead(alert.id);
              }}
            >
              <CardContent className="p-5 flex items-center gap-4">
                <div
                  className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center shrink-0",
                    alert.severity === "high" && "bg-destructive/20",
                    alert.severity === "medium" && "bg-warning/20",
                    alert.severity === "low" && "bg-info/20"
                  )}
                >
                  <Icon className={cn("w-7 h-7", getSeverityIconColor(alert.severity))} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-lg text-foreground">{alert.title}</p>
                    {!alert.isRead && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-2">{alert.message}</p>
                </div>
                <Volume2 className="w-5 h-5 text-muted-foreground shrink-0" />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
