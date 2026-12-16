"use client";

import { useEffect, useRef, type ReactNode } from "react";

const RADIUS = 120; // lens radius in px
const EASE = 0.18; // how fast the lens follows the cursor (per frame)

/** The source shown faintly inside the lens, behind the wireframe. */
const CODE = `<section className="hero">
  <h1 className="headline">
    <span>Full stack</span>
    <span>Developer</span>
  </h1>
  <p className="intro">{site.introLines}</p>
</section>

.headline {
  font: 900 clamp(36px, 4.4vw, 84px)/0.86 Archivo;
  letter-spacing: -0.035em;
  text-transform: uppercase;
}

const lens = { r: 120, ease: 0.18 };
// x-ray: same DOM, drawn as wireframe`;

/**
 * Hero with an X-ray lens: hovering shows a circle that reveals the same
 * markup as a wireframe (outlined type, dashed boxes with specs, baseline
 * grid, source code), as if looking through the page at how it is built.
 */
export function XrayHero({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const xray = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const layer = xray.current;
    const halo = ring.current;
    if (!el || !layer || !halo) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let tx = 0, ty = 0, x = 0, y = 0;
    let r = 0, tr = 0;
    let raf = 0;
    let running = false;

    const paint = () => {
      layer.style.clipPath = `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
      halo.style.transform = `translate(${x - RADIUS}px, ${y - RADIUS}px) scale(${(r / RADIUS).toFixed(3)})`;
      halo.style.opacity = String(Math.min(1, r / RADIUS));
    };

    const tick = () => {
      const k = reduced ? 1 : EASE;
      x += (tx - x) * k;
      y += (ty - y) * k;
      r += (tr - r) * (reduced ? 1 : 0.14);
      paint();
      const settled = Math.abs(tx - x) < 0.2 && Math.abs(ty - y) < 0.2 && Math.abs(tr - r) < 0.2;
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (tr === 0) {
        // Open where the cursor enters, no slide in from a corner.
        x = tx;
        y = ty;
      }
      tr = RADIUS;
      kick();
    };
    const onLeave = () => {
      tr = 0;
      kick();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    paint();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="relative" ref={wrap}>
      {children}
      {/* `xray` carries the wireframe rules in globals.css. */}
      <div
        className="xray pointer-events-none absolute -inset-3 overflow-hidden p-3 [clip-path:circle(0_at_0_0)]"
        ref={xray}
        aria-hidden="true"
        inert
      >
        <pre className="xray-code absolute top-3 right-3 m-0 w-[min(520px,70%)] text-left font-code text-[11px] leading-[1.6] font-medium whitespace-pre">
          {CODE}
        </pre>
        {children}
      </div>
      <div
        className="pointer-events-none absolute top-0 left-0 size-60 rounded-full border border-tint/55 opacity-0 shadow-[0_0_0_6px_color-mix(in_srgb,var(--tint)_6%,transparent)]"
        ref={ring}
        aria-hidden="true"
      >
        <span className="absolute -bottom-[9px] left-1/2 -translate-x-1/2 bg-bg px-1.5 font-code text-[9px] leading-4 font-semibold tracking-[0.12em] text-tint uppercase">
          x-ray
        </span>
      </div>
    </div>
  );
}
