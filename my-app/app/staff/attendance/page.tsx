"use client";

import { mockStaff } from "@/lib/mock-data";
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
import { Calendar, Clock, CheckCircle, XCircle } from "lucide-react";

// Mock attendance data
const attendanceHistory = [
  {
    date: "2026-02-02",
    checkIn: "05:30",
    checkOut: null,
    status: "present",
    hours: "Ongoing",
  },
  {
    date: "2026-02-01",
    checkIn: "05:45",
    checkOut: "14:00",
    status: "present",
    hours: "8h 15m",
  },
  {
    date: "2026-01-31",
    checkIn: "06:00",
    checkOut: "14:30",
    status: "present",
    hours: "8h 30m",
  },
  {
    date: "2026-01-30",
    checkIn: "05:30",
    checkOut: "13:45",
    status: "present",
    hours: "8h 15m",
  },
  {
    date: "2026-01-29",
    checkIn: null,
    checkOut: null,
    status: "absent",
    hours: "-",
  },
  {
    date: "2026-01-28",
    checkIn: "06:15",
    checkOut: "14:00",
    status: "present",
    hours: "7h 45m",
  },
  {
    date: "2026-01-27",
    checkIn: "05:30",
    checkOut: "14:30",
    status: "present",
    hours: "9h 00m",
  },
];

export default function StaffAttendancePage() {
  const staff = mockStaff[0];

  const presentDays = attendanceHistory.filter(
    (a) => a.status === "present"
  ).length;
  const absentDays = attendanceHistory.filter(
    (a) => a.status === "absent"
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
        <p className="text-muted-foreground">
          View your attendance history and records
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">{attendanceHistory.length} days</p>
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
                <p className="text-sm text-muted-foreground">Present</p>
                <p className="text-2xl font-bold">{presentDays} days</p>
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
                <p className="text-sm text-muted-foreground">Absent</p>
                <p className="text-2xl font-bold">{absentDays} day</p>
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
                <p className="text-sm text-muted-foreground">Avg Hours</p>
                <p className="text-2xl font-bold">8h 15m</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Status</CardTitle>
          <CardDescription>
            {new Date().toLocaleDateString("en-IN", { dateStyle: "full" })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="font-medium">You are currently on duty</p>
                <p className="text-sm text-muted-foreground">
                  Checked in at 05:30 AM
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Check In</p>
                <p className="text-lg font-semibold">05:30 AM</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Working Hours</p>
                <p className="text-lg font-semibold">
                  {Math.floor((Date.now() - new Date("2026-02-02T05:30:00").getTime()) / 3600000)}h{" "}
                  {Math.floor(((Date.now() - new Date("2026-02-02T05:30:00").getTime()) % 3600000) / 60000)}m
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Attendance History
          </CardTitle>
          <CardDescription>Last 7 days attendance record</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Total Hours</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceHistory.map((record, index) => (
                <TableRow key={index}>
                  <TableCell>
                    {new Date(record.date).toLocaleDateString("en-IN", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}
                  </TableCell>
                  <TableCell>{record.checkIn || "-"}</TableCell>
                  <TableCell>{record.checkOut || "-"}</TableCell>
                  <TableCell>{record.hours}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {record.status === "present" ? (
                        <>
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-success">Present</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-destructive" />
                          <span className="text-destructive">Absent</span>
                        </>
                      )}
                    </div>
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
