import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/data/marble-data";
import { buildMetadata } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: "Contact & Book Showroom Visit",
  description:
    "Schedule a private slab viewing at the Marble World gallery, request sample kits, or speak with our stone concierge.",
  path: "/contact",
  keywords: ["Marble World Contact", "Book Marble Showroom Visit", "Stone Concierge"],
});

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A7428]">
            Private Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#18181B]">
            Visit Our{" "}
            <span className="gold-text-gradient italic">Stone Gallery</span>
          </h1>
          <p className="text-base text-[#4B4842] leading-relaxed">
            Reserve a guided walkthrough with our stone specialists or request
            curated slab quotations for your upcoming project.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="gloss-card rounded-3xl p-7 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#18181B]">
                Flagship Gallery &amp; Stockyard
              </h2>
              <div className="space-y-4 text-sm text-[#4B4842]">
                <p className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#C59B43] shrink-0 mt-1" />
                  <span>
                    {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{" "}
                    {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#C59B43] shrink-0" />
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#18181B] transition"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#C59B43] shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-[#18181B] transition"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#C59B43] shrink-0" />
                  <span>{SITE_CONFIG.hours}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
