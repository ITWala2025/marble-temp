import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Compass,
  Layers,
  Gem,
} from "lucide-react";
import {
  MARBLE_STONES,
  CRAFTSMANSHIP_SERVICES,
  PROJECTS,
} from "@/data/marble-data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Luxury Italian Marble & Architectural Natural Stones",
  description:
    "Marble World curates 200+ mirror-polished Italian marble, Calacatta Gold, Statuario, Nero Marquina, and exotic quartzite slabs with precision CNC fabrication.",
  path: "/",
  keywords: [
    "Italian Marble Showroom",
    "Calacatta Gold Slabs",
    "Mirror Polished Marble",
    "Bookmatched Marble",
  ],
});

export default function HomePage() {
  const featuredStones = MARBLE_STONES.filter((s) => s.featured);
  const heroProject = PROJECTS[0];

  return (
    <div className="flex flex-col">
      {/* ==================== STUNNING GLOSSY HERO SECTION ==================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
        {/* Full-Bleed Bright, Wide & Welcoming Glossy Marble Showroom Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/showroom-project.jpg"
            alt="Wide sunlit luxury marble architectural foyer at Marble World"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-105 contrast-[1.03]"
          />
          {/* Subtle Left Readability Scrim & Soft Bottom Transition (Keeps Image Bright & Wide) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/65 via-[#070709]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070709] to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,245,220,0.18),transparent_60%)]" />
          {/* Animated Specular Mirror-Sheen Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-sheen"
          />
        </div>

        {/* Hero Foreground Content (Pure Typography & Polished Shine CTAs) */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-7">
            <div className="animate-hero-up delay-100 inline-flex items-center gap-2.5 rounded-full gloss-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-[#E2C48D]">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
              <span>Quarried in Italy &amp; Spain · Mirror-Gloss Atelier</span>
            </div>

            <h1 className="animate-hero-up delay-200 font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[5.75rem] font-semibold leading-[1.01] tracking-tight text-[#F7F4EE] drop-shadow-[0_12px_36px_rgba(0,0,0,0.75)]">
              Sculpted by Earth. <br />
              Polished to{" "}
              <span className="gold-text-gradient italic font-medium">
                Mirror Perfection.
              </span>
            </h1>

            <p className="animate-hero-up delay-300 max-w-xl text-base sm:text-lg leading-relaxed text-[#E3DDD2] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]">
              Discover over 200+ rare varieties of imported Italian marble,
              translucent onyx, and exotic quartzites. Curated in monumental
              bookmatched slabs for visionary architects and bespoke residences.
            </p>

            <div className="animate-hero-up delay-400 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/collections"
                className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full gloss-btn-gold px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]"
                />
                <span className="relative z-10">Explore Stone Vault</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/projects"
                className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full gloss-surface px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#F7F4EE] transition-all duration-300 hover:border-[#E2C48D]/65 hover:bg-white/10 hover:shadow-[0_0_28px_rgba(212,175,55,0.28)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]"
                />
                <span className="relative z-10">Signature Projects</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 text-[#E2C48D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SIGNATURE COLLECTIONS SHOWCASE ==================== */}
      <section className="relative py-24 sm:py-28 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
                Curated Stone Vault
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F7F4EE]">
                Iconic Mirror-Polished Slabs
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 rounded-full gloss-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#E2C48D] transition hover:border-[#E2C48D]/50"
            >
              <span>View All Collections</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredStones.map((stone) => (
              <Link
                key={stone.slug}
                href={`/collections/${stone.slug}`}
                className="group gloss-card rounded-3xl p-4 sm:p-5 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={stone.image}
                    alt={`${stone.name} - ${stone.finish} from ${stone.origin}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090D]/80 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#E2C48D]">
                      {stone.category}
                    </span>
                  </div>
                  <span className="absolute bottom-3.5 right-3.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 font-mono text-[11px] text-[#F7F4EE]">
                    {stone.slabSize}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4 px-1">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F7F4EE] group-hover:text-[#E2C48D] transition">
                      {stone.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#9E988C]">
                      {stone.origin} · {stone.finish}
                    </p>
                    <p className="text-sm text-[#B8B2A6] line-clamp-2 pt-1">
                      {stone.description}
                    </p>
                  </div>
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#E2C48D] transition group-hover:bg-[#D4AF37] group-hover:text-[#09090D]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ARCHITECTURAL SHOWROOM SPOTLIGHT ==================== */}
      <section className="relative py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] gloss-surface overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[340px] lg:min-h-[480px] lg:col-span-7">
              <Image
                src={heroProject.image}
                alt={heroProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0B0B0F]/80 hidden lg:block" />
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center space-y-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2C48D]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Bookmatched Architecture</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F7F4EE] leading-tight">
                {heroProject.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#BDB7AB]">
                {heroProject.summary}
              </p>
              <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-xs">
                <div>
                  <p className="uppercase tracking-widest text-[#8E897E]">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-[#F7F4EE]">
                    {heroProject.location}
                  </p>
                </div>
                <div>
                  <p className="uppercase tracking-widest text-[#8E897E]">
                    Surface Area
                  </p>
                  <p className="mt-1 font-medium text-[#E2C48D]">
                    {heroProject.areaSqFt}
                  </p>
                </div>
              </div>
              <Link
                href="/projects"
                className="inline-flex w-fit items-center gap-2 rounded-full gloss-btn-gold px-6 py-3 text-xs font-semibold uppercase tracking-wider"
              >
                <span>Explore Portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CRAFTSMANSHIP PILLARS ==================== */}
      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              The Marble World Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F7F4EE]">
              Precision From Quarry to Installation
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFTSMANSHIP_SERVICES.map((service, idx) => {
              const icons = [Compass, Layers, Gem, ShieldCheck];
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={service.title}
                  className="gloss-card rounded-3xl p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E2C48D]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#D4AF37]">
                      {service.metric}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#F7F4EE]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A9A397]">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== PRIVATE SHOWROOM CTA ==================== */}
      <section className="pb-24 px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2.25rem] gloss-surface p-10 sm:p-14 text-center space-y-6 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-[#D4AF37]/20 blur-3xl"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E2C48D]">
            Private Concierge Viewing
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F7F4EE]">
            Select Your Exact Slabs in Person
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#BEB8AC]">
            Walk our climate-controlled gallery with our stone specialists to
            inspect full-height bookmatched bundles under architectural lighting.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full gloss-btn-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              <span>Book Private Appointment</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
