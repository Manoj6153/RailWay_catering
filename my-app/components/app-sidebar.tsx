"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Users,
  Package,
  Thermometer,
  UserCheck,
  FileText,
  ClipboardCheck,
  LogOut,
  Building2,
  ChefHat,
  Train,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/suppliers", label: "Supplier Management", icon: Building2 },
  { href: "/admin/batches", label: "Food Batch Traceability", icon: Package },
  { href: "/admin/monitoring", label: "Hygiene Monitoring", icon: Thermometer },
  { href: "/admin/staff", label: "Staff Accountability", icon: UserCheck },
  { href: "/admin/compliance", label: "Compliance Reports", icon: FileText },
  { href: "/admin/inspections", label: "Inspections", icon: ClipboardCheck },
];

const supplierNavItems = [
  { href: "/supplier", label: "Dashboard", icon: LayoutDashboard },
  { href: "/supplier/batches", label: "My Batches", icon: Package },
  { href: "/supplier/compliance", label: "Compliance Status", icon: FileText },
];

const staffNavItems = [
  { href: "/staff", label: "Dashboard", icon: LayoutDashboard },
  { href: "/staff/tasks", label: "My Tasks", icon: ClipboardCheck },
  { href: "/staff/attendance", label: "Attendance", icon: UserCheck },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navItems =
    user?.role === "admin"
      ? adminNavItems
      : user?.role === "supplier"
        ? supplierNavItems
        : staffNavItems;

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-sidebar-border px-4 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary">
            <Train className="h-6 w-6 text-sidebar-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">IRCTC</span>
            <span className="text-xs text-sidebar-foreground/70">Catering Traceability</span>
          </div>
        </div>

        {/* User Info */}
        <div className="border-b border-sidebar-border px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent">
              {user?.role === "admin" ? (
                <Users className="h-4 w-4" />
              ) : user?.role === "supplier" ? (
                <Building2 className="h-4 w-4" />
              ) : (
                <ChefHat className="h-4 w-4" />
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{user?.name}</span>
              <span className="text-xs text-sidebar-foreground/60 capitalize">
                {user?.role === "admin" ? "Railway Authority" : user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={logout}
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </Button>
        </div>
      </div>
    </aside>
  );
}
