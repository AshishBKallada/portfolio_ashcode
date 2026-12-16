"use client";

import Image from "next/image";
import { AcLogo } from "@/components/ui/AcLogo";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ClothLayer } from "@/components/ClothLayer";
import { slugOf } from "@/content/details";
import { IconLinks } from "@/components/IconLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import { XrayHero } from "@/components/XrayHero";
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
const INTRO_DELAY_MS = 600;
const INTRO_MS = 2600;
/** Peak extra speed in px/s, reached halfway through the glide. */
const INTRO_PEAK = 2600;
/** The list is rendered three times so the strip can loop without a seam. */
const COPIES = 3;

export function Showcase({ site, projects }: Props) {
  const stripRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const pausedUntil = useRef(0);
  const [active, setActive] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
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
    const introStart = prevNow + INTRO_DELAY_MS;
    let introDone = reduced;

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
          else strip.scrollTop += INTRO_PEAK * Math.sin(Math.PI * p) ** 2 * dt;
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
    <main className="screen">
      <section className="left">
        <XrayHero>
          <p className="name" data-x="header · avatar + logo + theme">
            <span className="avatar">
              <Image src={site.avatar} alt="" fill sizes="64px" priority />
            </span>
            <AcLogo className="brand-logo" title={site.name} />
            <ThemeToggle className="name-theme" />
          </p>
          <h1 className="headline" data-x="h1.headline · Archivo 900 · lh 0.86">
            {site.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="intro" data-x="p.intro · Inter 14 / 1.5">
            {site.introLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </p>
          <p className="skills" data-x="p.skills · 12px muted">
            {site.skills.join(" · ")}
          </p>
          <p className="contact" data-x="p.contact · flex column">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.location}</span>
          </p>
        </XrayHero>

        {/* Links band, right under the stack. */}
        <div className="home-foot">
          <IconLinks />
        </div>
      </section>

      <div className="strip-wrap">
        <ClothLayer stripRef={stripRef} images={images} />
        <div
          className="strip"
          ref={stripRef}
          onMouseEnter={() => (hoverRef.current = true)}
          onMouseLeave={() => (hoverRef.current = false)}
          onTouchStart={pause}
          aria-label="Selected work"
        >
          {Array.from({ length: COPIES }, (_, copy) =>
            projects.map((p, i) => (
              <figure
                key={`${copy}-${p.index}`}
                data-i={i}
                className={`shot${focus === i ? " is-focus" : ""}`}
                aria-hidden={copy !== 1}
              >
                <Link
                  href={`/projects/${slugOf(p.title)}`}
                  className="shot-link"
                  tabIndex={copy === 1 ? undefined : -1}
                  aria-label={
                    copy === 1 ? `${p.title}: project details` : undefined
                  }
                >
                  <div className="shot-media">
                    <Image
                      src={p.image}
                      alt={copy === 1 ? p.alt : ""}
                      fill
                      sizes="(max-width: 760px) 80vw, 32vw"
                      priority={copy === 1 && i < 2}
                    />
                  </div>
                  <figcaption>
                    <span>{p.index}</span>
                    <span>{p.title}</span>
                    <span>{p.year}</span>
                  </figcaption>
                </Link>
              </figure>
            )),
          )}
        </div>
      </div>

      <section className="right">
        <div className="index">
          <p className="label">Index</p>
          <ol>
            {projects.map((p, i) => (
              <li key={p.index}>
                <button
                  className={highlighted === i ? "is-active" : undefined}
                  onClick={() => goTo(i)}
                  onMouseEnter={() => setFocus(i)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(i)}
                  onBlur={() => setFocus(null)}
                >
                  <span className="cat">{p.category}</span>
                  {p.title}
                </button>
              </li>
            ))}
          </ol>
          <Link href="/projects" className="all-link">
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="copy">© {site.year}</p>
      </section>
    </main>
  );
}
