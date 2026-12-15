"use client";

import { useEffect, useState } from "react";
import TubesCursor from "@/components/ui/tubes-cursor";

/*
 * The tubes renderer paints an opaque black background, so the canvas is blended
 * into the page instead of covering it:
 * - dark theme: `screen` drops the black and keeps the glow, so the real navy
 *   palette is used;
 * - light theme: `difference` over a light page shows each colour inverted, so
 *   the palette is pre-inverted and the trail still reads as navy.
 */
const DARK = {
  colors: ["#2a3aa8", "#5b6cff", "#8fa2ff"],
  lights: ["#8fa2ff", "#2a3aa8", "#c7d0ff", "#5b6cff"],
};
const LIGHT = {
  colors: ["#e9df94", "#d5c557", "#a49300"],
  lights: ["#705d00", "#d5c557", "#382f00", "#e9df94"],
};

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
      className={"z-[90] " + (dark ? "mix-blend-screen" : "mix-blend-difference")}
      colors={palette.colors}
      lightColors={palette.lights}
    />
  );
}
