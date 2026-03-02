import Link from "next/link";
import { PAST_ZOOM_SESSIONS } from "@/lib/site-data";

export default function SessionsPage() {
  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Past Sessions
        </h1>
        <p className="text-miraath-espresso/70 mb-10">
          Past Zoom session recordings. Hadith (and any other Zoom) classes appear here after each session — watch on demand.
        </p>

        {PAST_ZOOM_SESSIONS.length === 0 ? (
          <div className="p-8 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 text-center">
            <p className="text-miraath-espresso/60 mb-4">No past recordings yet. They’ll show up here once you add them to <code className="text-miraath-sage text-sm">src/lib/site-data.ts</code> (<code>PAST_ZOOM_SESSIONS</code>).</p>
            <Link href="/dashboard/recordings" className="text-miraath-terracotta font-medium text-sm hover:underline">Go to Live →</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {PAST_ZOOM_SESSIONS.map((session) => (
              <div
                key={session.id}
                className="rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm overflow-hidden"
              >
                <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-miraath-sage/20 flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-miraath-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-md bg-miraath-sage/20 text-miraath-sage text-xs font-medium mb-2">
                        {session.subject}
                      </span>
                      <h2 className="font-display text-lg font-semibold text-miraath-espresso">{session.title}</h2>
                      <p className="text-miraath-espresso/60 text-sm mt-1">
                        {session.date}
                        {session.duration ? ` · ${session.duration}` : ""}
                      </p>
                    </div>
                  </div>
                  <a
                    href={session.recordingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-miraath bg-miraath-sage hover:bg-miraath-sage/90 text-white text-sm font-medium shrink-0 transition-all hover:scale-[1.02] text-center inline-flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch recording
                  </a>
                </div>
                {session.embedUrl && (
                  <div className="border-t border-miraath-espresso/10 bg-miraath-espresso/5">
                    <p className="text-miraath-espresso/50 text-xs px-6 py-2">Watch below (or open in Zoom for full quality)</p>
                    <div className="aspect-video w-full max-w-3xl mx-auto p-4">
                      <iframe
                        src={session.embedUrl}
                        title={session.title}
                        className="w-full h-full rounded-miraath border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 p-6 rounded-miraath-lg border border-miraath-sage/20 bg-miraath-sage/5">
          <h3 className="font-display text-lg font-semibold text-miraath-sage mb-2">
            Adding new recordings
          </h3>
          <p className="text-miraath-espresso/70 text-sm leading-relaxed">
            In Zoom, go to Recordings → find the session → Share. Copy the playback URL and add a new entry to <code className="text-miraath-espresso/80 text-xs">PAST_ZOOM_SESSIONS</code> in <code className="text-miraath-espresso/80 text-xs">src/lib/site-data.ts</code>. If Zoom provides an embed URL, set <code className="text-miraath-espresso/80 text-xs">embedUrl</code> and the video will appear inline.
          </p>
        </div>
      </div>
    </div>
  );
}
