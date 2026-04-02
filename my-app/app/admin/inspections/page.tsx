"use client";

import { useState } from "react";
import { mockInspections } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import {
  ClipboardCheck,
  Search,
  Plus,
  Eye,
  MapPin,
  Calendar,
  User,
  Camera,
  FileText,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from "lucide-react";

export default function InspectionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedInspection, setSelectedInspection] = useState<
    (typeof mockInspections)[0] | null
  >(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const filteredInspections = mockInspections.filter((inspection) => {
    const matchesSearch =
      inspection.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inspection.inspectorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || inspection.status === statusFilter;
    const matchesType = typeFilter === "all" || inspection.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-success";
    if (score >= 70) return "text-warning-foreground";
    return "text-destructive";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-warning-foreground" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Inspections Module
          </h1>
          <p className="text-muted-foreground">
            Manage and review food safety inspections
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Inspection
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Inspection</DialogTitle>
              <DialogDescription>
                Fill in the inspection details
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Location / Supplier</Label>
                <Input placeholder="Enter location or supplier name" />
              </div>
              <div className="space-y-2">
                <Label>Inspector Name</Label>
                <Input placeholder="Enter inspector name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Inspection Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="surprise">Surprise</SelectItem>
                      <SelectItem value="complaint-based">
                        Complaint Based
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Geo Location</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Latitude" />
                  <Input placeholder="Longitude" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Upload Photos</Label>
                <div className="flex items-center justify-center w-full h-24 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col items-center">
                    <Camera className="h-6 w-6 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-1">
                      Click to upload photos
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Inspector Notes</Label>
                <Textarea placeholder="Enter inspection notes and findings..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setCreateDialogOpen(false)}>
                Create Inspection
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <ClipboardCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{mockInspections.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Passed</p>
                <p className="text-2xl font-bold">
                  {mockInspections.filter((i) => i.status === "passed").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <AlertTriangle className="h-5 w-5 text-warning-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Warning</p>
                <p className="text-2xl font-bold">
                  {mockInspections.filter((i) => i.status === "warning").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Failed</p>
                <p className="text-2xl font-bold">
                  {mockInspections.filter((i) => i.status === "failed").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by location or inspector..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="passed">Passed</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="routine">Routine</SelectItem>
                <SelectItem value="surprise">Surprise</SelectItem>
                <SelectItem value="complaint-based">Complaint Based</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inspections Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary" />
            Inspection Records
          </CardTitle>
          <CardDescription>
            {filteredInspections.length} inspections found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Inspector</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInspections.map((inspection) => (
                  <TableRow key={inspection.id}>
                    <TableCell>
                      {new Date(inspection.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        {inspection.location}
                      </div>
                    </TableCell>
                    <TableCell>{inspection.inspectorName}</TableCell>
                    <TableCell className="capitalize">{inspection.type}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${getScoreColor(inspection.score)}`}>
                          {inspection.score}%
                        </span>
                        <Progress value={inspection.score} className="h-2 w-12" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(inspection.status)}
                        <StatusBadge status={inspection.status} />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-2"
                            onClick={() => setSelectedInspection(inspection)}
                          >
                            <Eye className="h-4 w-4" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Inspection Report</DialogTitle>
                            <DialogDescription>
                              Detailed inspection findings and notes
                            </DialogDescription>
                          </DialogHeader>
                          {selectedInspection && (
                            <div className="space-y-6">
                              {/* Header Info */}
                              <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    Location
                                  </div>
                                  <p className="font-medium">
                                    {selectedInspection.location}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    Date
                                  </div>
                                  <p className="font-medium">
                                    {new Date(selectedInspection.date).toLocaleDateString()}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <User className="h-4 w-4" />
                                    Inspector
                                  </div>
                                  <p className="font-medium">
                                    {selectedInspection.inspectorName}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    Geo Location
                                  </div>
                                  <p className="font-mono text-sm">
                                    {selectedInspection.geoLocation.lat.toFixed(4)},{" "}
                                    {selectedInspection.geoLocation.lng.toFixed(4)}
                                  </p>
                                </div>
                              </div>

                              {/* Score */}
                              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                                <div className="text-center">
                                  <p
                                    className={`text-4xl font-bold ${getScoreColor(selectedInspection.score)}`}
                                  >
                                    {selectedInspection.score}%
                                  </p>
                                  <StatusBadge status={selectedInspection.status} />
                                </div>
                                <div className="flex-1">
                                  <Progress
                                    value={selectedInspection.score}
                                    className="h-3"
                                  />
                                </div>
                              </div>

                              {/* Findings */}
                              <div>
                                <h4 className="font-medium mb-2 flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-primary" />
                                  Key Findings
                                </h4>
                                <ul className="space-y-2">
                                  {selectedInspection.findings.map((finding, index) => (
                                    <li
                                      key={index}
                                      className="flex items-start gap-2 text-sm"
                                    >
                                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                      {finding}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Photos */}
                              <div>
                                <h4 className="font-medium mb-2 flex items-center gap-2">
                                  <Camera className="h-4 w-4 text-primary" />
                                  Attached Photos ({selectedInspection.photos.length})
                                </h4>
                                <div className="grid grid-cols-4 gap-2">
                                  {selectedInspection.photos.map((photo, index) => (
                                    <div
                                      key={index}
                                      className="aspect-square rounded-lg bg-muted flex items-center justify-center"
                                    >
                                      <Camera className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Notes */}
                              <div>
                                <h4 className="font-medium mb-2">Inspector Notes</h4>
                                <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                                  {selectedInspection.notes}
                                </p>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
