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

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = setTimeout(finish, MAX_MS);

    return () => {
      clearInterval(timer);
      clearTimeout(cap);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 600);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  const pct = Math.round(progress * 100);
  return (
    <div className={`loader${done ? " is-done" : ""}`} role="status" aria-live="polite" aria-label="Loading">
      <div className="loader-line">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <span className="loader-pct">{String(pct).padStart(3, "0")}</span>
    </div>
  );
}
