"use client";

import { mockComplianceReports } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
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
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Download,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

export default function CompliancePage() {
  const latestReport = mockComplianceReports[0];

  const inspectionData = [
    { name: "Passed", value: latestReport.passedInspections, color: "hsl(var(--success))" },
    { name: "Warning", value: latestReport.warningInspections, color: "hsl(var(--warning))" },
    { name: "Failed", value: latestReport.failedInspections, color: "hsl(var(--destructive))" },
  ];

  const passRate = Math.round(
    (latestReport.passedInspections / latestReport.totalInspections) * 100
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-destructive";
      case "high":
        return "text-destructive";
      case "medium":
        return "text-warning-foreground";
      case "low":
        return "text-success";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Compliance & Audit Reports
          </h1>
          <p className="text-muted-foreground">
            View compliance summaries, violations, and generate audit reports
          </p>
        </div>
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Download Report (PDF)
        </Button>
      </div>

      {/* Report Period */}
      <Card>
        <CardContent className="flex items-center gap-3 pt-6">
          <Calendar className="h-5 w-5 text-primary" />
          <div>
            <p className="font-medium">
              Report Period: {latestReport.month} {latestReport.year}
            </p>
            <p className="text-sm text-muted-foreground">
              Auto-generated compliance summary
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Inspections"
          value={latestReport.totalInspections}
          subtitle="This month"
          icon={FileText}
          variant="primary"
        />
        <StatCard
          title="Passed"
          value={latestReport.passedInspections}
          subtitle={`${passRate}% pass rate`}
          icon={CheckCircle}
          variant="success"
        />
        <StatCard
          title="Warnings"
          value={latestReport.warningInspections}
          subtitle="Requires follow-up"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          title="Failed"
          value={latestReport.failedInspections}
          subtitle="Critical issues"
          icon={XCircle}
          variant="destructive"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Inspection Results Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Inspection Results Distribution</CardTitle>
            <CardDescription>
              Breakdown of inspection outcomes this month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inspectionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {inspectionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Hygiene Score Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Average Hygiene Score
            </CardTitle>
            <CardDescription>
              Overall hygiene compliance across all suppliers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <p className="text-5xl font-bold text-primary">
                {latestReport.averageHygieneScore}%
              </p>
              <p className="text-muted-foreground">Average Score</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Excellent (90-100%)</span>
                  <span className="text-success">35 suppliers</span>
                </div>
                <Progress value={35} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Good (70-89%)</span>
                  <span className="text-warning-foreground">42 suppliers</span>
                </div>
                <Progress value={42} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Needs Improvement (50-69%)</span>
                  <span className="text-warning-foreground">18 suppliers</span>
                </div>
                <Progress value={18} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Critical (Below 50%)</span>
                  <span className="text-destructive">5 suppliers</span>
                </div>
                <Progress value={5} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Violation History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning-foreground" />
            Violation History
          </CardTitle>
          <CardDescription>
            Recent compliance violations and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Violation Type</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {latestReport.violations.map((violation) => (
                <TableRow key={violation.id}>
                  <TableCell>
                    {new Date(violation.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="font-medium">{violation.type}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {violation.supplierName}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`font-medium capitalize ${getSeverityColor(violation.severity)}`}
                    >
                      {violation.severity}
                    </span>
                  </TableCell>
                  <TableCell className="max-w-xs truncate text-muted-foreground">
                    {violation.description}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={violation.status} />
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
