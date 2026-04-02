import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusType =
  | "active"
  | "flagged"
  | "suspended"
  | "passed"
  | "warning"
  | "failed"
  | "normal"
  | "critical"
  | "prepared"
  | "in-transit"
  | "delivered"
  | "expired"
  | "valid"
  | "pending"
  | "on-duty"
  | "off-duty"
  | "on-leave"
  | "open"
  | "resolved"
  | "under-review"
  | "operational"
  | "maintenance"
  | "closed"
  | "low"
  | "medium"
  | "high";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  active: { label: "Active", className: "bg-success/15 text-success border-success/30" },
  flagged: { label: "Flagged", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  suspended: { label: "Suspended", className: "bg-destructive/15 text-destructive border-destructive/30" },
  passed: { label: "Passed", className: "bg-success/15 text-success border-success/30" },
  warning: { label: "Warning", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  failed: { label: "Failed", className: "bg-destructive/15 text-destructive border-destructive/30" },
  normal: { label: "Normal", className: "bg-success/15 text-success border-success/30" },
  critical: { label: "Critical", className: "bg-destructive/15 text-destructive border-destructive/30" },
  prepared: { label: "Prepared", className: "bg-primary/15 text-primary border-primary/30" },
  "in-transit": { label: "In Transit", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  delivered: { label: "Delivered", className: "bg-success/15 text-success border-success/30" },
  expired: { label: "Expired", className: "bg-destructive/15 text-destructive border-destructive/30" },
  valid: { label: "Valid", className: "bg-success/15 text-success border-success/30" },
  pending: { label: "Pending", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  "on-duty": { label: "On Duty", className: "bg-success/15 text-success border-success/30" },
  "off-duty": { label: "Off Duty", className: "bg-muted text-muted-foreground border-muted" },
  "on-leave": { label: "On Leave", className: "bg-primary/15 text-primary border-primary/30" },
  open: { label: "Open", className: "bg-destructive/15 text-destructive border-destructive/30" },
  resolved: { label: "Resolved", className: "bg-success/15 text-success border-success/30" },
  "under-review": { label: "Under Review", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  operational: { label: "Operational", className: "bg-success/15 text-success border-success/30" },
  maintenance: { label: "Maintenance", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  closed: { label: "Closed", className: "bg-destructive/15 text-destructive border-destructive/30" },
  low: { label: "Low", className: "bg-success/15 text-success border-success/30" },
  medium: { label: "Medium", className: "bg-warning/15 text-warning-foreground border-warning/30" },
  high: { label: "High", className: "bg-destructive/15 text-destructive border-destructive/30" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge
      variant="outline"
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  );
}
