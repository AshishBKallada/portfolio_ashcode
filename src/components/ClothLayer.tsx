"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Cloth, SEG_X, SEG_Y } from "@/components/cloth";

type Props = {
  /** The vertical strip whose `.shot` figures are drawn as cloth. */
  stripRef: RefObject<HTMLDivElement | null>;
  /** Image per project, indexed by each figure's `data-i`. */
  images: string[];
};

/** How far the canvas reaches past the strip on each side, for flapping edges. */
const BLEED = 64;

const VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vN;
void main() {
  vUv = uv;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

/**
 * The photo, cover-cropped and zoomed, then printed two-tone (grey lifted to
 * the navy tint) until it is focused, then shaded by how each fold turns from
 * a light up and to the right, as in the cloth gallery.
 */
const FRAG = /* glsl */ `
uniform sampler2D uMap;
uniform vec2 uRepeat;
uniform vec2 uOffset;
uniform float uZoom;
uniform float uColor;
uniform float uOpacity;
uniform vec3 uTint;
varying vec2 vUv;
varying vec3 vN;
void main() {
  // the cloth runs along the strip, so its u axis is the picture's vertical
  vec2 uv = vec2(vUv.y, 1.0 - vUv.x);
  uv = (uv - 0.5) / uZoom + 0.5;
  vec4 tex = texture2D(uMap, uv * uRepeat + uOffset);
  vec3 c = tex.rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float g = clamp(((l - 0.5) * 1.2 + 0.5) * 1.05, 0.0, 1.0);
  vec3 duo = max(vec3(g), uTint);
  c = mix(duo, c, uColor);
  vec3 fn = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 fl = normalize(vec3(0.35, 0.55, 1.0));
  float fs = clamp(0.3 + 0.7 * dot(fn, fl) / fl.z, 0.38, 1.12);
  c *= gl_FrontFacing ? fs : fs * 0.78;
  gl_FragColor = vec4(c, uOpacity);
  #include <colorspace_fragment>
}`;

type Card = {
  el: HTMLElement;
  mesh: THREE.Mesh;
  geo: THREE.PlaneGeometry;
  mat: THREE.ShaderMaterial;
  cloth: Cloth;
  seed: number;
  color: number;
};

function parseColor(css: string): THREE.Color {
  const c = new THREE.Color();
  try {
    c.setStyle(css.trim() || "#16206b");
  } catch {
    c.set("#16206b");
  }
  return c;
}

/**
 * Draws the strip's photos in WebGL as cloth: scrolling makes them trail and
 * flutter, the cursor ripples whichever one it crosses, and they settle flat
 * when still. The DOM figures stay for layout, hover, captions and clicks;
 * only their pictures are hidden while this layer runs.
 */
export function ClothLayer({ stripRef, images }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const strip = stripRef.current;
    const wrap = canvas?.parentElement;
    // Tells the first-load Loader the home page is ready to show (see Loader.tsx).
    const ready = () => {
      if (window.__clothReady) return;
      window.__clothReady = true;
      window.dispatchEvent(new Event("cloth:ready"));
    };
    if (!canvas || !strip || !wrap) return ready();

    const wide = window.matchMedia("(min-width: 761px)");
    const reducedQ = window.matchMedia("(prefers-reduced-motion: reduce)");

    let gl: THREE.WebGLRenderer;
    try {
      gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return ready();
    }
    gl.setClearColor(0x000000, 0);
    gl.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 10, 10000);

    const loader = new THREE.TextureLoader();
    // Ready once every texture has arrived or failed, and the next frame has drawn them.
    let pending = images.length;
    const settle = () => {
      pending -= 1;
      if (pending <= 0) requestAnimationFrame(() => requestAnimationFrame(ready));
    };
    if (!pending) ready();
    const textures = images.map((src) => {
      // Through the Next image optimizer: resized to 750px and served as AVIF/WebP,
      // instead of the full-size original.
      const t = loader.load(`/_next/image?url=${encodeURIComponent(src)}&w=750&q=75`, settle, undefined, settle);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    });

    const tint = { value: parseColor(getComputedStyle(document.documentElement).getPropertyValue("--tint")) };
    const readTint = () => {
      tint.value.copy(parseColor(getComputedStyle(document.documentElement).getPropertyValue("--tint")));
    };
    const themeObserver = new MutationObserver(readTint);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const cards: Card[] = [];
    strip.querySelectorAll<HTMLElement>(".shot").forEach((el, n) => {
      const i = Number(el.dataset.i);
      const tex = textures[i];
      if (!tex) return;
      const geo = new THREE.PlaneGeometry(1, 1, SEG_X, SEG_Y);
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        side: THREE.DoubleSide,
        transparent: true,
        uniforms: {
          uMap: { value: tex },
          uRepeat: { value: new THREE.Vector2(1, 1) },
          uOffset: { value: new THREE.Vector2(0, 0) },
          uZoom: { value: 1.02 },
          uColor: { value: 0 },
          uOpacity: { value: 1 },
          uTint: tint,
        },
      });
      const mesh = new THREE.Mesh(geo, mat);
      // cloth x runs down the strip
      mesh.rotation.z = -Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      cards.push({ el, mesh, geo, mat, cloth: new Cloth(), seed: n * 1.7, color: 0 });
    });

    let W = 1;
    let H = 1;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      W = Math.max(1, r.width + BLEED * 2);
      H = Math.max(1, r.height);
      gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      gl.setSize(W, H, false);
      camera.aspect = W / H;
      camera.position.set(0, 0, H / 2 / Math.tan((22.5 * Math.PI) / 180));
      camera.far = camera.position.z * 4;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const hover = { x: 0, y: 0, inside: false, speed: 0, vx: 0, vy: 0, lastX: 0, lastY: 0, lastT: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = performance.now();
      const dt = Math.max(8, now - hover.lastT) / 1000;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (hover.inside && inside) {
        const sp = Math.hypot(x - hover.lastX, y - hover.lastY) / dt;
        hover.speed = Math.max(hover.speed, Math.min(sp, 2600));
        const k = sp > 2600 ? 2600 / sp : 1;
        hover.vx = ((x - hover.lastX) / dt) * k;
        hover.vy = ((y - hover.lastY) / dt) * k;
      }
      Object.assign(hover, { x, y, inside, lastX: x, lastY: y, lastT: now });
    };
    const onLeave = () => {
      hover.inside = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let on = false;
    const setOn = (v: boolean) => {
      if (v === on) return;
      on = v;
      wrap.classList.toggle("gl-on", v);
      if (!v) gl.clear();
    };

    let frame = 0;
    let last = performance.now();
    let t = 0;
    let lastScroll = strip.scrollTop;
    let vSmooth = 0;
    let aSmooth = 0;
    let prevV = 0;

    const tick = () => {
      frame = requestAnimationFrame(tick);
      const now = performance.now();
      const dtFrame = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dtFrame;

      setOn(wide.matches);
      if (!on) return;
      const reduced = reducedQ.matches;

      // Velocity of the photos on screen, down positive. The strip's seamless
      // loop jumps scrollTop by a whole set: those jumps are not motion.
      let ds = strip.scrollTop - lastScroll;
      lastScroll = strip.scrollTop;
      if (Math.abs(ds) > strip.clientHeight) ds = 0;
      const v = dtFrame > 0 ? -ds / dtFrame : 0;
      vSmooth += (v - vSmooth) * Math.min(1, dtFrame * 14);
      const a = dtFrame > 0 ? (vSmooth - prevV) / dtFrame : 0;
      prevV = vSmooth;
      aSmooth += (a - aSmooth) * Math.min(1, dtFrame * 10);
      hover.speed *= Math.exp(-dtFrame * 7);
      hover.vx *= Math.exp(-dtFrame * 7);
      hover.vy *= Math.exp(-dtFrame * 7);

      const sub = Math.max(1, Math.ceil(dtFrame / (1 / 120)));
      const dt = dtFrame / sub;
      const origin = canvas.getBoundingClientRect();
      const ease = 1 - Math.exp(-dtFrame / 0.18);

      for (const c of cards) {
        const r = (c.el.firstElementChild as HTMLElement | null)?.getBoundingClientRect();
        if (!r) continue;
        const cx = r.left - origin.left + r.width / 2;
        const cy = r.top - origin.top + r.height / 2;
        const visible = r.bottom > origin.top - r.height && r.top < origin.bottom + r.height;
        c.mesh.visible = visible;
        if (!visible) continue;

        // cloth frame: x along the strip (the card's height), y across it
        const w = r.height;
        const h = r.width;

        const focused = c.el.classList.contains("is-focus") || c.el.matches(":hover");
        c.color += ((focused ? 1 : 0) - c.color) * (reduced ? 1 : ease);
        const u = c.mat.uniforms;
        u.uColor.value = c.color;
        u.uZoom.value = 1.02 + 0.04 * c.color;

        // cover crop: the picture is landscape, the card is landscape too
        const img = u.uMap.value.image as { width?: number; height?: number } | undefined;
        if (img?.width && img.height) {
          const ia = img.width / img.height;
          const ca = r.width / r.height;
          if (ia > ca) {
            u.uRepeat.value.set(ca / ia, 1);
            u.uOffset.value.set((1 - ca / ia) / 2, 0);
          } else {
            u.uRepeat.value.set(1, ia / ca);
            u.uOffset.value.set(0, (1 - ia / ca) / 2);
          }
        }

        if (!reduced) {
          let hf = 0;
          let hx = 0;
          let hy = 0;
          let hvx = 0;
          let hvy = 0;
          if (hover.inside && hover.speed > 20) {
            const dx = hover.x - cx;
            const dy = hover.y - cy;
            hx = dy;
            hy = dx;
            if (Math.abs(hx) < w * 0.75 && Math.abs(hy) < h * 0.75) {
              hf = hover.speed * 26;
              hvx = hover.vy;
              hvy = hover.vx;
            }
          }
          const moving = Math.abs(vSmooth) > 4 || Math.abs(aSmooth) > 40 || hf > 0;
          if (moving || c.cloth.awake > 0.02) {
            for (let s = 0; s < sub; s++) {
              c.cloth.step(dt, { w, h, vx: vSmooth, ax: aSmooth, t, seed: c.seed, hx, hy, hf, hvx, hvy });
            }
          } else if (c.cloth.awake > 0) {
            c.cloth.settle();
          }
        } else if (c.cloth.awake > 0) {
          c.cloth.settle();
        }

        const pos = c.geo.attributes.position as THREE.BufferAttribute;
        const arr = pos.array as Float32Array;
        const o = c.cloth.off;
        for (let p = 0; p < c.cloth.n; p++) {
          arr[p * 3] = (c.cloth.u[p] - 0.5) * w + o[p * 3];
          arr[p * 3 + 1] = (0.5 - c.cloth.v[p]) * h + o[p * 3 + 1];
          arr[p * 3 + 2] = o[p * 3 + 2];
        }
        pos.needsUpdate = true;
        c.geo.computeVertexNormals();
        c.mesh.position.set(cx - W / 2, H / 2 - cy, 0);
      }
      gl.render(scene, camera);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      wrap.classList.remove("gl-on");
      for (const c of cards) {
        c.geo.dispose();
        c.mat.dispose();
      }
      for (const tx of textures) tx.dispose();
      gl.dispose();
    };
  }, [stripRef, images]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute top-0 -left-16 z-0 h-full w-[calc(100%+128px)] max-md:hidden" aria-hidden="true" />;
}
