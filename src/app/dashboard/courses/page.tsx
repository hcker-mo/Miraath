import { COURSES, SITE } from "@/lib/site-data";

export default function CoursesPage() {

  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          My Courses
        </h1>
        <p className="text-miraath-espresso/70 mb-4">
          Prophetic Inheritance 3 — Quarter 3
        </p>
        <p className="text-miraath-espresso/50 text-sm mb-10">
          January 17, 2026 — February 17, 2026 • {SITE.teachers}
        </p>

        <div className="space-y-6">
          {COURSES.map((subject) => (
            <div
              key={subject.id}
              className="p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-terracotta/30 transition-all group"
            >
              <div className="flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-miraath-terracotta/80 text-sm font-arabic block mb-1">{subject.arabic}</span>
                    <h2 className="font-display text-xl font-semibold text-miraath-espresso group-hover:text-miraath-terracotta transition-colors">
                      {subject.title}
                    </h2>
                    <p className="text-miraath-espresso/60 text-sm mt-2">{subject.text}</p>
                    <span className="text-miraath-espresso/50 text-xs mt-4 inline-block">{subject.schedule}</span>
                  </div>
                  <button
                    disabled
                    className="px-5 py-2.5 rounded-miraath bg-miraath-espresso/10 text-miraath-espresso/40 text-sm font-medium cursor-not-allowed shrink-0"
                  >
                    Coming soon
                  </button>
                </div>
                {/* Recording placeholder per course */}
                <div className="pt-4 border-t border-miraath-espresso/10">
                  <p className="text-miraath-espresso/60 text-xs font-medium mb-3">Latest recording</p>
                  <div className="flex items-center gap-4 p-4 rounded-miraath bg-miraath-espresso/5 border border-miraath-espresso/10">
                    <div className="w-24 h-14 rounded bg-miraath-espresso/20 flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-miraath-espresso/30" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-miraath-espresso/50 text-sm truncate">Recording will appear here</p>
                      <p className="text-miraath-espresso/40 text-xs">—</p>
                    </div>
                    <button disabled className="px-3 py-1.5 rounded bg-miraath-espresso/10 text-miraath-espresso/30 text-xs cursor-not-allowed">
                      Play
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60">
          <p className="text-miraath-espresso/60 text-sm mb-3"><strong className="text-miraath-espresso/80">Students receive:</strong></p>
          <ul className="text-miraath-espresso/60 text-sm space-y-1">
            <li>24/7 Student Support</li>
            <li>Homework & Assignments</li>
            <li>Class Materials</li>
            <li>Class Recordings</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
