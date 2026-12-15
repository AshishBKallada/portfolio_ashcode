"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

/**
 * Adapted from 21st.dev @deliverwebsite/roller-blind-announcement-bar.
 * Local changes: colours come from the site theme (--fg, --bg, --tint, --muted)
 * so it flips with dark mode; it overlays the page instead of pushing it down;
 * the cord position is configurable; an optional second link.
 */

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

// How far the bead must be pulled, in px, before letting go works the blind.
const PULL_AT = 36;
const MAX_PULL = 70;
const CORD = 28;

export interface AnnouncementPullCordProps {
  message: string;
  action: { label: string; href: string };
  /** Quieter second link next to the main action. */
  secondary?: { label: string; href: string };
  // The bead's name for screen readers, closed and open.
  pullLabel: string;
  closeLabel: string;
  /** Where the cord hangs. Defaults to the top-right corner. */
  cordClassName?: string;
  className?: string;
}

// An announcement on a roller blind. A cord with a bead hangs from the top of the page; pull the bead down and let go,
// and the blind drops with the message on it while the cord springs back. Pull again to roll it up. The bead is a
// button too, so a click or a key works it, and with reduced motion the blind just appears.
export function AnnouncementPullCord({
  message,
  action,
  secondary,
  pullLabel,
  closeLabel,
  cordClassName = "right-6",
  className,
}: AnnouncementPullCordProps) {
  const [isDown, setIsDown] = useState(false);
  const pull = useMotionValue(0);
  // The cord stretches with a transform as the bead is pulled, rather than by changing its height.
  const cordStretch = useTransform(pull, (value) => (CORD + value) / CORD);
  const isReduced = useReducedMotion();
  const wasDragged = useRef(false);

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence initial={false}>
        {isDown ? (
          <motion.div
            key="blind"
            initial={isReduced ? { opacity: 0 } : { scaleY: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={isReduced ? { opacity: 0 } : { scaleY: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ originY: 0 }}
            className="overflow-hidden bg-[var(--fg)] text-[var(--bg)] shadow-md"
          >
            <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-16 py-3 text-sm">
              <p className="font-medium">{message}</p>
              <div className="flex shrink-0 items-center gap-3">
                <a
                  href={action.href}
                  className="rounded-full bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-[var(--bg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--fg)]"
                >
                  {action.label}
                </a>
                {secondary ? (
                  <a
                    href={secondary.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs underline-offset-4 opacity-70 outline-none hover:underline hover:opacity-100 focus-visible:underline"
                  >
                    {secondary.label}
                  </a>
                ) : null}
              </div>
            </div>
            <span aria-hidden className="block h-1.5 bg-[var(--tint)] shadow-inner" />
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className={cn("absolute flex flex-col items-center", cordClassName, isDown ? "top-full" : "top-0")}>
        <motion.span aria-hidden style={{ scaleY: cordStretch, originY: 0 }} className="h-7 w-px bg-[var(--muted)]" />
        <motion.button
          type="button"
          aria-label={isDown ? closeLabel : pullLabel}
          aria-expanded={isDown}
          drag="y"
          dragConstraints={{ top: 0, bottom: MAX_PULL }}
          dragElastic={0.1}
          dragSnapToOrigin
          onDrag={(_, info) => pull.set(Math.max(info.offset.y, 0))}
          onDragStart={() => (wasDragged.current = true)}
          onDragEnd={(_, info) => {
            pull.set(0);
            if (info.offset.y > PULL_AT) setIsDown((value) => !value);
          }}
          onClick={() => {
            if (wasDragged.current) {
              wasDragged.current = false;
              return;
            }
            setIsDown((value) => !value);
          }}
          whileHover={{ scale: 1.1 }}
          style={{ background: "radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--tint) 45%, white), var(--tint) 70%)" }}
          className="size-4 cursor-grab touch-none rounded-full shadow-md ring-1 ring-[color-mix(in_srgb,var(--fg)_25%,transparent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 active:cursor-grabbing"
        />
      </div>
    </div>
  );
}
