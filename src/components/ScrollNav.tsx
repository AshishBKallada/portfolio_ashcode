"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Pixels of scroll in one direction before the bar reacts. */
const THRESHOLD = 6;

/**
 * A top bar that stays pinned, slides away while the page scrolls down and
 * comes back as soon as it scrolls up. Always shown near the top.
 */
export function ScrollNav({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const dy = y - last;
      if (y < 80) setHidden(false);
      else if (dy > THRESHOLD) setHidden(true);
      else if (dy < -THRESHOLD) setHidden(false);
      if (Math.abs(dy) > THRESHOLD || y < 80) last = y;
      setRaised(y > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`pg-top pg-nav${hidden ? " is-hidden" : ""}${raised ? " is-raised" : ""}`}>
      {children}
    </header>
  );
}
