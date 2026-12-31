// Shapes for the icon generator. A small layer over GEOS (geos-wasm).
import initGeos from "geos-wasm";

const geos = await initGeos();
const heap = geos.Module;
const NAMES = { 1: "Point", 2: "LineString", 3: "Polygon", 4: "MultiPoint", 5: "MultiLineString", 6: "MultiPolygon", 7: "GeometryCollection" };
const CODES = Object.fromEntries(Object.entries(NAMES).map(([k, v]) => [v, +k]));

export const range = (n) => Array.from({ length: n }, (_, i) => i);
export const enumerate = (list) => list.map((v, i) => [i, v]);
export const zip = (a, b) => a.slice(0, b.length).map((v, i) => [v, b[i]]);
export const mod = (a, b) => ((a % b) + b) % b;
export const radians = (a) => (a * Math.PI) / 180;
export const degrees = (a) => (a * 180) / Math.PI;
// rounds halves to the even number, so symmetric points stay symmetric
export const round = (v) => {
  const f = Math.floor(v), d = v - f;
  return d < 0.5 ? f : d > 0.5 ? f + 1 : f % 2 === 0 ? f : f + 1;
};

export const decimals = (v) => round(v * 100) / 100;

// ---- a shape is a plain tree { type, coords | rings | parts }, handed to GEOS as WKB when needed
function encode(tree) {
  const out = [];
  const u32 = (v) => out.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255);
  const points = (list) => {
    u32(list.length);
    out.push(...new Uint8Array(new Float64Array(list.flat()).buffer));
  };
  (function write(t) {
    out.push(1);
    u32(CODES[t.type]);
    if (t.type === "Point") out.push(...new Uint8Array(new Float64Array(t.coords[0]).buffer));
    else if (t.type === "LineString") points(t.coords);
    else if (t.type === "Polygon") { u32(t.rings.length); t.rings.forEach(points); }
    else { u32(t.parts.length); t.parts.forEach(write); }
  })(tree);
  return Uint8Array.from(out);
}
function decode(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let at = 0;
  const u32 = () => { at += 4; return view.getUint32(at - 4, true); };
  const point = () => { at += 16; return [view.getFloat64(at - 16, true), view.getFloat64(at - 8, true)]; };
  const points = () => range(u32()).map(point);
  return (function read() {
    at += 1;
    const type = NAMES[u32() & 7];
    if (type === "Point") return { type, coords: [point()] };
    if (type === "LineString") return { type, coords: points() };
    if (type === "Polygon") return { type, rings: range(u32()).map(points) };
    return { type, parts: range(u32()).map(read) };
  })();
}
const check = (ptr) => { if (!ptr) throw new Error("GEOS failed"); return ptr; };
const extent = (all) => {
  let b = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of all) b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)];
  return b;
};
const lengthOf = (c) => c.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - c[i][0], p[1] - c[i][1]), 0);
const ringArea = (c) => c.slice(1).reduce((s, p, i) => s + (c[i][0] - c[0][0]) * (p[1] - c[0][1]) - (p[0] - c[0][0]) * (c[i][1] - c[0][1]), 0) / 2;

class Shape {
  constructor(tree, ptr) { this._tree = tree; this._ptr = ptr; }
  get ptr() {
    if (!this._ptr) {
      const bytes = encode(this._tree), at = heap._malloc(bytes.length);
      heap.HEAPU8.set(bytes, at);
      this._ptr = check(geos.GEOSGeomFromWKB_buf(at, bytes.length));
      heap._free(at);
    }
    return this._ptr;
  }
  get tree() {
    if (!this._tree) {
      const size = heap._malloc(8), at = check(geos.GEOSGeomToWKB_buf(this._ptr, size));
      const n = new DataView(heap.HEAPU8.buffer).getUint32(size, true);
      this._tree = decode(heap.HEAPU8.slice(at, at + n));
      geos.GEOSFree(at);
      heap._free(size);
    }
    return this._tree;
  }
  get type() { return this.tree.type; }
  get geoms() { return this.tree.parts ? this.tree.parts.map((t) => new Shape(t)) : [this]; }
  get coords() { return this.tree.coords; }
  get exterior() { return new Shape({ type: "LineString", coords: this.tree.rings[0] }); }
  get interiors() { return this.tree.rings.slice(1).map((coords) => new Shape({ type: "LineString", coords })); }
  get points() { const t = this.tree; return t.coords ?? t.rings?.flat() ?? this.geoms.flatMap((g) => g.points); }
  get isEmpty() { return this.points.length === 0 || Number.isNaN(this.points[0][0]); }
  get bounds() { return extent(this.points); }
  get length() { return this.type === "LineString" ? lengthOf(this.coords) : this.tree.parts ? this.geoms.reduce((s, g) => s + g.length, 0) : 0; }
  get area() {
    if (this.tree.parts) return this.geoms.reduce((s, g) => s + g.area, 0);
    return this.tree.rings ? this.tree.rings.reduce((s, r, i) => s + (i ? -1 : 1) * Math.abs(ringArea(r)), 0) : 0;
  }
  get centroid() { const [x, y] = new Shape(null, check(geos.GEOSGetCentroid(this.ptr))).coords[0]; return { x, y }; }
  union(o) { return new Shape(null, check(geos.GEOSUnion(this.ptr, o.ptr))); }
  difference(o) { return new Shape(null, check(geos.GEOSDifference(this.ptr, o.ptr))); }
  intersection(o) { return new Shape(null, check(geos.GEOSIntersection(this.ptr, o.ptr))); }
  symmetricDifference(o) { return new Shape(null, check(geos.GEOSSymDifference(this.ptr, o.ptr))); }
  simplify(tolerance) { return new Shape(null, check(geos.GEOSTopologyPreserveSimplify(this.ptr, tolerance))); }
  buffer(distance, { segs = 16, cap = "round", join = "round", mitre = 5 } = {}) {
    const p = geos.GEOSBufferParams_create();
    geos.GEOSBufferParams_setQuadrantSegments(p, segs);
    geos.GEOSBufferParams_setEndCapStyle(p, { round: 1, flat: 2, square: 3 }[cap]);
    geos.GEOSBufferParams_setJoinStyle(p, { round: 1, mitre: 2, bevel: 3 }[join]);
    geos.GEOSBufferParams_setMitreLimit(p, mitre);
    const out = check(geos.GEOSBufferWithParams(this.ptr, p, distance));
    geos.GEOSBufferParams_destroy(p);
    return new Shape(null, out);
  }
  map(f) {
    const go = (t) => t.parts ? { type: t.type, parts: t.parts.map(go) } : t.rings ? { type: t.type, rings: t.rings.map((r) => r.map(f)) } : { type: t.type, coords: t.coords.map(f) };
    return new Shape(go(this.tree));
  }
}

