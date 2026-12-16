"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AcLogo } from "@/components/ui/AcLogo";

/** How many project photos ride the ring. */
const COUNT = 12;

/** Timeline, in ms from the start. */
const T = {
  /** Cards pop in one after another. */
  stagger: 45,
  /** Ring starts to spin faster and pull in. */
  gather: 1500,
  /** Cards meet in the centre. */
  gathered: 2150,
  /** The circle opens and shows the page. */
  open: 1950,
  done: 2850,
};

const easeIn = (t: number) => t * t * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/**
 * First-visit intro: project photos orbit the logo in the middle of the
 * screen, speed up and collapse into the centre, then a circle opens from
 * there onto the page. `onOpen` fires as the circle starts to open.
 */
export function IntroRing({
  images,
  run,
  onOpen,
}: {
  images: string[];
  /** Covers the page from the first paint; the animation waits for `run`. */
  run: boolean;
  onOpen: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const shots = images.slice(0, COUNT);

  useEffect(() => {
    const el = root.current;
    const rg = ring.current;
    if (!run || !el || !rg) return;

    let raf = 0;
    let t0 = 0;
    let angle = 0;
    let last = 0;
    let opened = false;

    const frame = (now: number) => {
      if (!t0) t0 = last = now;
      const t = now - t0;
      const dt = (now - last) / 1000;
      last = now;

      // Spin: slow drift, then a hard spin as the ring pulls in.
      const g = clamp01((t - T.gather) / (T.gathered - T.gather));
      angle += (28 + 640 * easeIn(g)) * dt;

      const radius = Math.min(window.innerWidth * 0.24, window.innerHeight * 0.32);
      rg.style.setProperty("--a", `${angle}deg`);
      rg.style.setProperty("--r", `${radius * (1 - easeIn(g))}px`);
      rg.style.setProperty("--g", String(1 - easeIn(g)));

      // Each card pops in on its own beat.
      rg.querySelectorAll<HTMLElement>("[data-card]").forEach((c, i) => {
        const p = clamp01((t - i * T.stagger) / 420);
        c.style.setProperty("--in", String(1 - (1 - p) ** 3));
      });

      // Opening circle: a hole in the overlay grows from the centre.
      const o = clamp01((t - T.open) / (T.done - T.open));
      const diag = Math.hypot(window.innerWidth, window.innerHeight) / 2;
      el.style.setProperty("--h", `${easeInOut(o) * (diag + 40)}px`);
      if (o > 0 && !opened) {
        opened = true;
        onOpen();
      }

      if (t >= T.done) {
        setGone(true);
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // onOpen is called once; a new identity must not restart the intro.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-900 grid place-items-center overflow-hidden bg-bg [--h:0px] [mask-image:radial-gradient(circle_at_50%_50%,transparent_var(--h),#000_calc(var(--h)+1px))]"
    >
      {/* Hairline orbit and the logo at its centre. */}
      <div
        ref={ring}
        className="relative size-0 [--a:0deg] [--g:1] [--r:0px]"
      >
        <span className="absolute top-1/2 left-1/2 size-[calc(var(--r)*2)] -translate-1/2 rounded-full border border-fg/10 opacity-(--g)" />
        <AcLogo className="absolute top-1/2 left-1/2 block h-[clamp(20px,2vw,30px)] w-auto -translate-1/2 opacity-(--g)" />

        {shots.map((src, i) => (
          <div
            key={src}
            data-card
            className="absolute top-0 left-0 [--in:0]"
            style={{
              transform: `rotate(calc(var(--a) + ${(i * 360) / shots.length}deg)) translateY(calc(var(--r) * -1)) scale(calc(var(--in) * (0.35 + 0.65 * var(--g))))`,
              opacity: "var(--in)",
            }}
          >
            {/* Same duotone as the strip: grey photo, darks lifted to navy. */}
            <div className="relative aspect-[5/3] w-[clamp(70px,7.5vw,120px)] -translate-1/2 overflow-hidden bg-tint shadow-[0_8px_24px_-10px_rgba(11,15,36,0.45)] after:absolute after:inset-0 after:bg-tint after:mix-blend-lighten after:content-['']">
              <Image src={src} alt="" fill sizes="120px" className="object-cover contrast-120 grayscale" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
