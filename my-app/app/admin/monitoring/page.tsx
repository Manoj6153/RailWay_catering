"use client";

import { useState } from "react";
import { mockMonitoringData, mockKitchens } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import { StatCard } from "@/components/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Thermometer,
  Droplets,
  AlertTriangle,
  CheckCircle,
  Activity,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Mock historical data for charts
const temperatureHistory = [
  { time: "06:00", temp: 4.0, humidity: 45 },
  { time: "07:00", temp: 4.2, humidity: 46 },
  { time: "08:00", temp: 4.5, humidity: 48 },
  { time: "09:00", temp: 4.3, humidity: 47 },
  { time: "10:00", temp: 4.8, humidity: 50 },
  { time: "11:00", temp: 5.2, humidity: 52 },
  { time: "12:00", temp: 5.0, humidity: 51 },
];

export default function MonitoringPage() {
  const [selectedKitchen, setSelectedKitchen] = useState<string>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredData =
    selectedKitchen === "all"
      ? mockMonitoringData
      : mockMonitoringData.filter((d) => d.kitchenId === selectedKitchen);

  const normalCount = filteredData.filter((d) => d.status === "normal").length;
  const warningCount = filteredData.filter((d) => d.status === "warning").length;
  const criticalCount = filteredData.filter((d) => d.status === "critical").length;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const getTemperatureStatus = (temp: number) => {
    if (temp <= 5) return { status: "normal" as const, label: "Optimal" };
    if (temp <= 8) return { status: "warning" as const, label: "Warning" };
    return { status: "critical" as const, label: "Critical" };
  };

  const getHumidityStatus = (humidity: number) => {
    if (humidity >= 40 && humidity <= 60) return { status: "normal" as const, label: "Optimal" };
    if (humidity >= 30 && humidity <= 70) return { status: "warning" as const, label: "Warning" };
    return { status: "critical" as const, label: "Critical" };
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Hygiene & Temperature Monitoring
          </h1>
          <p className="text-muted-foreground">
            Real-time IoT monitoring of kitchen environments
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedKitchen} onValueChange={setSelectedKitchen}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select kitchen" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Kitchens</SelectItem>
              {mockKitchens.map((kitchen) => (
                <SelectItem key={kitchen.id} value={kitchen.id}>
                  {kitchen.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="gap-2 bg-transparent"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Normal Status"
          value={normalCount}
          subtitle="Kitchens within thresholds"
          icon={CheckCircle}
          variant="success"
        />
        <StatCard
          title="Warning Status"
          value={warningCount}
          subtitle="Requires attention"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          title="Critical Status"
          value={criticalCount}
          subtitle="Immediate action needed"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Active Sensors"
          value={filteredData.length}
          subtitle="IoT devices reporting"
          icon={Activity}
        />
      </div>

      {/* Monitoring Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredData.map((data) => {
          const tempStatus = getTemperatureStatus(data.temperature);
          const humidityStatus = getHumidityStatus(data.humidity);

          return (
            <Card key={data.id} className="relative overflow-hidden">
              <div
                className={`absolute right-0 top-0 h-full w-1 ${
                  data.status === "normal"
                    ? "bg-success"
                    : data.status === "warning"
                      ? "bg-warning"
                      : "bg-destructive"
                }`}
              />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{data.kitchenName}</CardTitle>
                  <StatusBadge status={data.status} />
                </div>
                <CardDescription>
                  Last updated: {new Date(data.timestamp).toLocaleTimeString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {/* Temperature */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">
                        Temperature
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-2xl font-bold ${
                          tempStatus.status === "normal"
                            ? "text-success"
                            : tempStatus.status === "warning"
                              ? "text-warning-foreground"
                              : "text-destructive"
                        }`}
                      >
                        {data.temperature}°C
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {tempStatus.label}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full transition-all ${
                          tempStatus.status === "normal"
                            ? "bg-success"
                            : tempStatus.status === "warning"
                              ? "bg-warning"
                              : "bg-destructive"
                        }`}
                        style={{
                          width: `${Math.min((data.temperature / 15) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Threshold: 0-5°C (Optimal)
                    </p>
                  </div>

                  {/* Humidity */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Droplets className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">
                        Humidity
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-2xl font-bold ${
                          humidityStatus.status === "normal"
                            ? "text-success"
                            : humidityStatus.status === "warning"
                              ? "text-warning-foreground"
                              : "text-destructive"
                        }`}
                      >
                        {data.humidity}%
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {humidityStatus.label}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full transition-all ${
                          humidityStatus.status === "normal"
                            ? "bg-success"
                            : humidityStatus.status === "warning"
                              ? "bg-warning"
                              : "bg-destructive"
                        }`}
                        style={{ width: `${data.humidity}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Threshold: 40-60% (Optimal)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Historical Data */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="h-5 w-5 text-primary" />
              Temperature History
            </CardTitle>
            <CardDescription>
              Cold storage temperature over the last 6 hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={temperatureHistory}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="time"
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: "currentColor" }}
                  />
                  <YAxis
                    domain={[0, 10]}
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: "currentColor" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "hsl(var(--foreground))" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="temp"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                    name="Temperature (°C)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Historical Logs</CardTitle>
            <CardDescription>Recent temperature and humidity readings</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Temp</TableHead>
                  <TableHead>Humidity</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {temperatureHistory.map((entry, index) => {
                  const status = getTemperatureStatus(entry.temp);
                  return (
                    <TableRow key={index}>
                      <TableCell>{entry.time}</TableCell>
                      <TableCell>{entry.temp}°C</TableCell>
                      <TableCell>{entry.humidity}%</TableCell>
                      <TableCell>
                        <StatusBadge status={status.status} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
