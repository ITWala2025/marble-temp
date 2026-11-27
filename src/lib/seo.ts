import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/marble-data";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-marble.jpg",
}: PageMetadataOptions): Metadata {
  const url = `${SITE_CONFIG.url}${path}`;
  return {
    title,
    description,
    keywords: [
      "Marble World",
      "Italian Marble",
      "Luxury Natural Stone",
      "Calacatta Gold",
      "Statuario Marble",
      "Bookmatched Marble Slabs",
      "Architectural Stone Supplier",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [image],
    },
  };
}
