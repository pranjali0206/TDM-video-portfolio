// Type only: website-designs.ts imports this file for its data.
import type { WebsiteDesign } from "./website-designs";

/**
 * Live websites by other companies, shown on a sector's page as style
 * references, plus TDM's own concept pages coded in those styles (`ours`).
 * Each card shows only its style (e.g. "Luxury"); a click opens
 * the site full screen at /websites/<sector>/<slug>, the same viewer as our
 * own designs.
 *
 * The sites belong to their owners: `source` records whose site it is, for
 * us only. The section on the page says these are other companies' sites, so
 * keep them out of anything that calls them our work.
 *
 * To add or remove a reference, edit the list for its sector below and put
 * its screenshot in public/website-designs/ (WebP, 800 px wide: the top of
 * the page at 1440 px, up to 2000 px tall).
 */
export type StyleReference = {
  /** The URL part: /websites/<sector>/<slug>. */
  slug: string;
  /** The only text shown for it. */
  label: string;
  /** The live site it previews. */
  url: string;
  /** Whose site it is. Internal note: never shown on the page. */
  source: string;
  /** A concept page coded by TDM (under /demos), not another company's site. */
  ours?: boolean;
  screenshot: string;
  width: number;
  height: number;
};

export type StyleReferenceSet = {
  heading: string;
  /** The reference whose screenshot is the sector's card on /websites. */
  cover: string;
  references: readonly StyleReference[];
};

/** Screenshots are 800 px wide; a site that doesn't scroll gets one screen (500). */
const shot = (slug: string, height = 2000) => ({
  screenshot: `/website-designs/style-${slug}.webp`,
  width: 800,
  height,
});

