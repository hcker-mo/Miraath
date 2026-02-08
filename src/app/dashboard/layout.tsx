"use client";

import { DashboardSidebar } from "@/components/dashboard";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-miraath-parchment flex">
      <DashboardSidebar />
      <main className="flex-1 ml-64 min-h-screen bg-miraath-parchment">
        {children}
      </main>
    </div>
  );
}
