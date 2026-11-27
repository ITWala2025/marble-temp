import { MARBLE_STONES } from "@/data/marble-data";
import { buildMetadata } from "@/lib/seo";
import CollectionsGrid from "@/components/CollectionsGrid";

export const metadata = buildMetadata({
  title: "Stone Collections | Italian Marble & Exotic Quartzite",
  description:
    "Browse Marble World's curated vault of mirror-polished Italian marble, Calacatta Gold, Nero Marquina, Statuario Venato, and exotic quartzites.",
  path: "/collections",
  keywords: [
    "Marble Collections",
    "Italian Marble Catalog",
    "Exotic Quartzite Slabs",
    "Onyx Marble",
  ],
});

export default function CollectionsPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            The Stone Vault
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#F7F4EE]">
            Mirror-Polished{" "}
            <span className="gold-text-gradient italic">Natural Stones</span>
          </h1>
          <p className="text-base text-[#BDB7AB] leading-relaxed">
            Every slab in our gallery is hand-selected at European and global
            quarries, resin-treated, and diamond-polished to an architectural
            mirror sheen.
          </p>
        </header>

        <CollectionsGrid stones={MARBLE_STONES} />
      </div>
    </div>
  );
}
