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
import { Progress } from "@/components/ui/progress";
import { mockFoodBatches, mockSuppliers } from "@/lib/mock-data";
import {
  Package,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";

export default function SupplierDashboard() {
  const supplier = mockSuppliers[0];
  const supplierBatches = mockFoodBatches.filter(
    (b) => b.supplierId === supplier.id
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Supplier Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {supplier.name}
        </p>
      </div>

      {/* Compliance Status */}
      <Card>
        <CardHeader>
          <CardTitle>Your Compliance Status</CardTitle>
          <CardDescription>Current hygiene and compliance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p
                  className={`text-5xl font-bold ${
                    supplier.hygieneScore >= 85
                      ? "text-success"
                      : supplier.hygieneScore >= 70
                        ? "text-warning-foreground"
                        : "text-destructive"
                  }`}
                >
                  {supplier.hygieneScore}
                </p>
                <p className="text-sm text-muted-foreground">Hygiene Score</p>
              </div>
              <div className="w-48">
                <Progress value={supplier.hygieneScore} className="h-3" />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>0</span>
                  <span>50</span>
                  <span>100</span>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <StatusBadge status={supplier.status} />
              <p className="mt-2 text-sm text-muted-foreground">
                Last inspection: {new Date(supplier.lastInspection).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Batches"
          value={supplierBatches.length}
          subtitle="All time"
          icon={Package}
          variant="primary"
        />
        <StatCard
          title="Delivered"
          value={supplierBatches.filter((b) => b.status === "delivered").length}
          subtitle="Successfully delivered"
          icon={CheckCircle}
          variant="success"
        />
        <StatCard
          title="In Transit"
          value={supplierBatches.filter((b) => b.status === "in-transit").length}
          subtitle="Currently in transit"
          icon={Clock}
        />
        <StatCard
          title="Hygiene Score"
          value={`${supplier.hygieneScore}%`}
          icon={TrendingUp}
          variant="success"
        />
      </div>

      {/* Recent Batches */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Recent Batches
          </CardTitle>
          <CardDescription>Your recently created food batches</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Batch ID</TableHead>
                <TableHead>Kitchen</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {supplierBatches.slice(0, 5).map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell className="font-mono text-sm">
                    {batch.batchId}
                  </TableCell>
                  <TableCell>{batch.kitchenName}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {batch.foodItems.slice(0, 2).join(", ")}
                    {batch.foodItems.length > 2 && "..."}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={batch.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Certificates */}
      <Card>
        <CardHeader>
          <CardTitle>Your Certificates</CardTitle>
          <CardDescription>Uploaded compliance certificates</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Certificate</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {supplier.certificates.map((cert) => (
                <TableRow key={cert.id}>
                  <TableCell className="font-medium">{cert.name}</TableCell>
                  <TableCell>
                    {new Date(cert.issueDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {new Date(cert.expiryDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={cert.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Alerts */}
      {supplier.status === "flagged" && (
        <Card className="border-warning">
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/10">
              <AlertTriangle className="h-6 w-6 text-warning-foreground" />
            </div>
            <div>
              <p className="font-medium text-warning-foreground">
                Compliance Alert
              </p>
              <p className="text-sm text-muted-foreground">
                Your account has been flagged. Please address any outstanding compliance issues.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
