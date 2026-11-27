import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { MARBLE_STONES, SITE_CONFIG } from "@/data/marble-data";
import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

interface StonePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MARBLE_STONES.map((stone) => ({ slug: stone.slug }));
}

export async function generateMetadata({
  params,
}: StonePageProps): Promise<Metadata> {
  const { slug } = await params;
  const stone = MARBLE_STONES.find((s) => s.slug === slug);
  if (!stone) return {};

  return buildMetadata({
    title: `${stone.name} | ${stone.category}`,
    description: stone.description,
    path: `/collections/${stone.slug}`,
    image: stone.image,
    keywords: [stone.name, stone.category, stone.origin, stone.finish],
  });
}

export default async function StoneDetailPage({ params }: StonePageProps) {
  const { slug } = await params;
  const stone = MARBLE_STONES.find((s) => s.slug === slug);
  if (!stone) notFound();

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: stone.name,
    description: stone.description,
    image: `${SITE_CONFIG.url}${stone.image}`,
    category: stone.category,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
    countryOfOrigin: stone.origin,
  };

  return (
    <div className="pt-32 pb-24 px-6 lg:px-8">
      <JsonLd data={productSchema} />
      <div className="mx-auto max-w-6xl space-y-10">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 rounded-full gloss-surface px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#3F3E3A] hover:text-[#18181B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Collections</span>
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] gloss-surface p-2.5">
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src={stone.image}
                  alt={stone.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block rounded-full border border-[#C59B43]/35 bg-[#C59B43]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7428]">
              {stone.category}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#18181B]">
              {stone.name}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#4B4842]">
              {stone.description}
            </p>

            {/* Technical Specs */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl gloss-surface p-5 text-xs">
              <div>
                <p className="uppercase tracking-widest text-[#7A756B]">Origin</p>
                <p className="mt-1 font-medium text-[#18181B]">{stone.origin}</p>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[#7A756B]">Finish</p>
                <p className="mt-1 font-medium text-[#9A7428]">{stone.finish}</p>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[#7A756B]">Thickness</p>
                <p className="mt-1 font-mono text-[#18181B]">{stone.thickness}</p>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[#7A756B]">Slab Size</p>
                <p className="mt-1 font-mono text-[#18181B]">{stone.slabSize}</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7428]">
                Ideal Applications
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#3F3E3A]">
                {stone.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#C59B43] shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full gloss-btn-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-wider"
              >
                <span>Reserve This Lot</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
