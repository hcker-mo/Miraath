import { LIVE_ZOOM_SESSIONS } from "@/lib/site-data";

export default function RecordingsPage() {
  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Live
        </h1>
        <p className="text-miraath-espresso/70 mb-10">
          Join Zoom classes live. Use the link when class is on — recordings appear under Past Sessions after each session.
        </p>

        {LIVE_ZOOM_SESSIONS.length === 0 ? (
          <div className="p-8 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 text-center">
            <p className="text-miraath-espresso/60">No live Zoom sessions configured. Add classes and join links in <code className="text-miraath-terracotta text-sm">src/lib/site-data.ts</code> (<code>LIVE_ZOOM_SESSIONS</code>).</p>
          </div>
        ) : (
          <div className="space-y-4">
            {LIVE_ZOOM_SESSIONS.map((session) => (
              <div
                key={session.id}
                className="group p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-terracotta/30 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-full sm:w-48 h-28 rounded-miraath bg-miraath-espresso/10 flex items-center justify-center shrink-0 border border-miraath-espresso/20">
                      <div className="text-center">
                        <svg className="w-12 h-12 mx-auto text-miraath-terracotta/50 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span className="text-miraath-espresso/50 text-xs">Zoom</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="inline-block px-2.5 py-1 rounded-md bg-miraath-terracotta/10 text-miraath-terracotta text-xs font-medium">
                          {session.subject}
                        </span>
                        {session.isLiveNow && (
                          <span className="inline-block px-2.5 py-1 rounded-md bg-red-500/15 text-red-600 dark:text-red-400 text-xs font-semibold animate-pulse">
                            Live now
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-semibold text-miraath-espresso mt-2">{session.title}</h2>
                      <p className="text-miraath-espresso/60 text-sm mt-1">
                        {session.day}, {session.time}
                      </p>
                    </div>
                  </div>
                  <a
                    href={session.joinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-miraath bg-miraath-terracotta hover:bg-miraath-terracotta-light text-white text-sm font-medium shrink-0 transition-all hover:scale-[1.02] text-center"
                  >
                    Join live
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 p-6 rounded-miraath-lg border border-miraath-terracotta/20 bg-miraath-terracotta/5">
          <h3 className="font-display text-lg font-semibold text-miraath-terracotta mb-2">
            Live vs recordings
          </h3>
          <p className="text-miraath-espresso/70 text-sm leading-relaxed">
            This page is for joining Zoom classes while they’re live. After each session, the recording is added to <strong>Past Sessions</strong> so you can watch and rewatch at your own pace.
          </p>
        </div>
      </div>
    </div>
  );
}
