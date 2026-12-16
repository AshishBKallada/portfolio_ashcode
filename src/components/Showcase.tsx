"use client";

import Image from "next/image";
import { AcLogo } from "@/components/ui/AcLogo";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ClothLayer } from "@/components/ClothLayer";
import { IntroRing } from "@/components/IntroRing";
import { slugOf } from "@/content/details";
import { IconLinks } from "@/components/IconLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Project, links as Links, site as Site } from "@/content/site";

type Props = {
  site: typeof Site;
  links: typeof Links;
  projects: Project[];
};

/** Pixels per frame the strip drifts upward on its own. */
const DRIFT = 0.4;
/** How long the drift waits after the user scrolls or picks a project. */
const IDLE_MS = 1600;
/**
 * Intro rush on first load: the strip whips through several projects fast
 * enough to bend the cloth, then settles into the drift. Any wheel or touch
 * ends it.
 */
const INTRO_DELAY_MS = 120;
const INTRO_MS = 2600;
/** Peak extra speed in px/s, reached halfway through the glide. */
const INTRO_PEAK = 2600;
/** Texts start this long after the intro circle begins to open. */
const TEXT_AFTER_OPEN_MS = 450;
/** The intro plays once per visit, not on every return to the home page. */
let introPlayed = false;
/** The list is rendered three times so the strip can loop without a seam. */
const COPIES = 3;

