import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-miraath-parchment flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-miraath-terracotta text-sm font-medium tracking-widest uppercase mb-2">
          Prophetic Inheritance
        </p>
        <h1 className="font-display text-6xl font-bold text-miraath-espresso mb-2">404</h1>
        <p className="text-miraath-espresso/75 text-lg mb-8">
          This page could not be found.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-4 bg-miraath-terracotta hover:bg-miraath-terracotta-light text-white font-semibold rounded-miraath transition-all hover:scale-[1.02] shadow-warm"
          >
            Back to Home
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-4 border-2 border-miraath-espresso/30 text-miraath-espresso hover:bg-miraath-espresso/5 rounded-miraath font-semibold transition-all"
          >
            Enter Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
