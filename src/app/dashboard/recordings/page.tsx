import { RECORDINGS_PLACEHOLDER } from "@/lib/site-data";

export default function RecordingsPage() {

  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Live Recordings
        </h1>
        <p className="text-miraath-espresso/70 mb-10">
          Class recordings will appear here after each session. Watch and rewatch at your own pace.
        </p>

        <div className="space-y-4">
          {RECORDINGS_PLACEHOLDER.map((r) => (
            <div
              key={r.id}
              className="group p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-terracotta/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  {/* Video placeholder */}
                  <div className="w-full sm:w-48 h-28 rounded-miraath bg-miraath-espresso/10 flex items-center justify-center shrink-0 border border-miraath-espresso/20">
                    <div className="text-center">
                      <svg className="w-12 h-12 mx-auto text-miraath-espresso/30 mb-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                        <path d="M0 0h24v24H0z" fill="none" />
                      </svg>
                      <span className="text-miraath-espresso/40 text-xs">Recording placeholder</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-miraath-terracotta/10 text-miraath-terracotta text-xs font-medium mb-2">
                      {r.subject}
                    </span>
                    <h2 className="font-display text-lg font-semibold text-miraath-espresso">{r.title}</h2>
                    <p className="text-miraath-espresso/60 text-sm mt-1">{r.date}</p>
                    <p className="text-miraath-espresso/50 text-xs mt-1">Duration: {r.duration}</p>
                  </div>
                </div>
                <button
                  disabled
                  className="px-5 py-2.5 rounded-miraath bg-miraath-espresso/10 text-miraath-espresso/40 text-sm font-medium cursor-not-allowed shrink-0"
                >
                  Play (Coming soon)
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-miraath-lg border border-miraath-terracotta/20 bg-miraath-terracotta/5">
          <h3 className="font-display text-lg font-semibold text-miraath-terracotta mb-2">
            Where recordings will appear
          </h3>
          <p className="text-miraath-espresso/70 text-sm leading-relaxed">
            Once classes begin, live recordings will be posted here after each session. Each recording will include the subject, session number, date, and duration. Students can watch on demand and revisit lessons as needed.
          </p>
        </div>
      </div>
    </div>
  );
}
