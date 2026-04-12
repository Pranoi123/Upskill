"use client";

import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardProvider } from "@/lib/DashboardContext";
import { Loader2, LogOut, Menu } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  React.useEffect(() => {
    if (status === "authenticated" && (session?.user as any)?.role === "ADMIN") {
      router.push("/admin");
    }
  }, [status, session, router]);

  if (status === "loading" || (status === "authenticated" && (session?.user as any)?.role === "ADMIN")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary w-12 h-12" />
      </div>
    );
  }

  return (
    <DashboardProvider>
      <div className="min-h-screen pb-20 bg-background text-foreground">
        {/* Sidebar */}
        <DashboardSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Header */}
        <div className="border-b border-white/10 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 active:scale-95 transition-all duration-200"
                aria-label="Open navigation menu"
              >
                <Menu size={20} className="text-white/70" />
              </button>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white">
                  Dashboard
                </h1>
                <p className="text-white/50 mt-1">
                  Welcome back,{" "}
                  <span className="font-semibold text-primary">
                    {session?.user?.name || session?.user?.email}
                  </span>
                  ! Let&apos;s pick up where you left off.
                </p>
              </div>
            </div>
            <Button
              onClick={() => signOut({ callbackUrl: "/" })}
              variant="ghost"
              className="text-white/50 hover:text-white"
            >
              <LogOut size={18} className="mr-2" /> Sign Out
            </Button>
          </div>
        </div>

        {/* Page content */}
        <div className="max-w-6xl mx-auto px-6 py-8">{children}</div>
      </div>
    </DashboardProvider>
  );
}
