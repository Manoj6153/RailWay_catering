"use client";

import { useState } from "react";
import { mockFoodBatches, mockSuppliers, mockKitchens } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import { QRCode } from "@/components/qr-code";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Package, Plus, Clock, Thermometer, QrCode } from "lucide-react";

export default function SupplierBatchesPage() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [viewQrDialog, setViewQrDialog] = useState<{
    open: boolean;
    batch: (typeof mockFoodBatches)[0] | null;
  }>({ open: false, batch: null });

  const supplier = mockSuppliers[0];
  const supplierBatches = mockFoodBatches.filter(
    (b) => b.supplierId === supplier.id
  );

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-IN", {
      dateStyle: "short",
      timeStyle: "short",
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Batches</h1>
          <p className="text-muted-foreground">
            Manage your food batch submissions
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create New Batch
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Food Batch</DialogTitle>
              <DialogDescription>
                Enter the details for your new food batch
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Destination Kitchen</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select kitchen" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockKitchens.map((kitchen) => (
                      <SelectItem key={kitchen.id} value={kitchen.id}>
                        {kitchen.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Food Items</Label>
                <Input placeholder="e.g., Vegetable Biryani, Paneer Butter Masala" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Preparation Time</Label>
                  <Input type="datetime-local" />
                </div>
                <div className="space-y-2">
                  <Label>Expiry Time</Label>
                  <Input type="datetime-local" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Initial Temperature (°C)</Label>
                <Input type="number" placeholder="e.g., 4.5" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setCreateDialogOpen(false)}>
                Create Batch
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Batches Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Your Food Batches
          </CardTitle>
          <CardDescription>
            {supplierBatches.length} batches created
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch ID</TableHead>
                  <TableHead>Kitchen</TableHead>
                  <TableHead>Prep Time</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Temp</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">QR Code</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {supplierBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-mono text-sm">
                      {batch.batchId}
                    </TableCell>
                    <TableCell>{batch.kitchenName}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {formatDateTime(batch.prepTime)}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDateTime(batch.expiryTime)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Thermometer className="h-4 w-4 text-muted-foreground" />
                        <span
                          className={
                            batch.temperature > 8
                              ? "text-destructive"
                              : "text-success"
                          }
                        >
                          {batch.temperature}°C
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={batch.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-2"
                        onClick={() => setViewQrDialog({ open: true, batch })}
                      >
                        <QrCode className="h-4 w-4" />
                        View QR
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* QR Code Dialog */}
      <Dialog
        open={viewQrDialog.open}
        onOpenChange={(open) => setViewQrDialog({ open, batch: null })}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Batch QR Code</DialogTitle>
            <DialogDescription>
              Scan to verify batch authenticity
            </DialogDescription>
          </DialogHeader>
          {viewQrDialog.batch && (
            <div className="flex flex-col items-center gap-4 py-4">
              <QRCode value={viewQrDialog.batch.qrCode} size={200} />
              <div className="text-center">
                <p className="font-mono text-sm">
                  {viewQrDialog.batch.qrCode}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {viewQrDialog.batch.batchId}
                </p>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                Download QR Code
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
