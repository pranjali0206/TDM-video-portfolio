import { createFileRoute } from "@tanstack/react-router";

import { SiteShell } from "@/components/site/site-shell";
import { WebsitesPage } from "@/components/site/work-pages";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/websites")({
  // ?design=<name> prefills "Which design did you like?" in the enquiry form.
  validateSearch: (search: Record<string, unknown>): { design?: string } =>
    typeof search["design"] === "string" ? { design: search["design"] } : {},
  head: () => seoHead("/websites"),
  component: Websites,
});

function Websites() {
  return (
    <SiteShell>
      <WebsitesPage />
    </SiteShell>
  );
}
