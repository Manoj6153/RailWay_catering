"use client";

import { useState } from "react";
import { mockStaff } from "@/lib/mock-data";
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
  Clock,
  MapPin,
  CheckCircle,
  LogIn,
  LogOut,
  Activity,
  Calendar,
} from "lucide-react";

export default function StaffDashboard() {
  const staff = mockStaff[0];
  const [isCheckedIn, setIsCheckedIn] = useState(staff.status === "on-duty");

  const formatTime = (dateString?: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-IN", {
      dateStyle: "short",
      timeStyle: "short",
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Staff Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome, {staff.name}
        </p>
      </div>

      {/* Check In/Out Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <span className="text-2xl font-bold text-primary">
                  {staff.name.charAt(0)}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">{staff.name}</h2>
                <p className="text-muted-foreground">{staff.role}</p>
                <StatusBadge status={staff.status} />
              </div>
            </div>
            <div className="flex gap-4">
              {isCheckedIn ? (
                <Button
                  variant="destructive"
                  size="lg"
                  className="gap-2"
                  onClick={() => setIsCheckedIn(false)}
                >
                  <LogOut className="h-5 w-5" />
                  Check Out
                </Button>
              ) : (
                <Button
                  size="lg"
                  className="gap-2"
                  onClick={() => setIsCheckedIn(true)}
                >
                  <LogIn className="h-5 w-5" />
                  Check In
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <MapPin className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Kitchen</p>
                <p className="font-medium text-sm">{staff.kitchenName}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <Clock className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Check In</p>
                <p className="font-medium">{formatTime(staff.checkInTime)}</p>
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
                <p className="text-sm text-muted-foreground">Check Out</p>
                <p className="font-medium">{formatTime(staff.checkOutTime)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="font-medium">
                  {new Date().toLocaleDateString("en-IN", {
                    dateStyle: "medium",
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Tasks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            Today&apos;s Tasks
          </CardTitle>
          <CardDescription>Assigned tasks for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { task: "Prepare morning batch for Rajdhani Express", status: "completed" },
              { task: "Quality check for incoming supplies", status: "completed" },
              { task: "Temperature log entry - 10:00 AM", status: "completed" },
              { task: "Prepare afternoon batch for Shatabdi Express", status: "pending" },
              { task: "Kitchen cleaning and sanitization", status: "pending" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
              >
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    item.status === "completed"
                      ? "bg-success/20"
                      : "bg-muted"
                  }`}
                >
                  {item.status === "completed" ? (
                    <CheckCircle className="h-4 w-4 text-success" />
                  ) : (
                    <div className="h-3 w-3 rounded-full border-2 border-muted-foreground" />
                  )}
                </div>
                <span
                  className={
                    item.status === "completed"
                      ? "text-muted-foreground line-through"
                      : ""
                  }
                >
                  {item.task}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Activity Timeline
          </CardTitle>
          <CardDescription>Your recent activities</CardDescription>
        </CardHeader>
        <CardContent>
          {staff.activityLog.length > 0 ? (
            <div className="space-y-4">
              {staff.activityLog.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.location} - {formatDateTime(activity.timestamp)}
                    </p>
                    {activity.notes && (
                      <p className="text-sm text-muted-foreground italic mt-1">
                        {activity.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-32 items-center justify-center text-muted-foreground">
              No activity recorded today
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
