import { SESSIONS_PLACEHOLDER } from "@/lib/site-data";

export default function SessionsPage() {

  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Past Zoom Sessions
        </h1>
        <p className="text-miraath-espresso/70 mb-10">
          Past Zoom session links and recordings. Hadith classes are held remotely via Zoom — session history will appear here.
        </p>

        <div className="space-y-4">
          {SESSIONS_PLACEHOLDER.map((s) => (
            <div
              key={s.id}
              className="group p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-sage/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-miraath-sage/20 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-miraath-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-miraath-espresso">{s.subject}</h2>
                    <p className="text-miraath-espresso/60 text-sm">Session date: {s.date}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${s.status === "Upcoming" ? "bg-miraath-espresso/10 text-miraath-espresso/70" : "bg-miraath-sage/20 text-miraath-sage"}`}>
                        {s.status}
                      </span>
                      {s.zoom && (
                        <span className="px-2.5 py-1 rounded-md bg-miraath-sage/20 text-miraath-sage text-xs">
                          Zoom
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  disabled
                  className="px-5 py-2.5 rounded-miraath bg-miraath-espresso/10 text-miraath-espresso/40 text-sm font-medium cursor-not-allowed shrink-0"
                >
                  View (Coming soon)
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-miraath-lg border border-miraath-sage/20 bg-miraath-sage/5">
          <h3 className="font-display text-lg font-semibold text-miraath-sage mb-2">
            Past Zoom sessions placeholder
          </h3>
          <p className="text-miraath-espresso/70 text-sm leading-relaxed">
            Hadith classes (Monday) are held remotely via Zoom. Past session links, meeting IDs, and recordings will be listed here once classes begin. Students can revisit past Zoom sessions and access recordings from this page.
          </p>
        </div>
      </div>
    </div>
  );
}
