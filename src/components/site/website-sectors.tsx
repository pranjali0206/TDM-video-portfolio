import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useExperience } from "./experience";
import { Reveal, VideoSlot } from "./primitives";
import { WorkScene } from "./work-scenes";
import {
  artStyle,
  cardClass,
  sectorCover,
  sectorEnquiryText,
  sectorShowcase,
  websiteSectors,
  type WebsiteSector,
} from "./website-designs";

/**
 * The card's picture. A sector with something to show has a screenshot (its
 * cover), which scrolls slowly from top to bottom on hover; one without shows
 * its own colour and pattern around the sector icon, which drifts instead.
 * Both hold still on touch screens (no hover) and with reduced motion.
 */
function SectorVisual({ sector }: { sector: WebsiteSector }) {
  const cover = sectorCover(sector);
  const Icon = sector.icon;

  if (cover) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-chip">
        <img
          src={cover.screenshot}
          alt=""
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top ease-linear motion-safe:transition-[object-position] motion-safe:duration-[6s] motion-safe:group-hover:object-bottom"
        />
      </div>
    );
  }

  return (
    <div
      className="relative grid aspect-[16/10] place-items-center overflow-hidden [background-position:0_0] ease-linear motion-safe:transition-[background-position] motion-safe:duration-[8s] motion-safe:group-hover:[background-position:0_-240px]"
      style={artStyle(sector)}
    >
      <span className="grid size-20 place-items-center border border-current/25 bg-current/10 backdrop-blur-[2px] md:size-24">
        <Icon aria-hidden="true" className="size-10 md:size-12" strokeWidth={1.5} />
      </span>
      <span className="absolute left-4 top-4 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
        Designs coming soon
      </span>
    </div>
  );
}

/** The sector's name and where the card goes, in one line under the picture. */
function CardBody({ sector, live }: { sector: WebsiteSector; live: boolean }) {
  return (
    // The link drops under the name when the card is too narrow for both.
    <div className="flex flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-ink/10 px-5 py-4 md:px-6">
      <h2 className="min-w-0 flex-1 basis-40 font-display text-lg font-bold leading-tight md:text-xl">
        {sector.title}
      </h2>
      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
        {live ? "View designs" : "Ask for a design"}
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </div>
  );
}

/**
 * One sector as a single link: to its designs page when it has designs, or to
 * the enquiry form below, with "Which design did you like?" filled in.
 */
export function SectorCard({ sector }: { sector: WebsiteSector }) {
  const { scrollTo } = useExperience();

  if (sectorShowcase(sector).length > 0) {
    return (
      <Link to="/websites/$sector" params={{ sector: sector.slug }} className={cardClass}>
        <SectorVisual sector={sector} />
        <CardBody sector={sector} live />
      </Link>
    );
  }

  const design = sectorEnquiryText(sector);
  // The form is on this page: the router updates the address (and so the
  // prefilled field) without a jump, and we glide down to the form.
  const onClick = () => {
    const form = document.getElementById("contact");
    if (!form) return;
    const navHeight = document.querySelector<HTMLElement>("header.fixed")?.offsetHeight ?? 0;
    scrollTo(form, { offset: -navHeight });
  };

  return (
    <Link
      to="/websites"
      search={{ design }}
      hash="contact"
      hashScrollIntoView={false}
      resetScroll={false}
      replace
      onClick={onClick}
      className={cardClass}
    >
      <SectorVisual sector={sector} />
      <CardBody sector={sector} live={false} />
    </Link>
  );
}

/** The opening of /websites: one line, then every sector as a card. */
export function WebsiteSectors() {
  return (
    <section id="top" className="px-5 pb-12 pt-24 sm:px-6 md:px-14 md:pb-16 md:pt-28 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <h1 className="font-display text-[1.6rem] font-bold leading-tight text-ink md:text-3xl">
          Pick your industry and explore our designs.
        </h1>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 md:mt-8 lg:grid-cols-3 lg:gap-6">
          {websiteSectors.map((sector) => (
            <li key={sector.slug} className="min-w-0">
              <SectorCard sector={sector} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * The page's showreel panel, moved below the sector cards: the websites film
 * when there is one, otherwise the animated browser scene that opened the page.
 */
export function WebsitesShowreel({ video }: { video?: string | undefined }) {
  return (
    <section className="px-5 pb-16 sm:px-6 md:px-14 md:pb-24 lg:px-20">
      <Reveal className="mx-auto max-w-[1400px]">
        <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-video md:rounded-[2.25rem]">
          {video ? (
            <VideoSlot
              title="Websites showreel"
              src={video}
              label="Showreel"
              cursorLabel="Watch"
              size="lg"
              className="size-full"
            />
          ) : (
            <WorkScene kind="web" />
          )}
        </div>
      </Reveal>
    </section>
  );
}
