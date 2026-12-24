import { createFileRoute } from "@tanstack/react-router";

import { RealEstateLuxuryDemo } from "@/components/demos/real-estate-luxury";

// The demo's own fonts (free Google Fonts), loaded on this page only.
const FONTS =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Jost:wght@400;500&family=Pinyon+Script&display=swap";

// /demos/real-estate/luxury: a TDM concept site, shown in the design viewer.
// Kept out of search and the sitemap, like the other style previews.
export const Route = createFileRoute("/demos/real-estate/luxury")({
  head: () => ({
    meta: [
      { title: "Luxury Real Estate Website Concept — TDM Groups" },
      {
        name: "description",
        content: "A luxury real estate website concept, designed and built by TDM Groups.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS },
    ],
  }),
  component: RealEstateLuxuryDemo,
});
