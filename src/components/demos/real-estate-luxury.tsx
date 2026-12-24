import { useEffect, useRef, useState } from "react";

import { contactDetails } from "@/components/site/service-links";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Demo landing page: Real estate → Luxury (/demos/real-estate/luxury).
 *
 * A concept site coded by TDM in a black-and-white luxury style, opened in the
 * full-screen design viewer like any other design. It is a client-style demo,
 * so it has its own fonts and colours instead of the site's palette (see the
 * route file for the fonts). Photos: Unsplash (free licence), in
 * public/demos/real-estate-luxury/.
 */

const IMG = "/demos/real-estate-luxury";

// Demo-only type and colour roles.
const serif = "font-['Cormorant_Garamond',Georgia,serif] font-light uppercase";
const script = "font-['Pinyon_Script',cursive] normal-case font-normal tracking-normal";
const sans = "font-['Jost',system-ui,sans-serif]";
const label = `${sans} text-[11px] font-medium uppercase tracking-[0.22em]`;
const ink = "text-[#1a1919]";

const whatsapp = `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(
  "Hi TDM, I'd like a luxury real estate website like your Luxury design.",
)}`;

const sections = [
  { id: "approach", name: "Approach" },
  { id: "craft", name: "Craft" },
  { id: "pillars", name: "The three pillars" },
  { id: "tenets", name: "Tenets" },
  { id: "enquire", name: "Enquire" },
] as const;

const pillars = [
  {
    title: "The film",
    image: "villa-pool",
    text: "Cinematic walkthroughs, aerials and AI-rendered previews from TDM Media House, made to play beautifully on the page.",
  },
  {
    title: "The website",
    image: "white-villa",
    text: "A bespoke design, hand-coded for speed, with slow reveals, floor plans, location stories and RERA details where buyers expect them.",
  },
  {
    title: "The enquiry engine",
    image: "terrace",
    text: "Private-preview forms that open WhatsApp, lead tracking, and campaigns that bring the right buyers back.",
  },
] as const;

const tenets = [
  ["Cinematic", "Film", "Motion that sets the mood before a single word is read."],
  ["Bespoke", "Design", "Made for one project. Never a template with a new logo."],
  [
    "Effortless",
    "Speed",
    "Light pages and sharp images, so the first impression is instant on any phone.",
  ],
  [
    "Private",
    "Enquiries",
    "One tap opens a WhatsApp chat with your sales team, the details already typed in.",
  ],
  [
    "Refined",
    "Search",
    "Search-ready structure, so buyers find the project by its name and its place.",
  ],
  ["Measured", "Results", "Every enquiry tracked, so you know which campaign brought which buyer."],
] as const;

function Photo({
  name,
  width,
  height,
  className = "",
  eager = false,
  ...data
}: {
  name: string;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
} & Record<`data-${string}`, boolean>) {
  return (
    <img
      src={`${IMG}/${name}.webp`}
      alt=""
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={`block size-full object-cover ${className}`}
      {...data}
    />
  );
}

