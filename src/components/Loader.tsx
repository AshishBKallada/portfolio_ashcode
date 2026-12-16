"use client";

import { useEffect, useState } from "react";

/** Longest the loader waits before getting out of the way regardless. */
const MAX_MS = 4000;

/**
 * A minimal first-load screen: the page colour, a hairline that fills as the
 * page's images arrive, and a small percentage. It fades out once the window
 * has loaded (or after MAX_MS) and then leaves the DOM.
 */
export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(1);
      setTimeout(() => setDone(true), 250);
    };

    const count = () => {
      const imgs = Array.from(document.images);
      if (!imgs.length) return 0;
      return imgs.filter((i) => i.complete).length / imgs.length;
    };

    const timer = setInterval(() => {
      // never jump backwards, and hold just short of full until load fires
      setProgress((p) => Math.max(p, Math.min(0.95, count())));
    }, 120);

    // On the home page the cloth layer loads after the window does (three.js
    // is split out), so the loader also waits for it; MAX_MS still caps both.
    let loaded = document.readyState === "complete";
    let cloth = window.location.pathname !== "/" || !!window.__clothReady;
    const tryFinish = () => {
      if (loaded && cloth) finish();
    };
    const onLoad = () => {
      loaded = true;
      tryFinish();
    };
    const onCloth = () => {
      cloth = true;
      tryFinish();
    };
    window.addEventListener("load", onLoad, { once: true });
    window.addEventListener("cloth:ready", onCloth, { once: true });
    tryFinish();
    const cap = setTimeout(finish, MAX_MS);

    return () => {
      clearInterval(timer);
      clearTimeout(cap);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("cloth:ready", onCloth);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    // The page underneath is now visible: let it start its intro motion.
    window.__loaderDone = true;
    window.dispatchEvent(new Event("loader:done"));
    const t = setTimeout(() => setGone(true), 600);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  const pct = Math.round(progress * 100);
  return (
    <div
      className={`fixed inset-0 z-1000 flex flex-col items-center justify-center gap-2.5 bg-bg text-muted transition-opacity duration-600 ${done ? "pointer-events-none opacity-0" : ""}`}
      // Its own view-transition layer, kept above the page's (see globals.css).
      style={{ viewTransitionName: "loader" }}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="h-px w-[min(160px,40vw)] overflow-hidden bg-fg/12">
        <span
          className="block h-full origin-left bg-fg transition-transform duration-300"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <span className="text-[11px] tracking-[0.08em] tabular-nums">{String(pct).padStart(3, "0")}</span>
    </div>
  );
}
