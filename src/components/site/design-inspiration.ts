// Type only: website-designs.ts imports this file for its data.
import type { WebsiteDesign } from "./website-designs";

/**
 * Live websites by other companies, shown on a sector's page as style
 * references. Each card shows only its style (e.g. "Luxury"); a click opens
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
        url: "https://sobha-privy-collection.com/",
        source: "Sobha Privy Collection",
        ...shot("luxury", 1000),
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
};

export function styleReferencesFor(sectorSlug: string): StyleReferenceSet | undefined {
  return styleReferences[sectorSlug];
}

/** A reference in the shape the full-screen viewer takes. */
export const referenceAsDesign = (reference: StyleReference): WebsiteDesign => ({
  slug: reference.slug,
  name: reference.label,
  style: "Style reference",
  previewUrl: reference.url,
  screenshot: reference.screenshot,
  width: reference.width,
  height: reference.height,
});
