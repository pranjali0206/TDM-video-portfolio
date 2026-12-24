import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Monitor,
  MessageCircle,
  Smartphone,
  Tablet,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { referenceAsDesign, styleReferencesFor } from "./design-inspiration";
import { ReferenceCard } from "./design-inspiration-showcase";
import { contactDetails } from "./service-links";
import {
  artStyle,
  cardClass,
  DESIGN_SLOTS,
  designWhatsappLink,
  sectorEnquiryText,
  sectorShowcase,
  websiteSectors,
  type WebsiteDesign,
  type WebsiteSector,
} from "./website-designs";

/* ------------------------------------------------------------------ */
/* /websites/<sector>: the sector's designs as cards                   */
/* ------------------------------------------------------------------ */

const cardArrow = (
  <ArrowRight
    aria-hidden="true"
    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
  />
);

/** A finished design: its screenshot (scrolling through on hover), name and style. */
function DesignCard({ sector, design }: { sector: WebsiteSector; design: WebsiteDesign }) {
  return (
    <Link
      to="/websites/$sector/$design"
      params={{ sector: sector.slug, design: design.slug }}
      className={cardClass}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-chip">
        <img
          src={design.screenshot}
          alt=""
          width={design.width}
          height={design.height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top ease-linear motion-safe:transition-[object-position] motion-safe:duration-[6s] motion-safe:group-hover:object-bottom"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h2 className="font-display text-lg font-bold leading-tight md:text-xl">{design.name}</h2>
        <p className="mb-5 mt-3 text-[15px] leading-relaxed text-ink/80">{design.style}</p>
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-deep-teal">
            Live demo
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
            View design
            {cardArrow}
          </span>
        </div>
      </div>
    </Link>
  );
}

/** An empty slot: the sector's own colours, and a way to ask for a design now. */
function ComingSoonCard({ sector, number }: { sector: WebsiteSector; number: number }) {
  const Icon = sector.icon;
  return (
    <Link
      to="/websites"
      search={{ design: sectorEnquiryText(sector) }}
      hash="contact"
      className={cardClass}
    >
      <div
        className="relative grid aspect-[16/10] place-items-center overflow-hidden [background-position:0_0] ease-linear motion-safe:transition-[background-position] motion-safe:duration-[8s] motion-safe:group-hover:[background-position:0_-240px]"
        style={artStyle(sector)}
      >
        <span className="grid size-16 place-items-center rounded-[1.25rem] border border-current/25 bg-current/10 md:size-20">
          <Icon aria-hidden="true" className="size-8 md:size-10" strokeWidth={1.5} />
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
          Design coming soon
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h2 className="font-display text-lg font-bold leading-tight md:text-xl">
          Design {String(number).padStart(2, "0")}
        </h2>
        <p className="mb-5 mt-3 text-[15px] leading-relaxed text-ink/80">
          A new {sector.title.toLowerCase()} design is on its way. Tell us what you need and we’ll
          design yours.
        </p>
        <div className="mt-auto flex items-center justify-end gap-4 border-t border-ink/10 pt-4">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
            Ask for a design
            {cardArrow}
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Every other sector: its designs page if it has one, otherwise the enquiry form. */
function OtherSectors({ current }: { current: WebsiteSector }) {
  const others = websiteSectors.filter((sector) => sector.slug !== current.slug);
  const chip =
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-semibold text-ink transition-colors hover:border-deep-teal hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-teal";
  return (
    <section className="border-t border-ink/10 px-5 py-16 sm:px-6 md:px-14 md:py-20 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">Other industries</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((sector) => {
            const Icon = sector.icon;
            return (
              <li key={sector.slug}>
                {sectorShowcase(sector).length > 0 ? (
                  <Link to="/websites/$sector" params={{ sector: sector.slug }} className={chip}>
                    <Icon aria-hidden="true" className="size-4" />
                    {sector.title}
                  </Link>
                ) : (
                  <Link
                    to="/websites"
                    search={{ design: sectorEnquiryText(sector) }}
                    hash="contact"
                    className={chip}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {sector.title}
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">
                      Coming soon
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/**
 * /websites/<sector>: the sector's cards, then the other sectors. A sector
 * with style references shows those (other companies' live sites, by style);
 * otherwise its own designs and "coming soon" slots.
 */
export function SectorDesignsPage({ sector }: { sector: WebsiteSector }) {
  const Icon = sector.icon;
  const empty = Math.max(0, DESIGN_SLOTS - sector.designs.length);
  const references = styleReferencesFor(sector.slug);
  return (
    <>
      <section id="top" className="px-5 pb-12 pt-24 sm:px-6 md:px-14 md:pb-16 md:pt-28 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <Link
            to="/websites"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-deep-teal transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All industries
          </Link>
          <div className="mt-2 flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-chip text-deep-teal">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <h1 className="font-display text-[1.6rem] font-bold leading-tight text-ink md:text-3xl">
              {references ? references.heading : `${sector.title} website designs`}
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/80">
            {references
              ? `${sector.text} ${
                  references.references.some((reference) => reference.ours)
                    ? "Some are live websites by other companies and some are concept sites built by TDM, grouped by style."
                    : "These are live websites by other companies, grouped by style."
                } Pick the style you like and we’ll design an original site for you in it.`
              : `${sector.text} Pick a design to see it live, full screen.`}
          </p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 md:mt-8 lg:grid-cols-3 lg:gap-6">
            {references ? (
              references.references.map((reference) => (
                <li key={reference.slug} className="min-w-0">
                  <ReferenceCard sector={sector} reference={reference} />
                </li>
              ))
            ) : (
              <>
                {sector.designs.map((design) => (
                  <li key={design.slug} className="min-w-0">
                    <DesignCard sector={sector} design={design} />
                  </li>
                ))}
                {Array.from({ length: empty }, (_, i) => (
                  <li key={`soon-${i}`} className="min-w-0">
                    <ComingSoonCard sector={sector} number={sector.designs.length + i + 1} />
                  </li>
                ))}
              </>
            )}
          </ul>
        </div>
      </section>
      <OtherSectors current={sector} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* /websites/<sector>/<design>: one design live, full screen            */
/* ------------------------------------------------------------------ */

/** The screen sizes a design can be previewed at, like a theme store's demo bar. */
const devices: { id: string; label: string; icon: LucideIcon; width: string; rotate?: boolean }[] =
  [
    { id: "desktop", label: "Desktop", icon: Monitor, width: "100%" },
    { id: "tablet", label: "Tablet", icon: Tablet, width: "1024px", rotate: true },
    { id: "portrait", label: "Tablet (Portrait)", icon: Tablet, width: "768px" },
    { id: "mobile", label: "Mobile", icon: Smartphone, width: "390px" },
  ];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const barButton = cn(
  "inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
  focusRing,
);

/** The sector's other designs, as a small menu in the preview bar. */
function OtherDesignsMenu({ sector, current }: { sector: WebsiteSector; current: WebsiteDesign }) {
  const others = sector.designs.filter((design) => design.slug !== current.slug);
  const styles = (styleReferencesFor(sector.slug)?.references ?? [])
    .map(referenceAsDesign)
    .filter((design) => design.slug !== current.slug);
  const item =
    "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-ink transition-colors hover:bg-chip focus-visible:bg-chip focus-visible:outline-none";
  return (
    <details className="group/menu relative">
      <summary
        className={cn(
          barButton,
          "cursor-pointer list-none border border-ivory/20 text-ivory hover:border-ivory [&::-webkit-details-marker]:hidden",
        )}
      >
        More designs
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform group-open/menu:rotate-180"
        />
      </summary>
      <ul
        data-lenis-prevent
        className="absolute right-0 top-12 z-20 max-h-[70vh] w-72 overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-white p-2 shadow-[0_30px_60px_-30px_rgba(0,40,40,0.6)]"
      >
        {others.map((design) => (
          <li key={design.slug}>
            <Link
              to="/websites/$sector/$design"
              params={{ sector: sector.slug, design: design.slug }}
              className={item}
            >
              {design.name}
            </Link>
          </li>
        ))}
        {styles.length > 0 && (
          <li
            aria-hidden="true"
            className="px-3 pb-1 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50"
          >
            Design inspiration
          </li>
        )}
        {styles.map((design) => (
          <li key={design.slug}>
            <Link
              to="/websites/$sector/$design"
              params={{ sector: sector.slug, design: design.slug }}
              className={item}
            >
              {design.name}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/websites/$sector" params={{ sector: sector.slug }} className={item}>
            All {sector.title.toLowerCase()} designs
          </Link>
        </li>
      </ul>
    </details>
  );
}

/**
 * One design, full screen like a theme store's demo: a slim bar (back to the
 * sector, the design's name, screen sizes, more designs, "Live preview" and
 * "I want this design") over the real site, which fills the rest of the
 * screen and scrolls on its own.
 */
export function DesignPreviewPage({
  sector,
  design,
}: {
  sector: WebsiteSector;
  design: WebsiteDesign;
}) {
  const [deviceId, setDeviceId] = useState("desktop");
  const device = devices.find((entry) => entry.id === deviceId) ?? devices[0]!;

  return (
    <div className="flex h-dvh flex-col bg-hero-ink">
      <header className="relative z-10 flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 text-ivory md:px-4">
        <Link
          to="/websites/$sector"
          params={{ sector: sector.slug }}
          aria-label={`Back to all ${sector.title.toLowerCase()} designs`}
          className={cn(barButton, "border border-ivory/20 px-3 hover:border-ivory md:px-4")}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          <span className="hidden md:inline">All designs</span>
        </Link>

        <div className="mr-auto min-w-0 flex-1">
          <h1 className="truncate font-display text-sm font-bold md:text-base">{design.name}</h1>
          <p className="truncate text-xs text-ivory/70">
            {sector.title} · {design.style}
          </p>
        </div>

        {/* Screen sizes only help where there is room to show them. */}
        <div
          role="group"
          aria-label="Preview size"
          className="hidden overflow-hidden rounded-full border border-ivory/15 xl:flex"
        >
          {devices.map((entry) => {
            const Icon = entry.icon;
            const active = entry.id === device.id;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDeviceId(entry.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 px-4 text-sm font-semibold transition-colors",
                  focusRing,
                  active ? "bg-ivory text-ink" : "text-ivory/80 hover:bg-ivory/10 hover:text-ivory",
                )}
              >
                <Icon aria-hidden="true" className={cn("size-4", entry.rotate && "rotate-90")} />
                {entry.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <OtherDesignsMenu sector={sector} current={design} />
          </div>
          <a
            href={design.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live preview (opens in a new tab)"
            className={cn(
              barButton,
              "border border-ivory/20 px-3 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink md:px-4",
            )}
          >
            <span className="hidden md:inline">Live preview</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          <a
            href={designWhatsappLink(contactDetails.whatsapp, sector, design)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(barButton, "bg-glow text-ink hover:bg-accent")}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            <span>
              I want <span className="hidden sm:inline">this design</span>
              <span className="sm:hidden">this</span>
            </span>
          </a>
        </div>
      </header>

      {/* The real site fills the rest of the screen. */}
      <div className="relative min-h-0 flex-1 bg-chip">
        <p
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50"
        >
          Loading preview…
        </p>
        <iframe
          src={design.previewUrl}
          title={`${design.name}: live website preview`}
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          className="relative mx-auto block h-full max-w-full border-0 bg-white transition-[width] duration-500"
          style={{ width: device.width }}
        />
      </div>
    </div>
  );
}
