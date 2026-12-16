/**
 * Cloth simulation for the home page's photo strip. Each poster is a
 * stretched membrane of (SEG_X + 1) x (SEG_Y + 1) points.
 *
 * Taken from the 21st.dev cloth works gallery (@kedhareswer/cloth-works-gallery);
 * only the simulation is kept, ClothLayer does the drawing.
 */

/** How free a point of the cloth is: 0 at the poster's middle, 1 at its corners. */
export function edgeWeight(u: number, v: number) {
  const x = Math.abs(u - 0.5) * 2
  const y = Math.abs(v - 0.5) * 2
  return Math.min(1, 0.78 * Math.pow(x, 1.4) + 0.32 * y * y)
}
export const SEG_X = 16
export const SEG_Y = 18

/**
 * A poster as a stretched membrane: every vertex is pulled back to its flat
 * rest position (hard in the middle, soft at the edges), coupled to its
 * neighbours so a push travels across as a wave, and damped so it settles in
 * about a second. Motion of the row drags the free edges behind and makes
 * them flutter; the cursor pushes the surface where it passes.
 */
export class Cloth {
  n = (SEG_X + 1) * (SEG_Y + 1)
  off = new Float32Array(this.n * 3)
  vel = new Float32Array(this.n * 3)
  k = new Float32Array(this.n)
  e = new Float32Array(this.n)
  u = new Float32Array(this.n)
  v = new Float32Array(this.n)
  lap = new Float32Array(this.n * 3)
  awake = 1

  constructor() {
    for (let j = 0; j <= SEG_Y; j++) {
      for (let i = 0; i <= SEG_X; i++) {
        const p = j * (SEG_X + 1) + i
        const u = i / SEG_X
        const v = j / SEG_Y
        const e = edgeWeight(u, v)
        this.u[p] = u
        this.v[p] = v
        this.e[p] = e
        this.k[p] = 150 * (1 - 0.88 * e)
      }
    }
  }

  step(dt: number, s: { w: number; h: number; vx: number; ax: number; t: number; seed: number; hx: number; hy: number; hf: number; hvx: number; hvy: number }) {
    const { off, vel, lap, k, e, u, v } = this
    const W = SEG_X + 1
    const C = 560
    const D = 4.4
    const scale = s.w / 260
    const speed = Math.min(Math.abs(s.vx), 4200)
    const dir = s.vx < 0 ? -1 : 1
    for (let j = 0; j <= SEG_Y; j++) {
      for (let i = 0; i <= SEG_X; i++) {
        const p = j * W + i
        for (let c = 0; c < 3; c++) {
          const o = off[p * 3 + c]
          let sum = 0
          let deg = 0
          if (i > 0) { sum += off[(p - 1) * 3 + c]; deg++ }
          if (i < SEG_X) { sum += off[(p + 1) * 3 + c]; deg++ }
          if (j > 0) { sum += off[(p - W) * 3 + c]; deg++ }
          if (j < SEG_Y) { sum += off[(p + W) * 3 + c]; deg++ }
          lap[p * 3 + c] = sum - deg * o
        }
      }
    }
    let energy = 0
    const hr2 = (s.w * 0.32) * (s.w * 0.32)
    for (let p = 0; p < this.n; p++) {
      const ep = e[p]
      const x3 = p * 3
      let axx = -k[p] * off[x3] + C * lap[x3] - D * vel[x3]
      let ayy = -k[p] * off[x3 + 1] + C * lap[x3 + 1] - D * vel[x3 + 1]
      let azz = -k[p] * off[x3 + 2] + C * lap[x3 + 2] - D * vel[x3 + 2]
      // the row's motion: free edges trail behind and the cloth yaws into it
      axx += (-1.3 * s.vx - 0.12 * s.ax) * ep
      ayy += 0.35 * speed * ep * Math.sin(u[p] * 5.2 + s.t * 7 + s.seed)
      azz += 6.5 * speed * ep * Math.sin(5.4 * u[p] * dir + 2.2 * v[p] - s.t * 9.5 + s.seed) * scale
      azz += 1.1 * s.vx * (u[p] - 0.5) * 2
      // the cursor pushes the surface where it passes
      if (s.hf > 0) {
        const dx = (u[p] - 0.5) * s.w - s.hx
        const dy = (0.5 - v[p]) * s.h - s.hy
        const d2 = (dx * dx + dy * dy) / hr2
        if (d2 < 6) {
          // brushed along with the cursor, and rippled outwards from it
          const g = Math.exp(-d2) * (0.35 + ep)
          axx += s.hvx * 7.5 * g
          ayy += s.hvy * 7.5 * g
          azz += s.hf * g * Math.sin(Math.sqrt(d2) * 5 - s.t * 13)
        }
      }
      vel[x3] += axx * dt
      vel[x3 + 1] += ayy * dt
      vel[x3 + 2] += azz * dt
      energy += vel[x3] * vel[x3] + vel[x3 + 1] * vel[x3 + 1] + vel[x3 + 2] * vel[x3 + 2]
    }
    const lim = s.w * 0.42
    for (let q = 0; q < this.n * 3; q++) {
      let o = off[q] + vel[q] * dt
      if (o > lim) { o = lim; vel[q] *= 0.5 }
      else if (o < -lim) { o = -lim; vel[q] *= 0.5 }
      off[q] = o
      energy += o * o * 0.5
    }
    this.awake = energy / this.n
  }

  settle() {
    this.off.fill(0)
    this.vel.fill(0)
    this.awake = 0
  }
}
