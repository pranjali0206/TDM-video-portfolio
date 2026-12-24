import { createFileRoute, notFound } from "@tanstack/react-router";

import { DesignPreviewPage } from "@/components/site/website-sector-page";
import { publishedDesign, publishedReference } from "@/components/site/website-designs";
import { designSeoHead, referenceSeoHead } from "@/lib/seo";

/** One of our designs, or else a style reference (another company's site). */
const lookup = (sector: string, design: string) => {
  const ours = publishedDesign(sector, design);
  if (ours) return { ...ours, reference: false };
  const reference = publishedReference(sector, design);
  return reference && { ...reference, reference: true };
};

// /websites/<sector>/<design>: one design, live and full screen.
export const Route = createFileRoute("/websites_/$sector_/$design")({
  loader: ({ params }) => {
    const found = lookup(params.sector, params.design);
    if (!found) throw notFound();
    return { sector: found.sector.slug, design: found.design.slug };
  },
  head: ({ loaderData }) => {
    const found = loaderData && lookup(loaderData.sector, loaderData.design);
    if (!found) return {};
    return found.reference
      ? referenceSeoHead(found.sector, found.design)
      : designSeoHead(found.sector, found.design);
  },
  component: DesignPreview,
});

function DesignPreview() {
  const { sector, design } = Route.useLoaderData();
  const found = lookup(sector, design);
  if (!found) return null;
  // Full screen, like a theme store's demo: no site nav, footer or mascot.
  return <DesignPreviewPage sector={found.sector} design={found.design} />;
}
