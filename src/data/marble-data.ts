export interface MarbleStone {
  slug: string;
  name: string;
  category: "Italian Marble" | "Exotic Quartzite" | "Onyx & Translucent" | "Architectural Granite";
  origin: string;
  finish: string;
  thickness: string;
  slabSize: string;
  image: string;
  accentColor: string;
  description: string;
  applications: string[];
  featured?: boolean;
}

export interface ProjectCase {
  id: string;
  title: string;
  location: string;
  category: "Private Residence" | "Luxury Hospitality" | "Commercial Flagship";
  stoneUsed: string;
  areaSqFt: string;
  image: string;
  summary: string;
}

export const SITE_CONFIG = {
  name: "Marble World",
  tagline: "Architectural Natural Stones & Imported Italian Marble",
  url: "https://www.marbleworld.example.com",
  phone: "+91 98200 45678",
  whatsappNumber: "919820045678",
  email: "concierge@marbleworld.in",
  address: {
    street: "Plot 42, Stone & Design District, Jigani Industrial Area",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560105",
    country: "IN",
  },
  hours: "Mon – Sat: 9:30 AM – 7:30 PM | Sun: By Appointment",
};

export const MARBLE_STONES: MarbleStone[] = [
  {
    slug: "calacatta-gold-imperiale",
    name: "Calacatta Gold Imperiale",
    category: "Italian Marble",
    origin: "Carrara, Italy",
    finish: "Mirror High-Gloss",
    thickness: "18mm / 20mm",
    slabSize: "320 × 190 cm",
    image: "/images/calacatta-gold.jpg",
    accentColor: "#D4AF37",
    description:
      "Quarried from the Apuan Alps in Carrara, Calacatta Gold Imperiale pairs a luminous alabaster canvas with sweeping amber-gold and warm dove-grey veining. Ideal for bookmatched feature walls and monolithic kitchen islands.",
    applications: ["Bookmatched Feature Walls", "Kitchen Islands", "Master Bath Suites", "Grand Foyers"],
    featured: true,
  },
  {
    slug: "nero-marquina-absolut",
    name: "Nero Marquina Absolut",
    category: "Italian Marble",
    origin: "Markina-Xemein, Spain",
    finish: "Wet-Look Mirror Polish",
    thickness: "18mm / 20mm",
    slabSize: "305 × 185 cm",
    image: "/images/nero-marquina.jpg",
    accentColor: "#E5E7EB",
    description:
      "Deep obsidian calcite stone dramatically fractured by crisp, electric white mineral veins. Honed and resin-polished to a liquid-glass sheen that commands attention in contemporary residences and boutique lobbies.",
    applications: ["Executive Lobbies", "Fireplace Surrounds", "Powder Rooms", "Bar Counters"],
    featured: true,
  },
  {
    slug: "emerald-verde-alpi",
    name: "Emerald Verde Alpi",
    category: "Exotic Quartzite",
    origin: "Aosta Valley, Italy",
    finish: "High-Gloss Architectural Polish",
    thickness: "20mm",
    slabSize: "310 × 180 cm",
    image: "/images/emerald-quartzite.jpg",
    accentColor: "#2E8B57",
    description:
      "A rare serpentine-rich natural stone prized for its deep forest-emerald depth, interlaced with ivory and champagne-gold calcite fissures. Engineered by nature for statement interiors.",
    applications: ["Signature Lounges", "Hotel Reception Desks", "Luxury Vanities", "Bespoke Furniture"],
    featured: true,
  },
  {
    slug: "statuario-venato-oro",
    name: "Statuario Venato Oro",
    category: "Italian Marble",
    origin: "Carrara, Italy",
    finish: "Mirror High-Gloss",
    thickness: "18mm / 20mm",
    slabSize: "325 × 195 cm",
    image: "/images/statuario-venato.jpg",
    accentColor: "#94A3B8",
    description:
      "Renowned as the pinnacle of Italian statuary marble, featuring a crystalline snow-white ground and sculptural silver-grey veins with exceptional light reflectance.",
    applications: ["Penthouse Flooring", "Gallery Walls", "Sculptural Staircases", "Spa Sanctuaries"],
    featured: true,
  },
  {
    slug: "obsidian-gold-monolith",
    name: "Obsidian Gold Monolith",
    category: "Onyx & Translucent",
    origin: "Verona & Anatolia",
    finish: "Diamond Mirror Polish",
    thickness: "20mm",
    slabSize: "295 × 175 cm",
    image: "/images/hero-marble.jpg",
    accentColor: "#C9A86A",
    description:
      "Dramatic dark-veined architectural marble slabs selected for seamless four-way bookmatching. Creates a mirror-reflective gallery backdrop under warm recessed cove lighting.",
    applications: ["Double-Height Foyers", "Backlit Feature Panels", "Penthouse Living", "Private Clubs"],
    featured: false,
  },
  {
    slug: "imperial-travertine-reserve",
    name: "Imperial Travertine Reserve",
    category: "Architectural Granite",
    origin: "Tivoli, Italy",
    finish: "Resin-Filled High-Gloss",
    thickness: "20mm / 30mm",
    slabSize: "300 × 180 cm",
    image: "/images/showroom-project.jpg",
    accentColor: "#B89768",
    description:
      "Vein-cut Roman travertine vacuum-filled with crystal resin and diamond-polished for a sleek, pore-free glossy finish that marries timeless warmth with modern durability.",
    applications: ["Villa Courtyards", "Seamless Flooring", "Facade Cladding", "Atrium Columns"],
    featured: false,
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: "skyline-penthouse-bengaluru",
    title: "The Aurelia Penthouse",
    location: "Lavelle Road, Bengaluru",
    category: "Private Residence",
    stoneUsed: "Calacatta Gold Imperiale & Nero Marquina",
    areaSqFt: "14,500 sq. ft.",
    image: "/images/showroom-project.jpg",
    summary:
      "Full-residence stone curation featuring a 22-foot bookmatched Calacatta Gold double-height foyer, seamless mitered staircase, and mirror-polished Nero Marquina powder suites.",
  },
  {
    id: "verona-atrium-hotel",
    title: "Grand Verona Boutique Hotel",
    location: "Bandra West, Mumbai",
    category: "Luxury Hospitality",
    stoneUsed: "Emerald Verde Alpi & Statuario Venato",
    areaSqFt: "28,000 sq. ft.",
    image: "/images/hero-marble.jpg",
    summary:
      "Monumental reception monoliths crafted from Emerald Verde Alpi paired with continuous Statuario Venato lobby flooring engineered for high-traffic mirror retention.",
  },
  {
    id: "solitaire-flagship-gallery",
    title: "Solitaire Horology Flagship",
    location: "Jubilee Hills, Hyderabad",
    category: "Commercial Flagship",
    stoneUsed: "Nero Marquina Absolut & Obsidian Gold",
    areaSqFt: "6,200 sq. ft.",
    image: "/images/nero-marquina.jpg",
    summary:
      "Precision CNC-cut display plinths and high-gloss wall cladding designed to amplify ambient jewelry lighting across every facet.",
  },
];

export const CRAFTSMANSHIP_SERVICES = [
  {
    title: "Quarry-Direct Block Selection",
    metric: "18+ Countries",
    description:
      "Our master stone geologists hand-inspect blocks at quarries across Italy, Spain, Turkey, and Brazil before gang-sawing into matched bundles.",
  },
  {
    title: "5-Axis CNC & Waterjet Precision",
    metric: "±0.2mm Tolerance",
    description:
      "Robotic bridge saws and high-pressure waterjet cutters execute seamless mitered edges, intricate medallions, and zero-lippage bookmatching.",
  },
  {
    title: "Multi-Stage Diamond Gloss Polishing",
    metric: "95+ Gloss Units",
    description:
      "12-head Italian resin-line polishing delivers a wet-look mirror finish sealed against staining, etching, and daily wear.",
  },
  {
    title: "White-Glove Pan-India Logistics",
    metric: "100% Insured",
    description:
      "Shock-damped A-frame steel crating and dedicated crane-assisted site delivery ensure every monumental slab arrives intact.",
  },
];
