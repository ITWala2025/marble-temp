import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/marble-data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050507] text-[#D8D3C8]">
      {/* Subtle Top Champagne Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#E2C48D] via-[#C9A86A] to-[#7D5E2A] text-[#09090D] shadow-[0_4px_16px_rgba(212,175,55,0.4)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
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
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.14em] text-[#F7F4EE]">
                  MARBLE WORLD
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                  Architectural Natural Stones
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#A39E93] max-w-sm">
              Curating mirror-polished Italian marble, exotic quartzites, and
              bookmatched architectural slabs for landmark residences and
              hospitality spaces.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 text-xs text-[#E2C48D]">
              <span>ISO 9001:2015 Certified Processing</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C48D]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Stone Collections", href: "/collections" },
                { label: "Signature Projects", href: "/projects" },
                { label: "Craftsmanship & CNC", href: "/craftsmanship" },
                { label: "About Marble World", href: "/about" },
                { label: "Contact & Showroom", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[#B5AFA4] transition hover:text-[#E2C48D]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom & Contact */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C48D]">
              Flagship Gallery &amp; Stockyard
            </h3>
            <div className="space-y-3 text-sm text-[#B5AFA4]">
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{" "}
                  {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition"
                >
                  {SITE_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7D786E]">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p>Crafted for Architects, Designers &amp; Discerning Collectors.</p>
        </div>
      </div>
    </footer>
  );
}
