// The ink pen of the sumi style: strokes with uneven width, layered lines, hatching and drops.
import { EMPTY, LineString, Polygon, circle, enumerate, radians, degrees, range, rotate, scale, translate, union } from "./geometry.js";
import { Random } from "./random.js";

export const daire = (x, y, r, a0 = 0, a1 = 360, n = 40, b = 1) =>
  range(n + 1).map((i) => { const a = radians(a0 + ((a1 - a0) * i) / n); return [x + r * Math.cos(a), y + r * b * Math.sin(a)]; });

const slope = (v) => v.map((_, i) => i === 0 ? v[1] - v[0] : i === v.length - 1 ? v[i] - v[i - 1] : (v[i + 1] - v[i - 1]) / 2);
function lookup(at, keys, values) {
  if (at >= keys.at(-1)) return values.at(-1);
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1] <= at) i++;
  return ((values[i + 1] - values[i]) / (keys[i + 1] - keys[i])) * (at - keys[i]) + values[i];
}

class Pen {
  constructor(seed) { this.r = new Random(seed); }
  wave(n) {
    const q = range(n).map((i) => [this.r.uniform(0.6, 1) / (i + 1), this.r.uniform(0.6, 1.4) * (i + 1), this.r.uniform(0, 6.3)]);
    return (t) => q.reduce((s, [a, f, p]) => s + a * Math.sin(6.283 * f * t + p), 0) / 1.6;
  }
  // one stroke
  cek(pts, w, amp = 0.5, before = 0, after = 0, tip = 0.12) {
    const extend = (a, b, by) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); return [a[0] + ((a[0] - b[0]) / d) * Math.max(by, 0.01), a[1] + ((a[1] - b[1]) / d) * Math.max(by, 0.01)]; };
    const p = [extend(pts[0], pts[1], before), ...pts, extend(pts.at(-1), pts.at(-2), after)];
    const run = [0];
    for (let i = 1; i < p.length; i++) run.push(run[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const L = run.at(-1), n = Math.max(8, Math.trunc(L / 0.8)), t = range(n + 1).map((i) => i / n);
    const x = t.map((u) => lookup(u * L, run, p.map((q) => q[0]))), y = t.map((u) => lookup(u * L, run, p.map((q) => q[1])));
    const dx = slope(x), dy = slope(y), f = this.wave(3), g = this.wave(5), peak = this.r.uniform(0.2, 0.6), left = [], right = [];
    for (const [i, u] of enumerate(t)) {
      const m = Math.hypot(dx[i], dy[i]) + 1e-9, o = amp * f(u);
      const h = Math.max(0.06, (w / 2) * (1 + 0.42 * g(u)) * Math.min(1, u < peak ? tip + (u / peak) ** 0.7 : tip + ((1 - u) / (1 - peak)) ** 0.55));
      const nx = -dy[i] / m, ny = dx[i] / m;
      left.push([x[i] + nx * (o + h), y[i] + ny * (o + h)]);
      right.push([x[i] + nx * (o - h), y[i] + ny * (o - h)]);
    }
    return Polygon([...left, ...right.reverse()]).buffer(0);
  }
  // a line drawn several times
  hat(pts, w, layers = 3, amp = 0.45, over = 2.2) {
    const { r } = this;
    const first = [r.uniform(0, over * 0.6), r.uniform(0.3, over)];
    const o = [this.cek(pts, w, amp, ...first)];
    for (const _ of range(layers - 1)) {
      let q = pts.map(([x, y]) => [x + r.uniform(-0.75, 0.75), y + r.uniform(-0.75, 0.75)]);
      if (r.random() < 0.5) q = q.reverse();
      const width = w * r.uniform(0.22, 0.5), a = r.uniform(0, over), b = r.uniform(0, over * 1.7);
      o.push(this.cek(q, width, amp * 1.5, a, b, 0.05));
    }
    return union(o);
  }
  // hatching inside a shape
  kara(shape, angle, gap = 1.1, w = 1.5, over = 1.4) {
    const { r } = this, c = shape.centroid, turned = rotate(shape, -angle, [c.x, c.y]), [x0, y0, x1, y1] = turned.bounds, o = [];
    for (let y = y0; y < y1; y += gap * r.uniform(0.65, 1.3)) {
      for (const l of LineString([[x0 - 1, y], [x1 + 1, y]]).intersection(turned).geoms) {
        if (l.isEmpty || !(l.length > 0.7)) continue;
        const a = l.coords[0], b = l.coords.at(-1), p = [[a[0], a[1] + r.uniform(-0.7, 0.7)], [b[0], b[1] + r.uniform(-0.7, 0.7)]];
        const width = w * r.uniform(0.6, 1.25), before = -0.2 + over * 1.3 * r.random() ** 4, after = -0.2 + over * 2 * r.random() ** 4;
        o.push(this.cek(p, width, 0.35, before, after, 0.25));
      }
    }
    return o.length ? rotate(union(o), angle, [c.x, c.y]) : EMPTY;
  }
  // drops
  sic(x, y, n, spread = 5) {
    const { r } = this;
    return union(range(n).map(() => {
      const a = r.uniform(0, 6.3), d = r.uniform(1, spread), s = r.choice([0.25, 0.3, 0.4, 0.55, 0.85]);
      return translate(rotate(scale(circle(0, 0, s * r.uniform(1, 2.1), s), 1, 1), degrees(a)), x + d * Math.cos(a), y + d * Math.sin(a));
    }));
  }
}
export const Kalem = (seed) => new Pen(seed);
