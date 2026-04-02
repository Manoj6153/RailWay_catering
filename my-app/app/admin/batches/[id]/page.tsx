"use client";

import { use } from "react";
import Link from "next/link";
import { mockFoodBatches } from "@/lib/mock-data";
import { StatusBadge } from "@/components/status-badge";
import { QRCode } from "@/components/qr-code";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Package, Building2, ChefHat, Clock, Thermometer, CarIcon as QrIcon, MapPin, User, CheckCircle } from "lucide-react";

export default function BatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const batch = mockFoodBatches.find((b) => b.id === id);

  if (!batch) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold text-foreground">
            Batch not found
          </p>
          <Link href="/admin/batches">
            <Button variant="link" className="mt-2">
              Back to batches
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link href="/admin/batches">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Batches
        </Button>
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
            <Package className="h-8 w-8 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-foreground font-mono">
                {batch.batchId}
              </h1>
              <StatusBadge status={batch.status} />
            </div>
            <p className="text-muted-foreground">{batch.foodItems.join(", ")}</p>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Building2 className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Supplier</p>
                <p className="font-medium">{batch.supplierName}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <ChefHat className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Kitchen</p>
                <p className="font-medium">{batch.kitchenName}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Thermometer className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Temperature</p>
                <p
                  className={`font-medium ${batch.temperature > 8 ? "text-destructive" : "text-success"}`}
                >
                  {batch.temperature}°C
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Clock className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expiry</p>
                <p className="font-medium text-sm">
                  {formatDateTime(batch.expiryTime)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* QR Code and Timeline */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* QR Code */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrIcon className="h-5 w-5 text-primary" />
              QR Code
            </CardTitle>
            <CardDescription>
              Scan to verify batch authenticity
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <QRCode value={batch.qrCode} size={180} />
            <p className="font-mono text-sm text-muted-foreground">
              {batch.qrCode}
            </p>
            <Button variant="outline" className="w-full bg-transparent">
              Download QR Code
            </Button>
          </CardContent>
        </Card>

        {/* Traceability Timeline */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Traceability Timeline</CardTitle>
            <CardDescription>
              Complete journey of this food batch
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {batch.timeline.map((event, index) => (
                <div key={event.id} className="relative flex gap-4">
                  {/* Timeline line */}
                  {index < batch.timeline.length - 1 && (
                    <div className="absolute left-[15px] top-8 h-full w-0.5 bg-border" />
                  )}

                  {/* Timeline dot */}
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
                    <CheckCircle className="h-4 w-4 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-medium text-foreground">{event.event}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDateTime(event.timestamp)}
                      </p>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {event.staffName}
                      </div>
                    </div>
                    {event.notes && (
                      <p className="mt-2 text-sm text-muted-foreground italic">
                        {event.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Food Items */}
      <Card>
        <CardHeader>
          <CardTitle>Food Items in Batch</CardTitle>
          <CardDescription>Items included in this food batch</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {batch.foodItems.map((item, index) => (
              <div
                key={index}
                className="rounded-lg bg-muted px-3 py-2 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
