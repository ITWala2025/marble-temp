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
          {/* Subtle Readability Scrim & Soft Transition to Marble White Canvas */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0E11]/68 via-[#0D0E11]/28 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F5F2EB] to-transparent" />
          {/* Animated Specular Mirror-Sheen Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.16] to-transparent animate-sheen"
          />
        </div>

        {/* Hero Foreground Content (Pure 2-Row Headline & Polished Shine CTAs) */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="max-w-5xl space-y-7">
            <div className="animate-hero-up delay-100 inline-flex items-center gap-2.5 rounded-full gloss-surface-dark px-4 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-[#F5DFB0]">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
              <span>Quarried in Italy &amp; Spain · Mirror-Gloss Atelier</span>
            </div>

            <h1 className="animate-hero-up delay-200 font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
              <span className="block">Sculpted by Earth.</span>
              <span className="block">
                Polished to{" "}
                <span className="hero-gold-gradient italic font-medium">
                  Mirror Perfection.
                </span>
              </span>
            </h1>

            <p className="animate-hero-up delay-300 max-w-xl text-base sm:text-lg leading-relaxed text-[#F3EFE6] drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]">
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
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/65 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]"
                />
                <span className="relative z-10">Explore Stone Vault</span>
                <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/projects"
                className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full gloss-surface-dark px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#E2C48D]/75 hover:bg-black/60 hover:shadow-[0_0_28px_rgba(212,175,55,0.28)]"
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
      <section className="relative py-20 sm:py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7428]">
                Curated Stone Vault
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#18181B]">
                Iconic Mirror-Polished Slabs
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 rounded-full gloss-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#18181B] transition hover:border-[#C59B43]/60"
            >
              <span>View All Collections</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7428]" />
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-[#111216]/75 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#F5DFB0]">
                      {stone.category}
                    </span>
                  </div>
                  <span className="absolute bottom-3.5 right-3.5 rounded-full bg-white/85 backdrop-blur-md border border-white px-3 py-1 font-mono text-[11px] font-medium text-[#18181B]">
                    {stone.slabSize}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4 px-1">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B] group-hover:text-[#9A7428] transition">
                      {stone.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#6E6A61]">
                      {stone.origin} · {stone.finish}
                    </p>
                    <p className="text-sm text-[#4B4842] line-clamp-2 pt-1">
                      {stone.description}
                    </p>
                  </div>
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#18181B]/15 bg-white text-[#9A7428] transition group-hover:bg-[#C59B43] group-hover:text-white group-hover:border-transparent">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ARCHITECTURAL SHOWROOM SPOTLIGHT ==================== */}
      <section className="relative py-16 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] gloss-surface overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[340px] lg:min-h-[460px] lg:col-span-7">
              <Image
                src="/images/hero-marble.jpg"
                alt={heroProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center space-y-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C59B43]/35 bg-[#C59B43]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7428]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Bookmatched Architecture</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B] leading-tight">
                {heroProject.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#4B4842]">
                {heroProject.summary}
              </p>
              <div className="grid grid-cols-2 gap-4 border-y border-[#18181B]/10 py-4 text-xs">
                <div>
                  <p className="uppercase tracking-widest text-[#7A756B]">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-[#18181B]">
                    {heroProject.location}
                  </p>
                </div>
                <div>
                  <p className="uppercase tracking-widest text-[#7A756B]">
                    Surface Area
                  </p>
                  <p className="mt-1 font-medium text-[#9A7428]">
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
      <section className="py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7428]">
              The Marble World Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#18181B]">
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
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C59B43]/15 border border-[#C59B43]/30 text-[#9A7428]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-medium text-[#9A7428]">
                      {service.metric}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#18181B]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B4842]">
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
        <div className="mx-auto max-w-5xl rounded-[2.25rem] bg-[#141519] text-[#F7F4EE] p-10 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-[0_30px_70px_-15px_rgba(24,24,27,0.28)] border border-white/15">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-[#D4AF37]/25 blur-3xl"
          />
          <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.25em] text-[#E2C48D]">
            Private Concierge Viewing
          </p>
          <h2 className="relative z-10 font-serif text-3xl sm:text-5xl font-semibold text-white">
            Select Your Exact Slabs in Person
          </h2>
          <p className="relative z-10 mx-auto max-w-xl text-sm sm:text-base text-[#C8C2B6]">
            Walk our climate-controlled gallery with our stone specialists to
            inspect full-height bookmatched bundles under architectural lighting.
          </p>
          <div className="relative z-10 pt-2">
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
