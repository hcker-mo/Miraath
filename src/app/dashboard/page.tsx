import Link from "next/link";
import { DASHBOARD_QUICK_LINKS, SITE } from "@/lib/site-data";

export default function DashboardPage() {
  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Welcome to Miraath Institute
        </h1>
        <p className="text-miraath-espresso/70 mb-10">
          Prophetic Inheritance 3 — {SITE.teachers}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {DASHBOARD_QUICK_LINKS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="block p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-terracotta/30 hover:shadow-warm-lg transition-all group"
            >
              <h3 className="font-display text-lg font-semibold text-miraath-espresso group-hover:text-miraath-terracotta transition-colors mb-2">
                {card.title}
              </h3>
              <p className="text-miraath-espresso/60 text-sm mb-3">{card.desc}</p>
              <span className="inline-flex items-center gap-1 text-miraath-terracotta text-sm font-medium">
                View
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <div className="p-6 rounded-miraath-lg border border-miraath-terracotta/20 bg-miraath-terracotta/5 mb-12">
          <h3 className="font-display text-lg font-semibold text-miraath-terracotta mb-2">
            Dashboard overview
          </h3>
          <p className="text-miraath-espresso/70 text-sm leading-relaxed mb-4">
            Use the sidebar to navigate. <strong>Live Recordings</strong> is where class recordings will appear after each session. <strong>Past Sessions</strong> is where past Zoom session links and history will be stored — especially for Hadith classes held remotely.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-3 py-1 rounded-full bg-miraath-espresso/10 text-miraath-espresso/70 text-xs">Template</span>
            <span className="px-3 py-1 rounded-full bg-miraath-espresso/10 text-miraath-espresso/70 text-xs">Recordings placeholder</span>
            <span className="px-3 py-1 rounded-full bg-miraath-espresso/10 text-miraath-espresso/70 text-xs">Sessions placeholder</span>
          </div>
        </div>

        <div className="p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm flex flex-col sm:flex-row gap-6 items-center">
          <div className="flex -space-x-2 shrink-0">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-12 rounded-full bg-miraath-amber/20 border-2 border-white flex items-center justify-center">
                <span className="text-miraath-amber text-lg font-arabic">ع</span>
              </div>
            ))}
          </div>
          <div className="flex-1">
            <h3 className="font-display text-xl font-semibold text-miraath-espresso">
              {SITE.teachers}
            </h3>
            <p className="text-miraath-espresso/60 text-sm mt-1">
              Your teachers for Prophetic Inheritance 3
            </p>
          </div>
          <Link
            href="/dashboard/teachers"
            className="px-5 py-2.5 bg-miraath-terracotta/10 hover:bg-miraath-terracotta/20 text-miraath-terracotta rounded-miraath font-medium text-sm transition-colors"
          >
            Learn more
          </Link>
        </div>
      </div>
    </div>
  );
}
