"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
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
/** The list is rendered three times so the strip can loop without a seam. */
const COPIES = 3;

export function Showcase({ site, links, projects }: Props) {
  const stripRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const pausedUntil = useRef(0);
  const [active, setActive] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);

  const pause = () => {
    pausedUntil.current = performance.now() + IDLE_MS;
  };

  // Drift, seamless loop and active-project tracking, all in one frame loop.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setHeight = () => strip.scrollHeight / COPIES;

    strip.scrollTop = setHeight();
    let frame = 0;
    let last = -1;

    const tick = (now: number) => {
      const h = setHeight();
      const vertical = strip.scrollHeight > strip.clientHeight + 1;

      if (vertical) {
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

    // The page itself never scrolls on desktop: the wheel drives the strip.
    const onWheel = (e: WheelEvent) => {
      if (strip.scrollHeight <= strip.clientHeight + 1) return;
      if (e.target instanceof Node && strip.contains(e.target)) {
        pause();
        return;
      }
      e.preventDefault();
      strip.scrollTop += e.deltaY;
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

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const highlighted = focus ?? active;

  return (
    <main className="screen">
      <section className="left">
        <p className="name">
          <span className="avatar">
            <Image src={site.avatar} alt="" fill sizes="64px" priority />
          </span>
          {site.name}
        </p>
        <h1 className="headline">
          {site.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="intro">{site.intro}</p>

        <dl className="meta">
          <div>
            <dt>Contact</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
      </section>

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
            </figure>
          )),
        )}
      </div>

      <section className="right">
        <header className="nav">
          <nav aria-label="Elsewhere">
            {links.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
                {i < links.length - 1 ? "," : ""}
              </a>
            ))}
          </nav>
          <button className="theme" onClick={toggleTheme} aria-label="Toggle dark mode" />
        </header>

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
        </div>

        <p className="copy">© {site.year}</p>
      </section>
    </main>
  );
}
