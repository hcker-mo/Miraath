import Link from "next/link";
import { SITE } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="bg-miraath-espresso text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display text-2xl font-semibold text-white">{SITE.name}</span>
              <span className="text-miraath-amber/80 text-sm ml-2 font-arabic">{SITE.arabic}</span>
            </Link>
            <p className="text-white/70 text-sm max-w-md leading-relaxed">
              Prophetic Inheritance — Usūl ul-Fiqh, Hadith, Tazkiya. Taught by {SITE.teachers}. Preserving the legacy of the scholars.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Navigate</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/70 hover:text-miraath-amber transition-colors text-sm">Home</Link></li>
              <li><Link href="/dashboard" className="text-white/70 hover:text-miraath-amber transition-colors text-sm">Dashboard</Link></li>
              <li><Link href="/dashboard/recordings" className="text-white/70 hover:text-miraath-amber transition-colors text-sm">Recordings</Link></li>
              <li><Link href="/dashboard/sessions" className="text-white/70 hover:text-miraath-amber transition-colors text-sm">Past Sessions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-miraath-amber hover:text-miraath-amber-light text-sm transition-colors"
            >
              @miraathinstitute
            </a>
            <p className="text-white/50 text-xs mt-1">Instagram</p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs">© {new Date().getFullYear()} {SITE.name}.</p>
          <p className="text-miraath-amber/60 text-xs font-arabic">{SITE.arabic} — Preserving the Legacy</p>
        </div>
      </div>
    </footer>
  );
}
