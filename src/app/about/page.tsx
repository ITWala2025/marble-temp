import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Marble World | Heritage & Quarry Partnerships",
  description:
    "Discover the story behind Marble World — direct partnerships with quarries in Carrara, Verona, and Spain, serving architects and luxury homeowners.",
  path: "/about",
  keywords: [
    "About Marble World",
    "Italian Marble Importer",
    "Luxury Stone Gallery",
  ],
});

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7428]">
              Our Heritage
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#18181B] leading-tight">
              Two Decades of{" "}
              <span className="gold-text-gradient italic">Stone Mastery</span>
            </h1>
            <p className="text-base leading-relaxed text-[#3F3E3A]">
              Founded with a singular obsession for geological rarity and
              mirror-grade finishing, Marble World bridges ancient European
              quarries with contemporary Indian architecture.
            </p>
            <p className="text-base leading-relaxed text-[#57534A]">
              Our 85,000 sq. ft. climate-controlled stone gallery showcases
              full-height slabs standing vertically under calibrated daylight
              and warm architectural lighting—allowing architects, interior
              designers, and homeowners to experience every crystalline vein at
              true scale.
            </p>
            <div className="pt-2">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 rounded-full gloss-btn-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-wider"
              >
                <span>Explore Our Vault</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[2rem] gloss-surface p-2.5">
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/showroom-project.jpg"
                  alt="Marble World architectural gallery showroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              value: "85,000 sq.ft.",
              title: "Architectural Gallery",
              desc: "Indoor vertical slab display with crane-assisted viewing bays.",
            },
            {
              value: "1,400+",
              title: "Completed Residences",
              desc: "Trusted by premier architectural studios and luxury developers.",
            },
            {
              value: "100%",
              title: "Direct Quarry Sourcing",
              desc: "Zero middlemen—authentic provenance certificates with every lot.",
            },
          ].map((item) => (
            <div key={item.title} className="gloss-card rounded-3xl p-7 space-y-2">
              <p className="font-serif text-3xl sm:text-4xl font-semibold gold-text-gradient">
                {item.value}
              </p>
              <h2 className="font-serif text-xl font-semibold text-[#18181B]">
                {item.title}
              </h2>
              <p className="text-sm text-[#4B4842]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