export const styleReferences: Record<string, StyleReferenceSet> = {
  "real-estate": {
    heading: "Real estate design inspiration",
    cover: "minimal-style",
    references: [
      {
        slug: "luxury-style",
        label: "Luxury",
        // Our own concept page, coded in the style of sobha-privy-collection.com.
        url: "/demos/real-estate/luxury",
        source: "TDM Groups (concept, after Sobha Privy Collection)",
        ours: true,
        ...shot("luxury"),
      },
      {
        slug: "minimal-style",
        label: "Minimal",
        url: "https://stillform.homes/",
        source: "Still/Form",
        ...shot("minimal"),
      },
      {
        slug: "bold-style",
        label: "Bold",
        url: "https://vensaone.com/",
        source: "Vensa One",
        ...shot("bold"),
      },
      {
        slug: "interactive-3d-style",
        label: "Interactive 3D",
        url: "https://belgradearbor.rs/en",
        source: "Belgrade Arbor",
        ...shot("interactive-3d", 1000),
      },
      {
        slug: "lead-focused-style",
        label: "Lead-focused",
        url: "https://theaddressclub.framer.website/",
        source: "The Address Club (paid template)",
        ...shot("lead-focused"),
      },
      {
        slug: "cinematic-style",
        label: "Cinematic",
        url: "https://harbour-house-cinematic-property-website-v2.21st.app/",
        source: "Harbour House (paid template)",
        ...shot("cinematic"),
      },
      {
        slug: "editorial-style",
        label: "Editorial",
        url: "https://lenvalproperties.com/",
        source: "Lenval Properties",
        ...shot("editorial"),
      },
      {
        slug: "heritage-style",
        label: "Heritage",
        url: "https://orvae.undreamstudio.com/",
        source: "Orvae",
        ...shot("heritage"),
      },
      {
        slug: "playful-style",
        label: "Playful",
        url: "https://www.era-residence.com/",
        source: "ERA Residence",
        ...shot("playful"),
      },
      {
        slug: "corporate-style",
        label: "Corporate",
        url: "https://likova.space/",
        source: "Likova Space",
        ...shot("corporate", 500),
      },
      {
        slug: "organic-style",
        label: "Organic",
        url: "https://explore.ownprimland.com/",
        source: "Primland",
        ...shot("organic", 500),
      },
      {
        slug: "futuristic-style",
        label: "Futuristic",
        url: "https://hubtown.co.in/",
        source: "Hubtown (can take 30+ seconds to load)",
        ...shot("futuristic", 500),
      },
    ],
  },
  healthcare: {
    heading: "Healthcare design inspiration",
    cover: "modern-style",
    references: [
      {
        slug: "luxury-style",
        label: "Luxury",
        url: "https://dermio.framer.website/",
        source: "Dermio skin clinic (paid template)",
        ...shot("healthcare-luxury", 1000),
      },
      {
        slug: "minimal-style",
        label: "Minimal",
        url: "https://curely.framer.website/",
        source: "Curely (free template)",
        ...shot("healthcare-minimal", 1500),
      },
      {
        slug: "modern-style",
        label: "Modern",
        url: "https://mediprime.framer.website/",
        source: "MediPrime (free template)",
        ...shot("healthcare-modern"),
      },
      {
        slug: "calm-style",
        label: "Calm",
        url: "https://novadentalcare.co.uk/",
        source: "Nova Dental Care",
        ...shot("healthcare-calm"),
      },
      {
        slug: "warm-style",
        label: "Warm",
        url: "https://asktia.com/",
        source: "Tia Health women's clinic",
        ...shot("healthcare-warm"),
      },
      {
        slug: "editorial-style",
        label: "Editorial",
        url: "https://healthio-wbs.framer.website/",
        source: "Healthio women's health (free template)",
        ...shot("healthcare-editorial"),
      },
      {
        slug: "playful-style",
        label: "Playful",
        url: "https://www.thelittleroyalsdentistry.com/",
        source: "The Little Royals children's dentist",
        ...shot("healthcare-playful"),
      },
      {
        slug: "corporate-style",
        label: "Corporate",
        url: "https://wecare-healthcare.framer.website/",
        source: "WeCare hospital (paid template)",
        ...shot("healthcare-corporate"),
      },
      {
        slug: "booking-focused-style",
        label: "Booking-focused",
        url: "https://harmony-dentalcare.com/",
        source: "Harmony Dental Care",
        ...shot("healthcare-booking-focused"),
      },
      {
        slug: "natural-style",
        label: "Natural",
        url: "https://fizeo.framer.website/",
        source: "Fizeo physiotherapy (paid template)",
        ...shot("healthcare-natural"),
      },
      {
        slug: "bright-style",
        label: "Bright",
        url: "https://springfertility.com/",
        source: "Spring Fertility",
        ...shot("healthcare-bright"),
      },
      {
        slug: "classic-style",
        label: "Classic",
        url: "https://www.mississaugafootclinic.com/",
        source: "Mississauga Foot Clinic",
        ...shot("healthcare-classic"),
      },
    ],
  },
  education: {
    heading: "Education design inspiration",
    cover: "modern-style",
    references: [
      {
        slug: "premium-style",
        label: "Premium",
        url: "https://www.pulteney.sa.edu.au/",
        source: "Pulteney Grammar School",
        ...shot("education-premium"),
      },
      {
        slug: "modern-style",
        label: "Modern",
        url: "https://brightpath-wbs.framer.website/",
        source: "Bright Path coaching centre (free template)",
        ...shot("education-modern"),
      },
      {
        slug: "bold-style",
        label: "Bold",
        url: "https://motion.ac.in/",
        source: "Motion JEE and NEET coaching",
        ...shot("education-bold"),
      },
      {
        slug: "cinematic-style",
        label: "Cinematic",
        url: "https://mastersunion.org/",
        source: "Masters' Union business school",
        ...shot("education-cinematic", 1500),
      },
      {
        slug: "lead-focused-style",
        label: "Lead-focused",
        url: "https://www.learner.com/",
        source: "Learner online tutoring",
        ...shot("education-lead-focused"),
      },
      {
        slug: "results-driven-style",
        label: "Results-driven",
        url: "https://www.kraftshala.com/",
        source: "Kraftshala",
        ...shot("education-results-driven"),
      },
      {
        slug: "editorial-style",
        label: "Editorial",
        url: "https://www.uwcmahindra.org/",
        source: "UWC Mahindra boarding school",
        ...shot("education-editorial"),
      },
      {
        slug: "heritage-style",
        label: "Heritage",
        url: "https://www.bryanston.co.uk/",
        source: "Bryanston boarding school",
        ...shot("education-heritage"),
      },
      {
        slug: "playful-style",
        label: "Playful",
        url: "https://kidolia.framer.website/",
        source: "Kidolia preschool (free template)",
        ...shot("education-playful"),
      },
      {
        slug: "institutional-style",
        label: "Institutional",
        url: "https://plaksha.edu.in/",
        source: "Plaksha University",
        ...shot("education-institutional"),
      },
      {
        slug: "friendly-style",
        label: "Friendly",
        url: "https://www.littlecitymontessori.com/",
        source: "Little City Montessori",
        ...shot("education-friendly"),
      },
      {
        slug: "colourful-style",
        label: "Colourful",
        url: "https://www.eurokidsindia.com/",
        source: "EuroKids preschool",
        ...shot("education-colourful"),
      },
    ],
  },
};

export function styleReferencesFor(sectorSlug: string): StyleReferenceSet | undefined {
  return styleReferences[sectorSlug];
}

/** A reference in the shape the full-screen viewer takes. */
export const referenceAsDesign = (reference: StyleReference): WebsiteDesign => ({
  slug: reference.slug,
  name: reference.label,
  style: reference.ours ? "TDM concept design" : "Style reference",
  previewUrl: reference.url,
  screenshot: reference.screenshot,
  width: reference.width,
  height: reference.height,
});