const close = (c) => c.length && (c[0][0] !== c.at(-1)[0] || c[0][1] !== c.at(-1)[1]) ? [...c, c[0]] : c;
const list = (c) => (c instanceof Shape ? c.coords : c);
export const Polygon = (outer = [], holes = []) => new Shape({ type: "Polygon", rings: outer.length ? [close(list(outer)), ...holes.map(close)] : [] });
export const LineString = (coords) => new Shape({ type: "LineString", coords: list(coords) });
export const box = (x0, y0, x1, y1) => Polygon([[x1, y0], [x1, y1], [x0, y1], [x0, y0]]);
export const EMPTY = Polygon();
export const union = (list) => new Shape(null, check(geos.GEOSUnaryUnion(new Shape({ type: "GeometryCollection", parts: list.map((g) => g.tree) }).ptr)));

export const translate = (g, dx, dy = 0) => g.map(([x, y]) => [x + dx, y + dy]);
export const scale = (g, kx, ky, [ox, oy] = [0, 0]) => g.map(([x, y]) => [kx * x + (ox - ox * kx), ky * y + (oy - oy * ky)]);
export const rotate = (g, angle, [ox, oy] = [0, 0]) => {
  let c = Math.cos(radians(angle)), s = Math.sin(radians(angle));
  if (Math.abs(c) < 2.5e-16) c = 0;
  if (Math.abs(s) < 2.5e-16) s = 0;
  return g.map(([x, y]) => [c * x - s * y + (ox - ox * c + oy * s), s * x + c * y + (oy - ox * s - oy * c)]);
};
const unit = new Shape({ type: "Point", coords: [[0, 0]] }).buffer(1, { segs: 32 });
export const circle = (x, y, r, ry = r) => translate(scale(unit, r, ry), x, y);
export const polygons = (g, least = 0.05) => g.isEmpty ? [] : g.geoms.filter((p) => p.type === "Polygon" && p.area > least);

