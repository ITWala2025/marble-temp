"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Projects", href: "/projects" },
  { label: "Craftsmanship", href: "/craftsmanship" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        {/* Main Floating Glossy Pill Navbar */}
        <nav
          aria-label="Primary Navigation"
          className="relative flex items-center justify-between rounded-full bg-[#09090D]/75 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-2xl border border-white/15 shadow-[0_20px_55px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
          {/* Specular Top Rim Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E2C48D]/60 to-transparent"
          />

          {/* Brand Identity */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-full pl-1.5 pr-3 py-1 transition-opacity hover:opacity-90"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#E2C48D] via-[#C9A86A] to-[#7D5E2A] shadow-[0_4px_14px_rgba(212,175,55,0.45),inset_0_1px_1px_rgba(255,255,255,0.7)]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#09090D]"
              >
                <path
                  d="M12 2L21 7.5V16.5L12 22L3 16.5V7.5L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 22V12M12 12L21 7.5M12 12L3 7.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-base sm:text-lg font-semibold tracking-[0.14em] text-[#F7F4EE]">
                MARBLE WORLD
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#D4AF37]">
                Atelier &amp; Quarries
              </span>
            </span>
          </Link>

          {/* Desktop Pill Links */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.04] p-1 border border-white/10">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative block rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                      active
                        ? "bg-gradient-to-r from-[#E2C48D] to-[#C9A86A] text-[#09090D] font-semibold shadow-[0_4px_16px_rgba(212,175,55,0.4),inset_0_1px_0_rgba(255,255,255,0.6)]"
                        : "text-[#D4D0C8] hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTA Pill + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full gloss-btn-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider"
            >
              <span>Book Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15 text-[#F7F4EE] transition hover:bg-white/20"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Glassmorphic Pill Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2.5 rounded-3xl bg-[#0B0B10]/90 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-center rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition ${
                        active
                          ? "bg-gradient-to-r from-[#E2C48D] to-[#C9A86A] text-[#09090D] font-semibold"
                          : "bg-white/[0.05] text-[#E5E0D5] border border-white/10 hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full gloss-btn-gold py-2.5 text-xs font-semibold uppercase tracking-wider"
            >
              <span>Schedule Private Viewing</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
