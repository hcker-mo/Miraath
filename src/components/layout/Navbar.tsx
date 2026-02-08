"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site-data";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-miraath-parchment/95 backdrop-blur-md border-b border-miraath-parchment-dark/50 shadow-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-display text-xl md:text-2xl font-semibold text-miraath-espresso group-hover:text-miraath-terracotta transition-colors">
              {SITE.name}
            </span>
            <span className="text-miraath-terracotta/80 text-sm hidden sm:inline font-arabic">
              {SITE.arabic}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link text-miraath-espresso/80 hover:text-miraath-terracotta text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/dashboard"
              className="px-5 py-2.5 bg-miraath-terracotta hover:bg-miraath-terracotta-light text-white font-semibold rounded-miraath transition-all hover:scale-[1.02] text-sm"
            >
              Enter Dashboard
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-miraath-espresso hover:text-miraath-terracotta"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-miraath-parchment-dark/50 animate-fade-in">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="nav-link text-miraath-espresso/80 hover:text-miraath-terracotta"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-5 py-3 bg-miraath-terracotta text-white font-semibold rounded-miraath text-center"
              >
                Enter Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
