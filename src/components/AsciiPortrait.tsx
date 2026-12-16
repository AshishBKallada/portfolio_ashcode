"use client";

import { useEffect, useRef } from "react";

/**
 * Half-block ASCII portrait (after 21st.dev/community/ascii, "halfblocks" mode).
 *
 * Pipeline, per frame:
 *  1. The photo is cover-fitted into a tiny buffer: one pixel per half-block
 *     (each cell is CELL wide and 2 × CELL tall, split into two halves).
 *  2. Each half's luminance gets contrast and a few tone steps, then a
 *     flicker: a soft global pulse plus random cells blinking.
 *  3. Luminance is mapped to the home images' duotone (ink ↔ paper, read
 *     from the theme's --tint and --bg), and the buffer is scaled up with no
 *     smoothing, so every half-block is a crisp square.
 *  4. Post: scan lines, a light bloom and a vignette.
 */

const CELL = 4; // px per half-block
const CONTRAST = 1.35;
const LEVELS = 10; // tone steps, for the blocky ASCII look
const FPS = 18;
const FLICKER = 0.6; // animIntensity 60
const SCANLINES = 0.45;
const VIGNETTE = 0.35;
const BLOOM = 0.12;

type RGB = [number, number, number];

function parseColor(value: string): RGB {
  const c = document.createElement("canvas").getContext("2d")!;
  c.fillStyle = value.trim() || "#000";
  const hex = c.fillStyle as string; // normalised to #rrggbb
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export function AsciiPortrait({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const img = new Image();
    img.src = src;

    const buf = document.createElement("canvas");
    const bctx = buf.getContext("2d", { willReadFrequently: true })!;
    const out = document.createElement("canvas");
    const octx = out.getContext("2d")!;

    let lum = new Float32Array(0);
    let cols = 0;
    let rows = 0;
    let ink: RGB = [22, 32, 107];
    let paper: RGB = [252, 252, 252];
    let raf = 0;
    let last = 0;
    let visible = true;

    const readTheme = () => {
      const css = getComputedStyle(document.documentElement);
      const tint = parseColor(css.getPropertyValue("--tint"));
      const bg = parseColor(css.getPropertyValue("--bg"));
      const dark = document.documentElement.dataset.theme === "dark";
      // Light: shadows in navy, highlights fade to the page.
      // Dark: the page is the shadow, highlights glow in a pale tint.
      ink = dark ? bg : tint;
      paper = dark ? mix(tint, [255, 255, 255], 0.72) : bg;
    };

    /** Cover-fit the photo into the half-block buffer and keep its luminance. */
    const sample = () => {
      if (!img.complete || !img.naturalWidth) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      buf.width = out.width = cols;
      buf.height = out.height = rows;

      const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      bctx.imageSmoothingQuality = "high";
      bctx.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);

      const px = bctx.getImageData(0, 0, cols, rows).data;
      lum = new Float32Array(cols * rows);
      for (let i = 0; i < lum.length; i++) {
        const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
        lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      }
      // Auto levels (2nd–98th percentile) so a dark photo still spans the
      // full duotone, like the home images, then the contrast boost.
      const sorted = Float32Array.from(lum).sort();
      const lo = sorted[Math.floor(sorted.length * 0.02)];
      const hi = sorted[Math.floor(sorted.length * 0.98)];
      const span = Math.max(0.05, hi - lo);
      for (let i = 0; i < lum.length; i++) {
        let l = (lum[i] - lo) / span;
        l = (l - 0.5) * CONTRAST + 0.5;
        lum[i] = Math.min(1, Math.max(0, l));
      }
    };

    const draw = (t: number) => {
      if (!lum.length) return;
      const data = octx.createImageData(cols, rows);
      const d = data.data;
      const pulse = reduced ? 0 : Math.sin(t * 0.004) * 0.03 * FLICKER;
      const blinkRate = reduced ? 0 : 0.012 * FLICKER;

      for (let i = 0; i < lum.length; i++) {
        let l = lum[i] + pulse;
        if (blinkRate && Math.random() < blinkRate) l += (Math.random() - 0.5) * 0.5 * FLICKER;
        l = Math.round(Math.min(1, Math.max(0, l)) * (LEVELS - 1)) / (LEVELS - 1);
        const c = mix(ink, paper, l);
        const o = i * 4;
        d[o] = c[0];
        d[o + 1] = c[1];
        d[o + 2] = c[2];
        d[o + 3] = 255;
      }
      octx.putImageData(data, 0, 0);

      const W = canvas.width;
      const H = canvas.height;
      const cell = W / cols;

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.filter = "none";
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(out, 0, 0, cols * cell, rows * cell);

      // Bloom: a blurred copy of the highlights, screened on top.
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = BLOOM;
      ctx.filter = `blur(${Math.round(cell * 2)}px)`;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(out, 0, 0, cols * cell, rows * cell);
      ctx.filter = "none";
      ctx.globalCompositeOperation = "source-over";

      // Scan lines: a thin dark line between every row of half-blocks.
      ctx.globalAlpha = SCANLINES * 0.35;
      ctx.fillStyle = `rgb(${ink[0]},${ink[1]},${ink[2]})`;
      for (let y = cell - Math.max(1, cell * 0.25); y < H; y += cell) {
        ctx.fillRect(0, y, W, Math.max(1, cell * 0.25));
      }

      // Vignette: edges sink toward the ink colour.
      ctx.globalAlpha = 1;
      const page = `${ink[0]},${ink[1]},${ink[2]}`;
      const g = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.25, W / 2, H * 0.45, Math.max(W, H) * 0.72);
      g.addColorStop(0, `rgba(${page},0)`);
      g.addColorStop(1, `rgba(${page},${VIGNETTE})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 1000 / FPS) return;
      last = t;
      draw(t);
    };

    const start = () => {
      readTheme();
      sample();
      draw(performance.now());
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    if (img.complete) start();
    else img.onload = start;

    const ro = new ResizeObserver(() => {
      sample();
      draw(performance.now());
    });
    ro.observe(canvas);

    const mo = new MutationObserver(() => {
      readTheme();
      draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      img.onload = null;
    };
  }, [src]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
