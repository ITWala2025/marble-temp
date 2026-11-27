"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MarbleStone } from "@/data/marble-data";

const CATEGORIES = [
  "All",
  "Italian Marble",
  "Exotic Quartzite",
  "Onyx & Translucent",
  "Architectural Granite",
] as const;

export default function CollectionsGrid({ stones }: { stones: MarbleStone[] }) {
  const [selected, setSelected] = useState<string>("All");

  const filtered =
    selected === "All"
      ? stones
      : stones.filter((stone) => stone.category === selected);

  return (
    <div className="space-y-10">
      {/* Glossy Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                active
                  ? "gloss-btn-gold"
                  : "gloss-surface text-[#18181B] hover:border-[#C59B43]/60 hover:text-[#8A651D]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Stone Cards Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((stone) => (
          <Link
            key={stone.slug}
            href={`/collections/${stone.slug}`}
            className="group gloss-card rounded-3xl p-4 flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src={stone.image}
                alt={`${stone.name} - ${stone.finish}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-[#111216]/75 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#F5DFB0]">
                {stone.category}
              </span>
              <span className="absolute bottom-3 right-3 rounded-full bg-white/85 backdrop-blur-md border border-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#18181B]">
                {stone.thickness}
              </span>
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between space-y-3 px-1">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#18181B] group-hover:text-[#8A651D] transition">
                  {stone.name}
                </h2>
                <p className="mt-0.5 text-xs uppercase tracking-wider text-[#57534A]">
                  {stone.origin} · {stone.finish}
                </p>
                <p className="mt-2 text-sm text-[#3F3E3A] line-clamp-2">
                  {stone.description}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#18181B]/10 pt-3 text-xs text-[#8A651D]">
                <span className="font-mono font-medium">{stone.slabSize}</span>
                <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider">
                  Inspect Slab <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
