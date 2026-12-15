"use client";

import { useEffect, useState } from "react";
import TubesCursor from "@/components/ui/tubes-cursor";

/*
 * The tubes renderer paints an opaque black background, so the canvas is blended
 * into the page instead of covering it:
 * - dark theme: `screen` drops the black and keeps the glow, so the real
 *   palette is used;
 * - light theme: `difference` over a light page shows each colour inverted, so
 *   the palette is pre-inverted and the trail keeps its real colour.
 */
/** Neon green. LIGHT is the exact inverse of DARK, colour for colour. */
const DARK = {
  colors: ["#39ff14", "#00ff9c", "#b6ff00"],
  lights: ["#7dff6b", "#00ffa3", "#ccff66", "#39ff14"],
};
const invert = (hex: string) =>
  "#" + (0xffffff ^ parseInt(hex.slice(1), 16)).toString(16).padStart(6, "0");
const LIGHT = {
  colors: DARK.colors.map(invert),
  lights: DARK.lights.map(invert),
};

/** Sits behind the gallery: render it before the gallery, which must have a transparent background. */
export function ThemedTubes() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.dataset.theme === "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  const palette = dark ? DARK : LIGHT;
  return (
    <TubesCursor
      className={"z-0 " + (dark ? "mix-blend-screen" : "mix-blend-difference")}
      colors={palette.colors}
      lightColors={palette.lights}
    />
  );
}
