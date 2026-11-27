import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/marble-data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Marble World | Architectural Italian Marble & Luxury Natural Stones",
    template: "%s | Marble World",
  },
  description:
    "Discover 200+ mirror-polished Italian marble, Calacatta Gold, Statuario, Nero Marquina, and exotic quartzite slabs at Marble World. Precision CNC fabrication and pan-India delivery.",
  keywords: [
    "Marble World",
    "Italian Marble Supplier",
    "Calacatta Gold Marble",
    "Statuario Venato",
    "Nero Marquina",
    "Luxury Natural Stone",
    "Bookmatched Marble Slabs",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Marble World | Architectural Italian Marble & Luxury Natural Stones",
    description:
      "Mirror-polished Italian marble, exotic quartzites, and bookmatched architectural slabs curated for landmark residences and hospitality spaces.",
    images: [
      {
        url: "/images/hero-marble.jpg",
        width: 1200,
        height: 630,
        alt: "Marble World Luxury Bookmatched Marble Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marble World | Architectural Italian Marble & Luxury Natural Stones",
    description:
      "Mirror-polished Italian marble, exotic quartzites, and bookmatched architectural slabs.",
    images: ["/images/hero-marble.jpg"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.tagline,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  image: `${SITE_CONFIG.url}/images/hero-marble.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: SITE_CONFIG.address.country,
  },
  openingHours: "Mo-Sa 09:30-19:30",
  priceRange: "$$$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F2EB] text-[#18181B] selection:bg-[#D4AF37]/30 selection:text-[#111216]">
        <JsonLd data={organizationSchema} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
