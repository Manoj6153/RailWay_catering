"use client";

import { mockSuppliers, mockInspections } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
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
  Upload,
  CheckCircle,
  AlertTriangle,
  Calendar,
} from "lucide-react";

export default function SupplierCompliancePage() {
  const supplier = mockSuppliers[0];
  const relatedInspections = mockInspections.filter(
    (i) => i.location.includes(supplier.name.split(" ")[0])
  );

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-success";
    if (score >= 70) return "text-warning-foreground";
    return "text-destructive";
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Compliance Status</h1>
        <p className="text-muted-foreground">
          View your compliance status and manage certificates
        </p>
      </div>

      {/* Compliance Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Overview</CardTitle>
          <CardDescription>Your current hygiene and compliance status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className={`text-5xl font-bold ${getScoreColor(supplier.hygieneScore)}`}>
                  {supplier.hygieneScore}%
                </p>
                <p className="text-sm text-muted-foreground">Hygiene Score</p>
              </div>
              <div className="w-48">
                <Progress value={supplier.hygieneScore} className="h-3" />
              </div>
            </div>
            <div className="flex-1 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <StatusBadge status={supplier.status} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Inspection</p>
                <p className="font-medium">
                  {new Date(supplier.lastInspection).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Alert */}
      {supplier.status === "flagged" && (
        <Card className="border-warning">
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/10">
              <AlertTriangle className="h-6 w-6 text-warning-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-warning-foreground">
                Your account has been flagged
              </p>
              <p className="text-sm text-muted-foreground">
                Please address the compliance issues identified in your last inspection.
              </p>
            </div>
            <Button variant="outline">View Details</Button>
          </CardContent>
        </Card>
      )}

      {/* Certificates */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Certificates
            </CardTitle>
            <CardDescription>
              Your uploaded compliance certificates
            </CardDescription>
          </div>
          <Button className="gap-2">
            <Upload className="h-4 w-4" />
            Upload Certificate
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Certificate Name</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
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
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      {new Date(cert.expiryDate).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={cert.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Inspection History */}
      <Card>
        <CardHeader>
          <CardTitle>Inspection History</CardTitle>
          <CardDescription>Past inspection records</CardDescription>
        </CardHeader>
        <CardContent>
          {relatedInspections.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Inspector</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {relatedInspections.map((inspection) => (
                  <TableRow key={inspection.id}>
                    <TableCell>
                      {new Date(inspection.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{inspection.inspectorName}</TableCell>
                    <TableCell className="capitalize">{inspection.type}</TableCell>
                    <TableCell>
                      <span className={getScoreColor(inspection.score)}>
                        {inspection.score}%
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {inspection.status === "passed" ? (
                          <CheckCircle className="h-4 w-4 text-success" />
                        ) : inspection.status === "warning" ? (
                          <AlertTriangle className="h-4 w-4 text-warning-foreground" />
                        ) : null}
                        <StatusBadge status={inspection.status} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex h-32 items-center justify-center text-muted-foreground">
              No inspection records found
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
