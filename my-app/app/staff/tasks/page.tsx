"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ClipboardCheck,
  Clock,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

const mockTasks = [
  {
    id: "1",
    task: "Prepare morning batch for Rajdhani Express",
    priority: "high",
    dueTime: "06:30",
    status: "completed",
  },
  {
    id: "2",
    task: "Quality check for incoming supplies",
    priority: "high",
    dueTime: "07:00",
    status: "completed",
  },
  {
    id: "3",
    task: "Temperature log entry - Morning",
    priority: "medium",
    dueTime: "08:00",
    status: "completed",
  },
  {
    id: "4",
    task: "Inventory stock verification",
    priority: "medium",
    dueTime: "10:00",
    status: "pending",
  },
  {
    id: "5",
    task: "Prepare afternoon batch for Shatabdi Express",
    priority: "high",
    dueTime: "11:00",
    status: "pending",
  },
  {
    id: "6",
    task: "Kitchen cleaning and sanitization",
    priority: "medium",
    dueTime: "14:00",
    status: "pending",
  },
  {
    id: "7",
    task: "Temperature log entry - Afternoon",
    priority: "medium",
    dueTime: "15:00",
    status: "pending",
  },
  {
    id: "8",
    task: "End of day equipment check",
    priority: "low",
    dueTime: "17:00",
    status: "pending",
  },
];

export default function StaffTasksPage() {
  const [tasks, setTasks] = useState(mockTasks);

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
            }
          : task
      )
    );
  };

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;
  const highPriorityPending = tasks.filter(
    (t) => t.status === "pending" && t.priority === "high"
  ).length;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Tasks</h1>
        <p className="text-muted-foreground">
          Today&apos;s assigned tasks and activities
        </p>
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
                <p className="text-sm text-muted-foreground">Total Tasks</p>
                <p className="text-2xl font-bold">{tasks.length}</p>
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
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{completedTasks}</p>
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
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{pendingTasks}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">High Priority</p>
                <p className="text-2xl font-bold">{highPriorityPending}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Daily Progress</span>
            <span className="text-sm text-muted-foreground">
              {completedTasks} of {tasks.length} completed
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${(completedTasks / tasks.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Task List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary" />
            Task List
          </CardTitle>
          <CardDescription>Check off tasks as you complete them</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                  task.status === "completed"
                    ? "bg-muted/50 border-border"
                    : task.priority === "high"
                      ? "bg-destructive/5 border-destructive/20"
                      : "bg-card border-border"
                }`}
              >
                <Checkbox
                  checked={task.status === "completed"}
                  onCheckedChange={() => toggleTask(task.id)}
                />
                <div className="flex-1">
                  <p
                    className={`font-medium ${
                      task.status === "completed"
                        ? "text-muted-foreground line-through"
                        : ""
                    }`}
                  >
                    {task.task}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Due: {task.dueTime}
                    </span>
                    <span
                      className={`text-sm font-medium capitalize ${getPriorityColor(task.priority)}`}
                    >
                      {task.priority} Priority
                    </span>
                  </div>
                </div>
                {task.status === "completed" ? (
                  <CheckCircle className="h-5 w-5 text-success shrink-0" />
                ) : task.priority === "high" ? (
                  <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
                ) : null}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
