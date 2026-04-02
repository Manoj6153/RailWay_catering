"use client";

import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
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
  dashboardStats,
  hygieneScoreTrends,
  monthlyViolations,
  recentActivities,
} from "@/lib/mock-data";
import {
  Building2,
  Package,
  AlertTriangle,
  ClipboardCheck,
  TrendingUp,
  Users,
  Activity,
  Package2,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of catering operations, compliance, and traceability
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Suppliers"
          value={dashboardStats.totalSuppliers}
          subtitle={`${dashboardStats.activeSuppliers} active`}
          icon={Building2}
          variant="primary"
        />
        <StatCard
          title="Active Batches"
          value={dashboardStats.activeBatches}
          subtitle={`${dashboardStats.deliveredToday} delivered today`}
          icon={Package}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Compliance Alerts"
          value={dashboardStats.complianceAlerts}
          subtitle={`${dashboardStats.flaggedSuppliers} flagged suppliers`}
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          title="Pending Inspections"
          value={dashboardStats.pendingInspections}
          subtitle="Scheduled this week"
          icon={ClipboardCheck}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Avg. Hygiene Score"
          value={`${dashboardStats.averageHygieneScore}%`}
          icon={TrendingUp}
          trend={{ value: 2.3, isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Staff On Duty"
          value={dashboardStats.staffOnDuty}
          subtitle={`of ${dashboardStats.totalStaff} total`}
          icon={Users}
        />
        <StatCard
          title="Suspended Suppliers"
          value={dashboardStats.suspendedSuppliers}
          subtitle="Requires attention"
          icon={Building2}
          variant="destructive"
        />
        <StatCard
          title="Expired Batches Today"
          value={dashboardStats.expiredToday}
          subtitle="Food safety monitored"
          icon={Package2}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Hygiene Score Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Hygiene Score Trends
            </CardTitle>
            <CardDescription>
              Average hygiene scores across all suppliers over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hygieneScoreTrends}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="month"
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: "currentColor" }}
                  />
                  <YAxis
                    domain={[70, 100]}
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
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Violations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning-foreground" />
              Monthly Violations
            </CardTitle>
            <CardDescription>
              Number of compliance violations reported each month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyViolations}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="month"
                    className="text-xs fill-muted-foreground"
                    tick={{ fill: "currentColor" }}
                  />
                  <YAxis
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
                  <Bar
                    dataKey="violations"
                    fill="hsl(var(--chart-3))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest actions and events across the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell className="font-medium">{activity.action}</TableCell>
                  <TableCell className="text-muted-foreground max-w-xs truncate">
                    {activity.details}
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      status={
                        activity.type === "alert"
                          ? "warning"
                          : activity.type === "inspection"
                            ? "passed"
                            : activity.type === "batch"
                              ? "in-transit"
                              : "on-duty"
                      }
                    />
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {activity.timestamp}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
