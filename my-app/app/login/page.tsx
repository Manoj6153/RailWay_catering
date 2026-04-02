"use client";

import React from "react"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import type { UserRole } from "@/lib/mock-data";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Train, Shield, Building2, ChefHat, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (role: UserRole, email: string, password: string) => {
    setIsLoading(true);
    setError("");

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const success = login(email, password, role);
    if (success) {
      router.push(`/${role}`);
    } else {
      setError("Invalid credentials. Please try again.");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Train className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">
                Indian Railway Catering
              </h1>
              <p className="text-sm text-muted-foreground">
                Digital Traceability System
              </p>
            </div>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium text-foreground">IRCTC</p>
            <p className="text-xs text-muted-foreground">Ministry of Railways</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-foreground">
              System Login
            </h2>
            <p className="mt-2 text-muted-foreground">
              Access the catering traceability and compliance monitoring system
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="admin" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="admin" className="gap-2">
                <Shield className="h-4 w-4 hidden sm:block" />
                Admin
              </TabsTrigger>
              <TabsTrigger value="supplier" className="gap-2">
                <Building2 className="h-4 w-4 hidden sm:block" />
                Supplier
              </TabsTrigger>
              <TabsTrigger value="staff" className="gap-2">
                <ChefHat className="h-4 w-4 hidden sm:block" />
                Staff
              </TabsTrigger>
            </TabsList>

            <TabsContent value="admin">
              <LoginCard
                title="Railway Authority Login"
                description="Access dashboard, manage suppliers, and monitor compliance"
                role="admin"
                defaultEmail="admin@irctc.gov.in"
                onLogin={handleLogin}
                isLoading={isLoading}
              />
            </TabsContent>

            <TabsContent value="supplier">
              <LoginCard
                title="Supplier / Kitchen Login"
                description="Manage food batches, view compliance status"
                role="supplier"
                defaultEmail="supplier@vendor.com"
                onLogin={handleLogin}
                isLoading={isLoading}
              />
            </TabsContent>

            <TabsContent value="staff">
              <LoginCard
                title="Catering Staff Login"
                description="Check-in, manage tasks, and log activities"
                role="staff"
                defaultEmail="staff@irctc.gov.in"
                onLogin={handleLogin}
                isLoading={isLoading}
              />
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Demo credentials: Use any email with password &quot;demo&quot; or longer
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-4">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Indian Railway Catering and Tourism Corporation Ltd.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Digital Traceability System v1.0
          </p>
        </div>
      </footer>
    </div>
  );
}

interface LoginCardProps {
  title: string;
  description: string;
  role: UserRole;
  defaultEmail: string;
  onLogin: (role: UserRole, email: string, password: string) => void;
  isLoading: boolean;
}

function LoginCard({
  title,
  description,
  role,
  defaultEmail,
  onLogin,
  isLoading,
}: LoginCardProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("demo");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role, email, password);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`${role}-email`}>Email</Label>
            <Input
              id={`${role}-email`}
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`${role}-password`}>Password</Label>
            <Input
              id={`${role}-password`}
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
