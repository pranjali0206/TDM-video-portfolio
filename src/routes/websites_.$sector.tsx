import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteShell } from "@/components/site/site-shell";
import { SectorDesignsPage } from "@/components/site/website-sector-page";
import { publishedSector } from "@/components/site/website-designs";
import { sectorSeoHead } from "@/lib/seo";

// /websites/<sector>: one sector's website designs as cards. Only sectors with
// at least one finished design exist; any other sector answers 404.
export const Route = createFileRoute("/websites_/$sector")({
  loader: ({ params }) => {
    const sector = publishedSector(params.sector);
    if (!sector) throw notFound();
    return { slug: sector.slug };
  },
  head: ({ loaderData }) => {
    const sector = loaderData && publishedSector(loaderData.slug);
    return sector ? sectorSeoHead(sector) : {};
  },
  component: SectorDesigns,
});

function SectorDesigns() {
  const { slug } = Route.useLoaderData();
  const sector = publishedSector(slug);
  if (!sector) return null;
  return (
    <SiteShell>
      <SectorDesignsPage sector={sector} />
    </SiteShell>
  );
}