// ---- SVG path text to points (M L H V C S A Z, absolute)
const GAUSS = [[0, 128 / 225], [0.5384693101056831, 0.47862867049936647], [-0.5384693101056831, 0.47862867049936647], [0.906179845938664, 0.23692688505618908], [-0.906179845938664, 0.23692688505618908]];
const curveLength = (speed) => range(64).reduce((s, i) => s + GAUSS.reduce((q, [x, w]) => q + w * speed((i + 0.5 + x / 2) / 64), 0) / 128, 0);
function cubic(a, b, c, d) {
  const at = (t) => [0, 1].map((i) => a[i] + t * (3 * (b[i] - a[i]) + t * (3 * (a[i] + c[i]) - 6 * b[i] + t * (-a[i] + 3 * (b[i] - c[i]) + d[i]))));
  const speed = (t) => Math.hypot(...[0, 1].map((i) => 3 * (b[i] - a[i]) * (1 - t) ** 2 + 6 * (c[i] - b[i]) * (1 - t) * t + 3 * (d[i] - c[i]) * t * t));
  return { at, length: curveLength(speed) };
}
function arc([x1, y1], rx, ry, turn, large, sweep, [x2, y2]) {
  const p = radians(turn), c = Math.cos(p), s = Math.sin(p);
  const x = (c * (x1 - x2) + s * (y1 - y2)) / 2, y = (-s * (x1 - x2) + c * (y1 - y2)) / 2;
  const fit = (x / rx) ** 2 + (y / ry) ** 2;
  if (fit > 1) { rx *= Math.sqrt(fit); ry *= Math.sqrt(fit); }
  const q = rx * rx * y * y + ry * ry * x * x, k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - q) / q));
  const u = (k * rx * y) / ry, v = (-k * ry * x) / rx, cx = c * u - s * v + (x1 + x2) / 2, cy = s * u + c * v + (y1 + y2) / 2;
  const from = Math.atan2((y - v) / ry, (x - u) / rx);
  let turnBy = Math.atan2((-y - v) / ry, (-x - u) / rx) - from;
  if (sweep && turnBy < 0) turnBy += 2 * Math.PI;
  if (!sweep && turnBy > 0) turnBy -= 2 * Math.PI;
  const at = (t) => { const a = from + t * turnBy, i = rx * Math.cos(a), j = ry * Math.sin(a); return [c * i - s * j + cx, s * i + c * j + cy]; };
  return { at, length: curveLength((t) => { const a = from + t * turnBy; return Math.abs(turnBy) * Math.hypot(rx * Math.sin(a), ry * Math.cos(a)); }) };
}
export function trace(d, step = 0.45) {
  const lines = [];
  let now = [0, 0], handle = null, pts = [];
  const add = (curve, end) => {
    const n = curve ? Math.max(4, Math.trunc(curve.length / step)) : 1;
    for (const i of range(n)) pts.push(curve ? curve.at(i / n) : now);
    now = end;
  };
  const finish = () => { if (pts.length) lines.push([...pts, now]); pts = []; };
  let start = now;
  for (const [, cmd, rest] of d.matchAll(/([MLHVCSAZz])([^MLHVCSAZz]*)/g)) {
    const v = (rest.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []).map(Number);
    if (cmd === "M") { finish(); now = start = v.splice(0, 2); while (v.length) add(null, v.splice(0, 2)); }
    if (cmd === "L") while (v.length) add(null, v.splice(0, 2));
    if (cmd === "H") while (v.length) add(null, [v.shift(), now[1]]);
    if (cmd === "V") while (v.length) add(null, [now[0], v.shift()]);
    if (cmd === "C" || cmd === "S") while (v.length) {
      const a = cmd === "C" ? v.splice(0, 2) : handle ? [2 * now[0] - handle[0], 2 * now[1] - handle[1]] : now, b = v.splice(0, 2), end = v.splice(0, 2);
      add(cubic(now, a, b, end), end);
      handle = b;
    }
    if (cmd === "A") while (v.length) { const [rx, ry, turn, large, sweep, x, y] = v.splice(0, 7); add(arc(now, rx, ry, turn, large, sweep, [x, y]), [x, y]); }
    if (cmd !== "C" && cmd !== "S") handle = null;
    if (cmd === "Z" || cmd === "z") { if (now[0] !== start[0] || now[1] !== start[1]) add(null, start); finish(); }
  }
  finish();
  return lines;
}
export const area = (d) => trace(d).filter((p) => p.length > 3).reduce((g, p) => g.symmetricDifference(Polygon(p).buffer(0)), EMPTY);
export const line = (d, w, cap = "round", join = "round") => union(trace(d).map((p) => LineString(p).buffer(w / 2, { cap, join, segs: 12, mitre: 8 })));

// ---- shape to compact SVG path text, two decimals, relative
const short = (v) => {
  let s = (Math.abs(v) / 100).toFixed(2).replace(/\.?0+$/, "");
  if (s.startsWith("0.")) s = s.slice(1);
  return (v < 0 ? "-" : "") + (s || "0");
};
const pair = (a, b) => {
  const x = short(a), y = short(b);
  return x + (y[0] === "-" || (y[0] === "." && x.includes(".")) ? "" : " ") + y;
};
export function toPath(g, tolerance = 0.01) {
  const out = [];
  let X = 0, Y = 0;
  const all = (s) => s.isEmpty ? [] : s.geoms.flatMap((p) => p.type === "Polygon" ? [p] : p.tree.parts ? all(p) : []).filter((p) => p.area > 0.004);
  for (const p of all(tolerance ? g.simplify(tolerance) : g)) for (const ring of p.tree.rings) {
    const c = ring.slice(0, -1).map(([x, y]) => [round(x * 100), round(y * 100)]).filter((q, i, a) => q[0] !== a.at(i - 1)[0] || q[1] !== a.at(i - 1)[1]);
    if (c.length < 3) continue;
    let text = "", last = "";
    c.forEach(([x, y], i) => {
      const s = pair(x - X, y - Y);
      if (i === 0) text = (out.length ? "m" : "M") + s;
      else text += (i === 1 ? "l" : s[0] === "-" || (s[0] === "." && last.split("-").at(-1).split(" ").at(-1).includes(".")) ? "" : " ") + s;
      last = s; X = x; Y = y;
    });
    out.push(text + "z");
    [X, Y] = c[0];
  }
  return out.join("");
}
