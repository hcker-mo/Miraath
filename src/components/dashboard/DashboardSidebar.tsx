"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DASHBOARD_NAV, SITE } from "@/lib/site-data";

function NavIcon({ d }: { d: string }) {
  return (
    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
    </svg>
  );
}

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-miraath-espresso border-r border-white/10 flex flex-col">
      <div className="p-6 border-b border-white/10">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="font-display text-xl font-semibold text-white">{SITE.name}</span>
          <span className="text-miraath-amber/80 text-sm font-arabic">{SITE.arabic}</span>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {DASHBOARD_NAV.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-miraath transition-all ${
                isActive ? "bg-miraath-amber/20 text-miraath-amber" : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <NavIcon d={item.icon} />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <p className="text-white/50 text-xs mb-2">Your Teachers</p>
        <p className="text-white/90 text-sm font-medium">{SITE.teachers}</p>
      </div>
    </aside>
  );
}
