"use client";

import { useEffect, useRef } from "react";

/**
 * Glowing tube trails that follow the pointer, drawn with Three.js.
 * Adapted from 21st.dev @jod49034/tubes-curor. Local changes:
 * - The effect comes from the npm package `threejs-components` instead of a
 *   CDN import at runtime.
 * - It is an overlay only (no hero copy), ignores pointer events so the page
 *   stays clickable, and takes its colours as props.
 * - Click-to-randomise colours is dropped: clicks belong to the page.
 * - Skipped for reduced motion and touch-only devices.
 */

type TubesApp = {
  dispose?: () => void;
  tubes?: { setColors(c: string[]): void; setLightsColors(c: string[]): void };
};

export interface TubesCursorProps {
  colors?: string[];
  lightColors?: string[];
  lightIntensity?: number;
  className?: string;
}

export default function TubesCursor({
  colors = ["#5e72e4", "#8965e0", "#f5365c"],
  lightColors = ["#21d4fd", "#b721ff", "#f4d03f", "#11cdef"],
  lightIntensity = 200,
  className,
}: TubesCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<TubesApp | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let cancelled = false;
    // Wait a frame so the canvas has its final size; the library reads it on start.
    const timer = window.setTimeout(() => {
      import("threejs-components/build/cursors/tubes1.min.js")
        .then((mod) => {
          if (cancelled || !canvasRef.current) return;
          const create = mod.default as (canvas: HTMLCanvasElement, opts: unknown) => TubesApp;
          appRef.current = create(canvasRef.current, {
            tubes: { colors, lights: { intensity: lightIntensity, colors: lightColors } },
          });
        })
        .catch((err) => console.error("Failed to load the tubes cursor:", err));
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      appRef.current?.dispose?.();
      appRef.current = null;
    };
    // Colours are read once on start; setColors below handles later changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    appRef.current?.tubes?.setColors(colors);
    appRef.current?.tubes?.setLightsColors(lightColors);
  }, [colors, lightColors]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={"pointer-events-none fixed inset-0 h-full w-full " + (className ?? "")}
    />
  );
}
