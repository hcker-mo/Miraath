import Link from "next/link";
import { Navbar, Footer } from "@/components/layout";
import { SCHEDULE, PROGRAMMES, TEACHERS, SITE } from "@/lib/site-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-miraath-parchment">
      <Navbar />

      {/* Hero — Warm manuscript feel */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 geometric-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-miraath-parchment via-miraath-parchment/95 to-miraath-parchment-dark/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <div className="max-w-3xl">
            <p className="text-miraath-terracotta text-sm font-medium tracking-widest uppercase mb-6">
              Prophetic Inheritance
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-miraath-espresso mb-6 leading-[1.1]">
              Preserve the legacy.
              <span className="block text-miraath-terracotta mt-2">Transmit the knowledge.</span>
            </h1>
            <p className="text-miraath-espresso/75 text-lg md:text-xl mb-10 leading-relaxed">
              Usūl ul-Fiqh. Hadith. Tazkiya. A structured journey with Sh Abdullahi, Sh Kyle, and Sh Ghazaly — live classes, recordings, and 24/7 support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/dashboard"
                className="px-8 py-4 bg-miraath-terracotta hover:bg-miraath-terracotta-light text-white font-semibold rounded-miraath transition-all hover:scale-[1.02] shadow-warm"
              >
                Enter Dashboard
              </Link>
              <Link
                href="/#programmes"
                className="px-8 py-4 border-2 border-miraath-espresso/30 text-miraath-espresso hover:bg-miraath-espresso/5 rounded-miraath font-semibold transition-all"
              >
                View Programme
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule — Bento-style grid */}
      <section id="roadmap" className="py-20 md:py-28 bg-miraath-espresso text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <p className="text-miraath-amber text-sm font-medium tracking-widest uppercase mb-4">
              Weekly Schedule
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Your classes this quarter
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SCHEDULE.map((c) => (
              <div
                key={c.title}
                className="p-8 rounded-miraath-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
              >
                <span className="text-miraath-amber/90 text-sm font-arabic block mb-2">{c.arabic}</span>
                <h3 className="font-display text-xl font-semibold mb-2">{c.title}</h3>
                <p className="text-white/70 text-sm mb-4">{c.text}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span className="px-2.5 py-1 rounded-md bg-miraath-amber/20 text-miraath-amber text-xs font-medium">
                    {c.day}
                  </span>
                  {c.zoom && (
                    <span className="px-2.5 py-1 rounded-md bg-miraath-sage/30 text-miraath-sage-light text-xs">
                      Zoom
                    </span>
                  )}
                </div>
                <p className="text-white/60 text-xs mt-3">{c.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programme — Parchment cards */}
      <section id="programmes" className="py-20 md:py-28 bg-miraath-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-miraath-terracotta text-sm font-medium tracking-widest uppercase mb-4">
              Prophetic Inheritance 3 — Quarter 3
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-4">
              January 17 — February 17, 2026
            </h2>
            <p className="text-miraath-espresso/70">
              $90/month • 24/7 Support • Homework & Assignments • Class Recordings
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PROGRAMMES.map((p) => (
              <div
                key={p.title}
                className="p-8 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:shadow-warm-lg transition-all group hover:border-miraath-terracotta/30"
              >
                <span className="text-miraath-terracotta/80 text-sm font-arabic block mb-2">{p.arabic}</span>
                <h3 className="font-display text-xl font-semibold text-miraath-espresso group-hover:text-miraath-terracotta transition-colors">{p.title}</h3>
                <p className="text-miraath-espresso/70 text-sm mt-2">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers — Warm portrait cards */}
      <section id="teachers" className="py-20 md:py-28 bg-miraath-espresso">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-miraath-amber text-sm font-medium tracking-widest uppercase mb-4">
              Your Teachers
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              {SITE.teachers}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TEACHERS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col items-center p-8 rounded-miraath-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-miraath-amber/20 flex items-center justify-center mb-4">
                  <span className="text-miraath-amber text-2xl font-arabic">ع</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{t.name}</h3>
                {t.handle && t.instagram && (
                  <a href={t.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-miraath-amber text-sm mt-1 transition-colors">
                    {t.handle}
                  </a>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-white/60 text-sm mt-10">
            Connect with us{" "}
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-miraath-amber hover:text-miraath-amber-light transition-colors">
              @miraathinstitute
            </a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-miraath-parchment">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-6">
            Ready to begin?
          </h2>
          <p className="text-miraath-espresso/70 mb-10">
            Enter the dashboard to explore your classes, past Zoom sessions, and live recordings.
          </p>
          <Link
            href="/dashboard"
            className="inline-block px-10 py-4 bg-miraath-terracotta hover:bg-miraath-terracotta-light text-white font-semibold rounded-miraath transition-all hover:scale-[1.02]"
          >
            Enter Dashboard
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
