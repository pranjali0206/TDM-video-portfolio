import {
  Building2,
  Car,
  Dumbbell,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Shirt,
  Store,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

import { referenceAsDesign, styleReferencesFor } from "./design-inspiration";

/*
 * The website designs we offer, by sector. This one list drives the sector
 * cards at the top of /websites, every /websites/<sector> page, their SEO and
 * the sitemap.
 *
 * Adding a design: put a compressed screenshot of the finished site (the top
 * of the page, ~800px wide WebP) in /public/website-designs/ and add an entry
 * to that sector's `designs`.
 * A sector's page goes live (and joins the sitemap) as soon as it has one,
 * or as soon as it has style references (design-inspiration.ts).
 * Only list demos we built ourselves — never another company's website.
 */

export type WebsiteDesign = {
  /** Unique within its sector; picks the design in ?design=<slug>. */
  slug: string;
  /** Shown on the card and prefilled in the WhatsApp message. */
  name: string;
  /** One short line about the look, e.g. "Bold and minimal, dark theme". */
  style: string;
  /**
   * The finished site. Its sector page shows it live in a framed preview (the
   * site must allow being framed); the cards only ever show the screenshot.
   */
  previewUrl: string;
  /** Compressed full-page screenshot in /public, e.g. "/website-designs/real-estate-1.webp". */
  screenshot: string;
  /** The screenshot's pixel size, so it reserves its space before it loads. */
  width: number;
  height: number;
};

/** A sector card's own colours and pattern, built from the palette in styles.css. */
export type SectorArt = {
  bg: string;
  fg: string;
  /** CSS background-image for the pattern (drawn in `fg` at low strength). */
  pattern: string;
  /** Size of one pattern tile. */
  tile: string;
};

export type WebsiteSector = {
  slug: string;
  title: string;
  text: string;
  icon: LucideIcon;
  art: SectorArt;
  designs: WebsiteDesign[];
};

// Each pattern is drawn in --pattern, a faint mix of the card's text colour.
const P = "var(--pattern)";

export const websiteSectors: WebsiteSector[] = [
  {
    slug: "real-estate",
    title: "Real estate & construction",
    text: "Project showcases, virtual tours and lead pages that fill site visits.",
    icon: Building2,
    art: {
      bg: "var(--deep-teal)",
      fg: "var(--ivory)",
      // A skyline of towers.
      pattern: `linear-gradient(90deg, ${P} 0 18px, transparent 18px 30px, ${P} 30px 44px, transparent 44px 60px)`,
      tile: "60px 100%",
    },
    designs: [],
  },
  {
    slug: "healthcare",
    title: "Healthcare & clinics",
    text: "Doctor profiles, services and online appointment booking.",
    icon: HeartPulse,
    art: {
      bg: "var(--aqua)",
      fg: "var(--ink)",
      // Small plus signs.
      pattern: `linear-gradient(90deg, transparent 15px, ${P} 15px 19px, transparent 19px), linear-gradient(transparent 15px, ${P} 15px 19px, transparent 19px)`,
      tile: "34px 34px",
    },
    designs: [],
  },
  {
    slug: "education",
    title: "Education & coaching",
    text: "Course pages, admissions enquiries and student portals.",
    icon: GraduationCap,
    art: {
      bg: "var(--teal)",
      fg: "var(--ink)",
      // Ruled notebook lines.
      pattern: `repeating-linear-gradient(0deg, ${P} 0 2px, transparent 2px 22px)`,
      tile: "100% 22px",
    },
    designs: [],
  },
  {
    slug: "hospitality",
    title: "Hospitality & restaurants",
    text: "Menus, galleries and direct bookings without commission.",
    icon: Hotel,
    art: {
      bg: "var(--glow)",
      fg: "var(--ink)",
      // Polka dots.
      pattern: `radial-gradient(circle, ${P} 3px, transparent 3.5px)`,
      tile: "24px 24px",
    },
    designs: [],
  },
  {
    slug: "fashion",
    title: "Fashion & lifestyle",
    text: "Visual-first stores and lookbooks that turn browsers into buyers.",
    icon: Shirt,
    art: {
      bg: "var(--peach)",
      fg: "var(--ink)",
      // Diagonal pinstripes.
      pattern: `repeating-linear-gradient(45deg, ${P} 0 3px, transparent 3px 18px)`,
      tile: "auto",
    },
    designs: [],
  },
  {
    slug: "retail",
    title: "Retail & D2C brands",
    text: "E-commerce stores with smooth checkout and repeat-purchase journeys.",
    icon: Store,
    art: {
      bg: "var(--ink)",
      fg: "var(--ivory)",
      // A checkerboard of shelves.
      pattern: `conic-gradient(${P} 25%, transparent 0 50%, ${P} 0 75%, transparent 0)`,
      tile: "44px 44px",
    },
    designs: [],
  },
  {
    slug: "fitness",
    title: "Fitness & wellness",
    text: "Membership sign-ups, class schedules and trial bookings.",
    icon: Dumbbell,
    art: {
      bg: "var(--night)",
      fg: "var(--teal)",
      // Rings, like a pulse spreading out.
      pattern: `repeating-radial-gradient(circle at 78% 30%, ${P} 0 2px, transparent 2px 22px)`,
      tile: "auto",
    },
    designs: [],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & B2B",
    text: "Product catalogues and RFQ forms that bring in qualified buyers.",
    icon: Factory,
    art: {
      bg: "var(--mint)",
      fg: "var(--ink)",
      // A blueprint grid.
      pattern: `linear-gradient(${P} 1px, transparent 1px), linear-gradient(90deg, ${P} 1px, transparent 1px)`,
      tile: "26px 26px",
    },
    designs: [],
  },
  {
    slug: "automobile",
    title: "Automobile & dealerships",
    text: "Model showcases, test-drive bookings and service enquiries.",
    icon: Car,
    art: {
      bg: "var(--hero-teal)",
      fg: "var(--ivory)",
      // Speed lines.
      pattern: `repeating-linear-gradient(-20deg, ${P} 0 2px, transparent 2px 14px, ${P} 14px 15px, transparent 15px 34px)`,
      tile: "auto",
    },
    designs: [],
  },
];

/**
 * What a sector's page shows: its style references when it has them
 * (other companies' sites, by style), otherwise our own designs.
 */
export const sectorShowcase = (sector: WebsiteSector): WebsiteDesign[] => {
  const references = styleReferencesFor(sector.slug);
  return references ? references.references.map(referenceAsDesign) : sector.designs;
};

/** The picture on a sector's card: our first design, else its chosen reference. */
export const sectorCover = (sector: WebsiteSector): WebsiteDesign | undefined => {
  const references = styleReferencesFor(sector.slug);
  const cover = references?.references.find((entry) => entry.slug === references.cover);
  return sector.designs[0] ?? (cover && referenceAsDesign(cover));
};

/** Sectors with something to show: only these have a page. */
export const publishedSectors = websiteSectors.filter(
  (sector) => sectorShowcase(sector).length > 0,
);

export const publishedSector = (slug: string) =>
  publishedSectors.find((sector) => sector.slug === slug);

export const sectorPath = (slug: string) => `/websites/${slug}`;

/** One design's full-screen preview page. */
export const designPath = (sectorSlug: string, designSlug: string) =>
  `/websites/${sectorSlug}/${designSlug}`;

/** A published sector and one of its designs, if both exist. */
export function publishedDesign(sectorSlug: string, designSlug: string) {
  const sector = publishedSector(sectorSlug);
  const design = sector?.designs.find((entry) => entry.slug === designSlug);
  return sector && design ? { sector, design } : undefined;
}

/** A published sector and one of its style references, as a design. */
export function publishedReference(sectorSlug: string, slug: string) {
  const sector = publishedSector(sectorSlug);
  const reference = styleReferencesFor(sectorSlug)?.references.find((entry) => entry.slug === slug);
  return sector && reference ? { sector, design: referenceAsDesign(reference) } : undefined;
}

/**
 * Cards on a sector page. Until a sector has this many designs, the rest of
 * the cards say "Design coming soon" (they shrink as real designs are added).
 */
export const DESIGN_SLOTS = 10;

/** WhatsApp link with the design's name typed in. */
export const designWhatsappLink = (
  whatsapp: string,
  sector: WebsiteSector,
  design: WebsiteDesign,
) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Hi TDM, I want this website design: ${design.name} (${sector.title}).`,
  )}`;

/** What the enquiry form's "Which design did you like?" field is prefilled with. */
export const sectorEnquiryText = (sector: WebsiteSector) => `${sector.title} website`;

/** The card's colours and pattern, as CSS custom properties for the visual. */
export const artStyle = (sector: WebsiteSector): CSSProperties =>
  ({
    "--pattern": `color-mix(in oklab, ${sector.art.fg} 16%, transparent)`,
    backgroundColor: sector.art.bg,
    backgroundImage: sector.art.pattern,
    backgroundSize: sector.art.tile,
    color: sector.art.fg,
  }) as CSSProperties;

/** The frame every website card shares, sector or design. */
export const cardClass =
  "group flex h-full flex-col overflow-hidden rounded-none border border-ink/10 bg-white text-ink shadow-[0_24px_50px_-36px_rgba(0,40,40,0.5)] transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(0,40,40,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-teal";
