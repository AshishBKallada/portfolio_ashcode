"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Props = { prevHref: string; nextHref: string };

/** Horizontal distance (px) a swipe must travel to change project. */
const TOUCH_MIN = 60;
/** Accumulated trackpad deltaX that counts as one swipe. */
const WHEEL_MIN = 90;
/** A gap this long (ms) between wheel events ends a trackpad gesture. */
const GESTURE_GAP_MS = 240;
/** Shortest time between two project changes from touch or keys. */
const COOLDOWN_MS = 500;

/**
 * Kept outside the component so it survives the page change: the trackpad's
 * momentum keeps sending events after the new project mounts, and those must
 * still count as the gesture that already moved one project.
 */
const gesture = { lastAt: 0, used: false, acc: 0, lockedUntil: 0 };

/**
 * Swipe left for the next project, right for the previous one: touch,
 * trackpad two-finger swipes and the arrow keys all work.
 */
export function SwipeNav({ prevHref, nextHref }: Props) {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(prevHref);
    router.prefetch(nextHref);

    const go = (dir: 1 | -1) => {
      const now = performance.now();
      if (now < gesture.lockedUntil) return;
      gesture.lockedUntil = now + COOLDOWN_MS;
      router.push(dir === 1 ? nextHref : prevHref, {
        transitionTypes: [dir === 1 ? "project-next" : "project-prev"],
      });
    };

    // Touch
    let sx = 0;
    let sy = 0;
    let tracking = false;
    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      tracking = true;
    };
    const onEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (Math.abs(dx) > TOUCH_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    };

    // Trackpad: content follows the fingers, so fingers moving left (deltaX > 0)
    // means "next". One continuous stream of events, momentum included, is one
    // gesture and moves one project at most, however long the swipe.
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const fresh = now - gesture.lastAt > GESTURE_GAP_MS;
      gesture.lastAt = now;
      if (fresh) {
        gesture.used = false;
        gesture.acc = 0;
      }
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (gesture.used) return;
      gesture.acc += e.deltaX;
      if (Math.abs(gesture.acc) > WHEEL_MIN) {
        gesture.used = true;
        const dir = gesture.acc > 0 ? 1 : -1;
        gesture.acc = 0;
        gesture.lockedUntil = 0;
        go(dir);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };

    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    // Stops the browser's own back/forward swipe while on a project page.
    const root = document.documentElement;
    const prevOverscroll = root.style.overscrollBehaviorX;
    root.style.overscrollBehaviorX = "none";

    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      root.style.overscrollBehaviorX = prevOverscroll;
    };
  }, [router, prevHref, nextHref]);

  return null;
}
