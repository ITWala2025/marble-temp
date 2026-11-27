import Link from "next/link";
import { ArrowUpRight, Compass, Layers, Gem, ShieldCheck } from "lucide-react";
import { CRAFTSMANSHIP_SERVICES } from "@/data/marble-data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Craftsmanship & 5-Axis CNC Fabrication",
  description:
    "Learn how Marble World delivers ±0.2mm 5-axis CNC cutting, 95+ GU diamond mirror polishing, bookmatching, and insured pan-India slab logistics.",
  path: "/craftsmanship",
  keywords: [
    "Marble CNC Fabrication",
    "Bookmatched Marble Polishing",
    "Waterjet Marble Inlay",
  ],
});

export default function CraftsmanshipPage() {
  const icons = [Compass, Layers, Gem, ShieldCheck];

  return (
    <div className="pt-32 pb-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Engineering &amp; Finish
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#F7F4EE]">
            Italian Precision.{" "}
            <span className="gold-text-gradient italic">Mirror Finish.</span>
          </h1>
          <p className="text-base text-[#BDB7AB] leading-relaxed">
            Raw geological beauty demands uncompromising engineering. Our
            automated processing plant pairs multi-head resin polishing lines
            with robotic 5-axis CNC fabrication.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {CRAFTSMANSHIP_SERVICES.map((service, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={service.title}
                className="gloss-card rounded-3xl p-8 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#E2C48D]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs text-[#E2C48D]">
                    {service.metric}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F7F4EE]">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#B8B2A6]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-[2rem] gloss-surface p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#F7F4EE]">
              Bookmatching &amp; Dry-Lay Visualization
            </h2>
            <p className="text-sm sm:text-base text-[#BDB7AB]">
              Before a single slab leaves our yard, we conduct high-resolution
              digital dry-lay previews so your architectural team can approve
              every vein transition.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full gloss-btn-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-wider"
          >
            <span>Book Technical Consultation</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
