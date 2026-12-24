import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { StyleReference } from "./design-inspiration";
import { cardClass, type WebsiteSector } from "./website-designs";

/**
 * One style reference, like our own design cards: its screenshot (scrolling
 * through on hover) and its style. Opens the site full screen.
 */
export function ReferenceCard({
  sector,
  reference,
}: {
  sector: WebsiteSector;
  reference: StyleReference;
}) {
  return (
    <Link
      to="/websites/$sector/$design"
      params={{ sector: sector.slug, design: reference.slug }}
      aria-label={`${reference.label} style: view the website full screen`}
      className={cardClass}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-chip">
        <img
          src={reference.screenshot}
          alt=""
          width={reference.width}
          height={reference.height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top ease-linear motion-safe:transition-[object-position] motion-safe:duration-[6s] motion-safe:group-hover:object-bottom"
        />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-ink/10 px-5 py-4 md:px-6">
        <h2 className="font-display text-lg font-bold leading-tight md:text-xl">
          {reference.label}
        </h2>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
          View design
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
