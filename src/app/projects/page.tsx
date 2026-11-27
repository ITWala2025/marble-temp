import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS } from "@/data/marble-data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Signature Projects | Architectural Portfolio",
  description:
    "Explore landmark luxury residences, boutique hotels, and flagship showrooms crafted with Marble World's bookmatched Italian marble slabs.",
  path: "/projects",
  keywords: [
    "Marble Interior Projects",
    "Bookmatched Marble Foyer",
    "Luxury Villa Marble",
  ],
});

export default function ProjectsPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7428]">
            Architectural Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#18181B]">
            Landmarks Clad in{" "}
            <span className="gold-text-gradient italic">Timeless Stone</span>
          </h1>
          <p className="text-base text-[#4B4842] leading-relaxed">
            From double-height penthouse foyers to five-star hospitality atriums,
            see how leading architects transform spaces with our matched bundles.
          </p>
        </header>

        <div className="space-y-10">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="gloss-card rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`relative min-h-[300px] lg:min-h-[420px] lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center space-y-5">
                <span className="inline-block w-fit rounded-full border border-[#C59B43]/35 bg-[#C59B43]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7428]">
                  {project.category}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B]">
                  {project.title}
                </h2>
                <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#6E6A61]">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B43]" />
                  <span>{project.location}</span>
                </p>
                <p className="text-sm leading-relaxed text-[#4B4842]">
                  {project.summary}
                </p>
                <div className="grid grid-cols-2 gap-4 border-t border-[#18181B]/10 pt-4 text-xs">
                  <div>
                    <p className="uppercase tracking-widest text-[#7A756B]">
                      Stone Curated
                    </p>
                    <p className="mt-1 font-medium text-[#18181B]">
                      {project.stoneUsed}
                    </p>
                  </div>
                  <div>
                    <p className="uppercase tracking-widest text-[#7A756B]">
                      Total Area
                    </p>
                    <p className="mt-1 font-mono font-medium text-[#9A7428]">
                      {project.areaSqFt}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-3xl gloss-surface p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B]">
              Planning a Bespoke Residential or Commercial Project?
            </h3>
            <p className="text-sm text-[#4B4842] mt-1">
              Request sample kits and CAD/BIM slab layouts for your studio.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full gloss-btn-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-wider"
          >
            <span>Consult Our Team</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