export function RealEstateLuxuryDemo() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const one = (selector: string) => root.current!.querySelector<HTMLElement>(selector)!;

      // Hero: the lines rise in while the photo settles, then drifts on scroll.
      gsap.from(q("[data-hero-line]"), {
        yPercent: 70,
        opacity: 0,
        stagger: 0.18,
        duration: 1.8,
        delay: 0.2,
      });
      gsap.fromTo(
        q("[data-hero-img]"),
        { scale: 1.2 },
        { scale: 1.06, duration: 3, ease: "power2.out" },
      );
      gsap.to(q("[data-hero-img]"), {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: one("[data-hero]"),
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text and blocks fade up as they arrive.
      const reveal = q("[data-reveal]");
      gsap.set(reveal, { y: 48, opacity: 0 });
      ScrollTrigger.batch(reveal, {
        start: "top 90%",
        once: true,
        onEnter: (items) => gsap.to(items, { y: 0, opacity: 1, stagger: 0.12, duration: 1.6 }),
      });

      // The collage opens out: the centre photo grows, the side ones part.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: one("[data-collage]"),
            start: "top 90%",
            end: "bottom 40%",
            scrub: true,
          },
        })
        .fromTo(q("[data-collage-centre]"), { scale: 0.6 }, { scale: 1, ease: "none" }, 0)
        .fromTo(
          q("[data-collage-left]"),
          { xPercent: 40, yPercent: 20 },
          { xPercent: 0, yPercent: 0, ease: "none" },
          0,
        )
        .fromTo(
          q("[data-collage-right]"),
          { xPercent: -40, yPercent: -10 },
          { xPercent: 0, yPercent: 0, ease: "none" },
          0,
        );

      // Full-bleed photos ease in from a slight zoom; inline ones drift.
      for (const image of q("[data-zoom]")) {
        gsap.fromTo(
          image,
          { scale: 1.25 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: image.parentElement ?? image,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
      for (const image of q("[data-drift]")) {
        gsap.fromTo(
          image,
          { yPercent: -7, scale: 1.16 },
          {
            yPercent: 7,
            scale: 1.16,
            ease: "none",
            scrollTrigger: {
              trigger: image.parentElement ?? image,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      // Desktop: the three pillars travel sideways while the section is pinned.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = one("[data-track]");
        const distance = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: one("[data-pillars]"),
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${sans} min-h-screen overflow-x-clip bg-white ${ink} antialiased`}>
      {/* Bar: difference blend keeps it readable on black and on white. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="grid grid-cols-3 items-center px-5 py-5 md:px-10">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="lux-menu"
            className={`${label} pointer-events-auto flex items-center gap-3 justify-self-start`}
          >
            <span aria-hidden className="flex w-6 flex-col gap-[5px]">
              <span
                className={`h-px bg-current transition-transform duration-500 ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`h-px bg-current transition-transform duration-500 ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </span>
            {menuOpen ? "Close" : "Menu"}
          </button>
          <a
            href="#top"
            className="pointer-events-auto justify-self-center text-center leading-none"
          >
            <span className={`${serif} block text-2xl tracking-[0.3em] md:text-[28px]`}>TDM</span>
            <span className={`${label} mt-1 block text-[8px] tracking-[0.4em] md:text-[9px]`}>
              Luxury websites
            </span>
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className={`${label} pointer-events-auto justify-self-end`}
          >
            Enquire
          </a>
        </div>
      </header>

      <nav
        id="lux-menu"
        aria-label="Sections"
        className={`fixed inset-0 z-40 flex items-center justify-center bg-black text-white transition-[opacity,visibility] duration-700 ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="space-y-5 text-center md:space-y-7">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className={`${serif} text-4xl tracking-[0.04em] text-white/70 transition-colors duration-500 hover:text-white md:text-6xl`}
              >
                {section.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="top">
        {/* Hero */}
        <section
          data-hero
          className="relative flex h-svh min-h-[560px] items-center justify-center overflow-hidden bg-black text-white"
        >
          <div className="absolute inset-0">
            <Photo
              name="hero"
              width={2000}
              height={1333}
              eager
              data-hero-img
              className="opacity-70"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15),rgba(0,0,0,0.75))]" />
          </div>
          <div className="relative px-5 text-center">
            <h1>
              <span
                data-hero-line
                className={`${script} block text-[52px] leading-none md:text-[88px]`}
              >
                The art of
              </span>
              <span
                data-hero-line
                className={`${serif} -mt-1 block text-[40px] leading-[1.02] tracking-[0.02em] md:-mt-3 md:text-[84px]`}
              >
                Selling the sublime
              </span>
            </h1>
            <p data-hero-line className={`${label} mt-7 text-white/75`}>
              Luxury real estate websites · by TDM Groups
            </p>
          </div>
          <a
            href="#approach"
            className={`${label} absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-white/70`}
          >
            <span className="block text-center">Scroll</span>
            <span aria-hidden className="mx-auto mt-3 block h-10 w-px animate-pulse bg-white/60" />
          </a>
        </section>

        {/* Approach + collage */}
        <section id="approach" className="scroll-mt-0 bg-white pb-24 pt-28 md:pb-40 md:pt-40">
          <div className="px-5 text-center">
            <p data-reveal className={`${label} text-[10px] leading-relaxed`}>
              A TDM
              <br />
              speciality
            </p>
            <h2
              data-reveal
              className={`${serif} mx-auto mt-5 max-w-3xl text-[34px] leading-[1.05] tracking-[0.02em] md:text-[50px]`}
            >
              Websites for the
              <br />
              rarest homes
            </h2>
          </div>
          <div
            data-collage
            className="mx-auto mt-16 grid max-w-[1400px] grid-cols-[1fr_2.2fr_1fr] items-center gap-3 px-3 md:mt-24 md:gap-8 md:px-8"
          >
            <div data-collage-left className="aspect-[3/4] overflow-hidden">
              <Photo name="lounge" width={1200} height={633} />
            </div>
            <div
              data-collage-centre
              className="aspect-[4/5] origin-center overflow-hidden md:aspect-[5/4]"
            >
              <Photo name="living" width={1600} height={1088} />
            </div>
            <div data-collage-right className="mt-24 aspect-[3/4] overflow-hidden md:mt-48">
              <Photo name="bedroom" width={1200} height={1200} />
            </div>
          </div>
        </section>

        {/* Statement */}
        <section className="bg-white pb-28 md:pb-44">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-12 md:px-10">
            <div className="md:col-span-7 md:pt-24">
              <p
                data-reveal
                className={`${serif} text-[30px] leading-[1.06] tracking-[0.02em] md:text-[54px]`}
              >
                Launch websites for the most coveted addresses. Built for developers who sell
              </p>
              <p
                data-reveal
                className={`${script} mt-1 text-right text-[44px] leading-none md:mr-8 md:text-[72px]`}
              >
                to the few
              </p>
              <div
                data-reveal
                className="mt-14 aspect-[3/2] w-2/3 overflow-hidden md:mt-24 md:w-1/2"
              >
                <Photo name="stair" width={1200} height={800} data-drift />
              </div>
            </div>
            <div className="aspect-[2/3] overflow-hidden md:col-span-5">
              <Photo name="bath" width={1200} height={1800} data-drift />
            </div>
          </div>
        </section>

        {/* Full-bleed stage */}
        <section className="relative flex h-[90svh] min-h-[520px] items-end justify-center overflow-hidden bg-black pb-20 text-center text-white md:pb-28">
          <div className="absolute inset-0">
            <Photo name="night-pool" width={2400} height={2400} data-zoom className="opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
          </div>
          <div className="relative px-5">
            <h2
              data-reveal
              className={`${serif} text-[34px] leading-[1.04] tracking-[0.02em] md:text-[56px]`}
            >
              Some homes
              <br />
              deserve a stage
            </h2>
            <p data-reveal className={`${label} mt-5 text-[10px] text-white/80`}>
              Not a brochure. A private premiere, online.
            </p>
          </div>
        </section>

        {/* Craft */}
        <section id="craft" className="bg-black py-28 text-white md:py-44">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <h2
              data-reveal
              className={`${serif} max-w-5xl text-[34px] leading-[1.04] tracking-[0.02em] text-white/90 md:text-[64px]`}
            >
              Crafting a feeling every buyer chases, and only a few will own
            </h2>
            <div className="mt-16 grid items-end gap-10 md:mt-24 md:grid-cols-12">
              <div className="aspect-[4/3] overflow-hidden md:col-span-7 md:col-start-2">
                <Photo name="blue-hour" width={1600} height={1067} data-drift />
              </div>
              <p
                data-reveal
                className="max-w-xs text-[13px] leading-[1.8] text-white/75 md:col-span-3 md:col-start-10"
              >
                TDM Groups designs and builds launch websites for luxury residences, villas and
                branded towers. We bring film, photography, words and code together so the website
                feels as considered as the home itself, and every enquiry reaches your sales team
                the moment it is made.
              </p>
            </div>
          </div>
        </section>

        {/* Desire */}
        <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-black py-28 text-center text-white">
          <div className="absolute inset-0">
            <Photo
              name="bath"
              width={1200}
              height={1800}
              data-zoom
              className="opacity-35 grayscale"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="relative px-5">
            <p
              data-reveal
              className={`${label} mx-auto max-w-sm text-[10px] leading-[1.9] text-white/85`}
            >
              The feeling of arriving home before the first site visit. A feeling only one word can
              hold:
            </p>
            <p data-reveal className={`${script} mt-4 text-[72px] leading-none md:text-[120px]`}>
              Desire
            </p>
          </div>
        </section>

        {/* The three pillars: pinned and sideways on desktop, stacked on phones */}
        <section id="pillars" data-pillars className="overflow-hidden bg-black text-white lg:h-svh">
          <div
            data-track
            className="flex flex-col gap-16 px-5 py-28 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-[5vw] lg:px-[8vw] lg:py-0"
          >
            <div className="shrink-0 lg:w-[34vw]">
              <h2 data-reveal>
                <span className={`${script} block text-[52px] leading-none md:text-[76px]`}>
                  The three
                </span>
                <span
                  className={`${serif} -mt-2 block text-[44px] leading-none tracking-[0.03em] md:text-[72px]`}
                >
                  Pillars
                </span>
              </h2>
              <p data-reveal className="mt-8 max-w-sm text-[13px] leading-[1.8] text-white/70">
                Every luxury launch we build stands on three things working as one: the film that
                moves buyers, the website that holds them, and the engine that turns interest into
                site visits.
              </p>
            </div>
            {pillars.map((pillar) => (
              <article key={pillar.title} className="shrink-0 lg:w-[40vw]">
                <div className="aspect-[4/3] overflow-hidden">
                  <Photo
                    name={pillar.image}
                    width={1400}
                    height={933}
                    className="transition-transform duration-[1.6s] ease-out hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-10">
                  <h3 className={`${serif} shrink-0 text-[28px] leading-none tracking-[0.02em]`}>
                    {pillar.title}
                  </h3>
                  <p className="max-w-sm text-[13px] leading-[1.8] text-white/70">{pillar.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tenets */}
        <section id="tenets" className="bg-white py-28 md:py-40">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="text-center">
              <p data-reveal className={`${label} text-[10px]`}>
                What every TDM luxury site promises
              </p>
              <h2
                data-reveal
                className={`${serif} mt-5 text-[40px] leading-none tracking-[0.06em] md:text-[56px]`}
              >
                Tenets
              </h2>
            </div>
            <ul className="mt-16 grid border-l border-t border-[#1a1919]/15 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
              {tenets.map(([accent, word, text]) => (
                <li
                  key={word}
                  data-reveal
                  className="border-b border-r border-[#1a1919]/15 px-7 py-12 md:px-10 md:py-16"
                >
                  <h3 className="leading-none">
                    <span className={`${script} block text-[40px]`}>{accent}</span>
                    <span className={`${serif} -mt-1 block text-[32px] tracking-[0.04em]`}>
                      {word}
                    </span>
                  </h3>
                  <p className="mt-6 max-w-xs text-[13px] leading-[1.8] text-[#1a1919]/70">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* A cut above */}
        <section
          id="enquire"
          className="relative flex min-h-svh items-center justify-center overflow-hidden bg-black py-28 text-center text-white"
        >
          <div className="absolute inset-0">
            <Photo name="hero" width={2000} height={1333} data-zoom className="opacity-45" />
            <div className="absolute inset-0 bg-black/45" />
          </div>
          <div className="relative px-5">
            <h2 data-reveal className="leading-none">
              <span className={`${serif} block text-[56px] tracking-[0.04em] md:text-[96px]`}>
                A cut
              </span>
              <span className={`${script} -mt-3 block text-[64px] md:-mt-6 md:text-[110px]`}>
                above
              </span>
            </h2>
            <p
              data-reveal
              className="mx-auto mt-8 max-w-md text-[14px] leading-[1.8] text-white/80"
            >
              Planning a luxury launch? Tell us about the project and we’ll show you how TDM would
              bring it online.
            </p>
            <div
              data-reveal
              className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center"
            >
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className={`${label} border border-white px-9 py-4 transition-colors duration-500 hover:bg-white hover:text-black`}
              >
                Start on WhatsApp
              </a>
              <a
                href="/websites/real-estate"
                target="_top"
                className={`${label} text-white/75 underline-offset-8 hover:text-white hover:underline`}
              >
                See every real estate style
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black px-5 py-10 text-white/55 md:px-10">
        <div
          className={`${label} flex flex-col items-center justify-between gap-4 text-center text-[10px] md:flex-row md:text-left`}
        >
          <a href="/" target="_top" className="hover:text-white">
            © TDM Groups
          </a>
          <p>A website concept designed and built by TDM Groups · Photography: Unsplash</p>
        </div>
      </footer>
    </div>
  );
}