export function Showcase({ site, projects }: Props) {
  const stripRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const pausedUntil = useRef(0);
  const [active, setActive] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  /** ring: intro covers the page; ready: texts animate in. */
  const [phase, setPhase] = useState<"ring" | "ready">("ring");
  const [loaded, setLoaded] = useState(false);
  /** Ring stays mounted through its opening circle; it removes itself after. */
  const [ring, setRing] = useState(true);
  /** Starts the strip rush; set by the frame loop below. */
  const rush = useRef<() => void>(() => {});

  // First visit: wait for the loader, then run the ring. Later visits and
  // reduced motion skip straight to the page.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (introPlayed || reduced) {
      setRing(false);
      setPhase("ready");
      return;
    }
    const go = () => setLoaded(true);
    if (window.__loaderDone) go();
    else window.addEventListener("loader:done", go, { once: true });
    return () => window.removeEventListener("loader:done", go);
  }, []);

  const onOpen = useCallback(() => {
    introPlayed = true;
    // The strip rushes as the circle opens; the texts follow once it has
    // swept past the left column.
    rush.current();
    window.setTimeout(() => setPhase("ready"), TEXT_AFTER_OPEN_MS);
  }, []);
  const images = useMemo(() => projects.map((p) => p.image), [projects]);

  const pause = () => {
    pausedUntil.current = performance.now() + IDLE_MS;
  };

  // Drift, seamless loop and active-project tracking, all in one frame loop.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const setHeight = () => strip.scrollHeight / COPIES;

    strip.scrollTop = setHeight();
    let frame = 0;
    let last = -1;
    /** Wheel distance still to travel, eased out a little each frame. */
    let pending = 0;
    let prevNow = performance.now();
    // The rush starts as the intro ring opens onto the page.
    let introStart = Infinity;
    let introDone = reduced || introPlayed;
    rush.current = () => {
      introStart = performance.now() + INTRO_DELAY_MS;
    };

    const tick = (now: number) => {
      const h = setHeight();
      const vertical = strip.scrollHeight > strip.clientHeight + 1;

      const dt = Math.min(0.05, (now - prevNow) / 1000);
      prevNow = now;
      if (vertical && Math.abs(pending) > 0.1) {
        const step = pending * (1 - Math.pow(1 - 0.1, dt * 60));
        strip.scrollTop += step;
        pending -= step;
      }

      if (vertical) {
        if (!introDone && now > introStart) {
          const p = (now - introStart) / INTRO_MS;
          if (p >= 1 || now < pausedUntil.current) introDone = true;
          else
            // Peaks a quarter of the way in, then eases off slowly.
            strip.scrollTop +=
              INTRO_PEAK * Math.sin(Math.PI * Math.sqrt(p)) ** 2 * dt;
        }
        if (!reduced && !hoverRef.current && now > pausedUntil.current) {
          strip.scrollTop += DRIFT;
        }
        if (strip.scrollTop >= h * 2) strip.scrollTop -= h;
        else if (strip.scrollTop < h * 0.5) strip.scrollTop += h;

        // The project whose image sits nearest the middle of the strip is active.
        const mid = strip.scrollTop + strip.clientHeight / 2;
        let best = 0;
        let bestDist = Infinity;
        strip.querySelectorAll<HTMLElement>("[data-i]").forEach((el) => {
          const d = Math.abs(el.offsetTop + el.offsetHeight / 2 - mid);
          if (d < bestDist) {
            bestDist = d;
            best = Number(el.dataset.i);
          }
        });
        if (best !== last) {
          last = best;
          setActive(best);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // The page itself never scrolls on desktop: the wheel drives the strip,
    // eased like Lenis (lerp 0.1) instead of jumping a notch at a time.
    const onWheel = (e: WheelEvent) => {
      if (strip.scrollHeight <= strip.clientHeight + 1) return;
      e.preventDefault();
      const dy =
        e.deltaMode === 1
          ? e.deltaY * 16
          : e.deltaMode === 2
            ? e.deltaY * strip.clientHeight
            : e.deltaY;
      if (reduced) strip.scrollTop += dy;
      else pending = Math.max(-2400, Math.min(2400, pending + dy));
      pause();
    };
    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  /** Scrolls the copy of project `i` nearest the current position to the middle. */
  const goTo = useCallback((i: number) => {
    const strip = stripRef.current;
    if (!strip) return;
    const items = strip.querySelectorAll<HTMLElement>(`[data-i="${i}"]`);
    let target = strip.scrollTop;
    let bestDist = Infinity;
    items.forEach((el) => {
      const top = el.offsetTop - (strip.clientHeight - el.offsetHeight) / 2;
      const d = Math.abs(top - strip.scrollTop);
      if (d < bestDist) {
        bestDist = d;
        target = top;
      }
    });
    pausedUntil.current = performance.now() + IDLE_MS + 800;
    strip.scrollTo({ top: target, behavior: "smooth" });
  }, []);

  const highlighted = focus ?? active;

  return (
    <main
      data-ready={phase === "ready" || undefined}
      className="group/intro grid h-dvh grid-cols-[1fr_minmax(260px,27vw)_minmax(200px,20vw)] overflow-hidden max-md:h-auto max-md:min-h-dvh max-md:grid-cols-1 max-md:content-start max-md:overflow-visible"
    >
      {ring && <IntroRing images={images} run={loaded} onOpen={onOpen} />}
      <section className="flex min-h-0 flex-col p-(--pad) max-md:order-1">
        <p className="mb-[clamp(14px,1.4vw,24px)] flex items-center gap-2.5 opacity-0 group-data-ready/intro:animate-fade">
          <span className="relative size-8 flex-none overflow-hidden rounded-full shadow-[0_0_0_1px_color-mix(in_srgb,var(--fg)_12%,transparent)]">
            <Image
              src={site.avatar}
              alt=""
              fill
              sizes="64px"
              priority
              className="scale-135 object-cover object-[50%_40%]"
            />
          </span>
          <AcLogo className="block h-[15px] w-auto" title={site.name} />
          <ThemeToggle className="ml-1.5" />
        </p>
        <h1 className="font-head text-[clamp(36px,4.4vw,84px)] leading-[0.86] font-black tracking-[-0.035em] uppercase [font-stretch:112%]">
          {site.title.map((line, n) => (
            <span
              key={line}
              className="block opacity-0 group-data-ready/intro:animate-rise"
              style={{ animationDelay: `${n * 80}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-[clamp(14px,1.6vw,26px)] max-w-[36ch] opacity-0 group-data-ready/intro:animate-fade [animation-delay:300ms] md:max-w-none">
          {site.introLines.map((line) => (
            <span key={line} className="md:block">
              {line}{" "}
            </span>
          ))}
        </p>
        <p className="mt-1.5 max-w-[44ch] opacity-0 group-data-ready/intro:animate-fade text-muted [animation-delay:350ms]">
          {site.skills.join(" · ")}
        </p>
        <p className="mt-3.5 flex opacity-0 group-data-ready/intro:animate-fade flex-col gap-0.5 text-muted [animation-delay:400ms]">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.location}</span>
        </p>

        {/* Links band, right under the stack. */}
        <div className="mt-[22px] opacity-0 group-data-ready/intro:animate-fade [animation-delay:500ms]">
          <IconLinks />
        </div>
      </section>

      {/* `gl-on` is set by ClothLayer while the WebGL copies draw the photos. */}
      <div className="group/gl relative h-full min-h-0 max-md:order-2 max-md:h-auto">
        <ClothLayer stripRef={stripRef} images={images} />
        <div
          className="relative z-1 flex h-full flex-col gap-[clamp(10px,1vw,16px)] overflow-y-auto overscroll-contain [scrollbar-width:none] max-md:h-auto max-md:snap-x max-md:snap-mandatory max-md:scroll-px-(--pad) max-md:flex-row max-md:overflow-x-auto max-md:overflow-y-hidden max-md:px-(--pad) max-md:pt-2 max-md:pb-(--pad) [&::-webkit-scrollbar]:hidden"
          ref={stripRef}
          onMouseEnter={() => (hoverRef.current = true)}
          onMouseLeave={() => (hoverRef.current = false)}
          onTouchStart={pause}
          aria-label="Selected work"
        >
          {Array.from({ length: COPIES }, (_, copy) =>
            projects.map((p, i) => {
              // Every third photo is a little taller, counted across all copies.
              const tall = (copy * projects.length + i) % 3 === 1;
              return (
                <figure
                  key={`${copy}-${p.index}`}
                  data-i={i}
                  // `shot` and `is-focus` are read by ClothLayer.
                  className={`shot group/shot relative flex-none max-md:w-[78vw] max-md:snap-center max-md:aria-hidden:hidden${focus === i ? " is-focus" : ""}`}
                  aria-hidden={copy !== 1}
                >
                  <Link
                    href={`/projects/${slugOf(p.title)}`}
                    className="block cursor-pointer hover:opacity-100"
                    tabIndex={copy === 1 ? undefined : -1}
                    aria-label={
                      copy === 1 ? `${p.title}: project details` : undefined
                    }
                  >
                    <div
                      className={`relative overflow-hidden bg-tint max-md:aspect-[4/3] ${tall ? "aspect-[5/3.6]" : "aspect-[5/3]"} after:pointer-events-none after:absolute after:inset-0 after:bg-tint after:mix-blend-lighten after:transition-opacity after:duration-600 after:content-[''] group-hover/shot:after:opacity-0 group-[.is-focus]/shot:after:opacity-0 group-[.gl-on]/gl:bg-transparent group-[.gl-on]/gl:after:invisible`}
                    >
                      {/* Grey and lifted to navy (the overlay above), full colour on hover. */}
                      <Image
                        src={p.image}
                        alt={copy === 1 ? p.alt : ""}
                        fill
                        sizes="(max-width: 760px) 80vw, 32vw"
                        priority={copy === 1 && i < 2}
                        className="scale-[1.02] object-cover brightness-105 contrast-120 grayscale transition-[filter,scale] duration-700 ease-out-soft group-hover/shot:scale-[1.06] group-hover/shot:brightness-100 group-hover/shot:contrast-100 group-hover/shot:grayscale-0 group-[.is-focus]/shot:scale-[1.06] group-[.is-focus]/shot:brightness-100 group-[.is-focus]/shot:contrast-100 group-[.is-focus]/shot:grayscale-0 group-[.gl-on]/gl:invisible"
                      />
                    </div>
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1 justify-between px-2.5 py-2 text-white opacity-0 transition duration-300 group-hover/shot:translate-y-0 group-hover/shot:opacity-100 group-[.is-focus]/shot:translate-y-0 group-[.is-focus]/shot:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                      <span>{p.index}</span>
                      <span>{p.title}</span>
                      <span>{p.year}</span>
                    </figcaption>
                  </Link>
                </figure>
              );
            }),
          )}
        </div>
      </div>

      <section className="flex min-h-0 flex-col items-end p-(--pad) text-right max-md:order-0 max-md:flex-row max-md:flex-wrap max-md:items-center max-md:justify-between max-md:pb-0">
        <div className="my-auto opacity-0 group-data-ready/intro:animate-fade [animation-delay:250ms] max-md:hidden">
          <p className="mb-0.5 text-muted">Index</p>
          <ol className="list-none">
            {projects.map((p, i) => (
              <li key={p.index}>
                <button
                  className={`group/ix relative inline-flex py-px whitespace-nowrap transition-colors duration-250 ${highlighted === i ? "text-fg" : "text-muted"}`}
                  onClick={() => goTo(i)}
                  onMouseEnter={() => setFocus(i)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(i)}
                  onBlur={() => setFocus(null)}
                >
                  <span className="absolute right-[calc(100%+12px)] translate-x-1.5 text-muted opacity-0 transition duration-250 group-hover/ix:translate-x-0 group-hover/ix:opacity-100 group-focus-visible/ix:translate-x-0 group-focus-visible/ix:opacity-100">
                    {p.category}
                  </span>
                  {p.title}
                </button>
              </li>
            ))}
          </ol>
          <Link
            href="/projects"
            className="mt-3.5 inline-flex gap-1.5 text-[13px] font-semibold underline underline-offset-4"
          >
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="mt-auto opacity-0 group-data-ready/intro:animate-fade [animation-delay:600ms] max-md:hidden">© {site.year}</p>
      </section>
    </main>
  );
}
