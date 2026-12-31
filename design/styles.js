// Draws a recipe in the kiri, kemono and sumi styles.
import {
  EMPTY,
  LineString,
  Polygon,
  area,
  box,
  circle,
  enumerate,
  mod,
  polygons,
  range,
  round,
  scale,
  translate,
  union,
  zip,
} from "./geometry.js";
import { Kalem } from "./pen.js";
import { ROZET, T_ } from "./recipes.js";
import { ayna, yr } from "./second.js";

const J = { join: "mitre", mitre: 8 };
const PG = Polygon;
const C = circle;
export function otur(g, m) {
  if (m === 24 || g.isEmpty) {
    return g;
  }
  function hal(r) {
    let c, n, o, ko, X, Y;
    c = r.coords.slice(0, -1).map(([x, y]) => [(x * 2) / 3, (y * 2) / 3]);
    n = c.length;
    o = [];
    for (const [i, [x, y]] of enumerate(c)) {
      ko = [c.at(i - 1), c[mod(i + 1, n)]];
      [X, Y] = [x, y];
      if (ko.some(([a, b]) => Math.abs(x - a) < 0.02 && Math.abs(y - b) > 0.9)) {
        X = round(x);
      }
      if (ko.some(([a, b]) => Math.abs(y - b) < 0.02 && Math.abs(x - a) > 0.9)) {
        Y = round(y);
      }
      o.push([X, Y]);
    }
    return o;
  }

  return union(
    polygons(g).map((p) =>
      Polygon(
        hal(p.exterior),
        p.interiors.map((i) => hal(i)),
      ).buffer(0),
    ),
  );
}

export function ciz(ls, w, m, uc = "flat", j = "mitre") {
  function pt(l) {
    let c;
    if (m === 24) {
      return l;
    }
    c = l.map(([x, y]) => [(x * 2) / 3, (y * 2) / 3]);
    return c.map(([x, y]) =>
      l.length < 6 && zip(l, l.slice(1)).every(([a, b]) => Math.abs(a[0] - b[0]) < 0.02 || Math.abs(a[1] - b[1]) < 0.02)
        ? [round(x - 0.5) + 0.5, round(y - 0.5) + 0.5]
        : [x, y],
    );
  }

  return ls.length ? union(ls.map((l) => LineString(pt(l)).buffer(w / 2, { cap: uc, join: j, mitre: 6 }))) : EMPTY;
}

export function ince(t, w, m, uc, j) {
  if ("nokta" in t) {
    return union(t.nokta.map(([x, y]) => C((x * m) / 24, (y * m) / 24, w * 0.95)));
  }
  return ciz(t.ince, w, m, uc, j);
}

export function bol(g, ust, alt, es = 0.3) {
  let dis, p, b, geri, kal;
  dis = g.difference(ust);
  p = polygons(dis).map((q) => [q, q.intersection(alt)]);
  if (!p.length) {
    return [g, EMPTY];
  }
  b = Math.max(...p.map(([_, a]) => a.area));
  geri = union([...p.filter(([q, a]) => a.area < es * b).map(([q, a]) => q), EMPTY]);
  kal = union([...p.filter(([_, a]) => a.area >= es * b).map(([_, a]) => a), EMPTY]);
  // a part that is almost completely below the cut goes below it as a whole
  const batan = union([...polygons(g).filter((q) => q.intersection(ust).area < 0.12 * q.area), EMPTY]);
  if (!batan.isEmpty) {
    return [union([g.intersection(ust), geri.buffer(0.01)]).intersection(g).difference(batan), union([kal, batan])];
  }
  return [union([g.intersection(ust), geri.buffer(0.01)]).intersection(g), kal];
}

export function kiri(n, m, sol = false) {
  let t, a, w, h, s, yon, f, d, kes, ust, alt, i, k, a1, b1, a2, b2, B, dis, sym, x0, _, x1, e, temiz, u, ua, du, da;
  t = { ...T_[n], ...T_[n].kiri };
  if (t.ters && !sol) {
    return kiri(n, m, true).map((g) => ayna(g, m));
  }
  a = m === 24;
  [w, h, s] = a ? [1.75, 0.8, 1.7] : [1.25, 0.65, 1.2];
  yon = t.sol ?? "t";
  f = m / 24;
  if (sol && yon === "a") {
    return kiri(n, m).map((g) => ayna(g, m));
  }
  d = (sol ? (t.dl ?? t.d) : t.d) * f;
  kes = (p) => (sol ? p.map((q) => ayna(q, m)) : p);
  [ust, alt] = kes([
    Polygon([
      [-40, -40],
      [d + 40 - h, -40],
      [-40, d + 40 - h],
    ]),
    Polygon([
      [60, 60],
      [d - 60 + h, 60],
      [60, d - 60 + h],
    ]),
  ]);
  if ("ince" in t || "nokta" in t) {
    [i, k] = (a ? [2.3, t.kw ?? 3.8] : [1.6, (t.kw ?? 3.8) * 0.69]).map((v) => ince(t, v, m, "flat", "mitre"));
    if ("nokta" in t) {
      [i, k] = [i, k].map((v) => polygons(v).sort((a, b) => (sol ? -1 : 1) * (a.centroid.x - b.centroid.x)));
      return [union(i.slice(0, 2)), union(k.slice(0, 2)), i[2], k[2]];
    }
    if (t.ayri) {
      // the same cut on every line
      const kay = (g, dy) => translate(g, 0, dy);
      return [[i, 0], [i, 1], [k, 0], [k, 1]].map(([g, q]) => union(polygons(g).map((p) => {
        const dy = 18 * f - round(p.centroid.y * 100) / 100;
        return kay(bol(kay(p, dy), ust, alt, 0)[q], -dy);
      }))).reduce((o, g, j) => ((o[[0, 2, 1, 3][j]] = g), o), []);
    }
    [[a1, b1], [a2, b2]] = [bol(i, ust, alt, t.es), bol(k, ust, alt, t.es)];
    return [a1, a2, b1, b2];
  }
  B = otur(t.B, m);
  dis = union([ciz(t.X ?? [], a ? 2.3 : 1.6, m), otur(t.G ?? EMPTY, m)]);
  sym = union([ciz(t.L ?? [], s, m), otur(t.F ?? EMPTY, m)]);
  if (sol && !sym.isEmpty) {
    if (yon === "m") {
      sym = ayna(sym, m);
    } else {
      [x0, _, x1, _] = sym.bounds;
      sym = Math.abs(x0 + x1 - m) > 0.3 ? translate(sym, m - (x0 + x1), 0) : sym;
    }
  }
  e = d - h - w * 1.414 - 1.2 * f * 1.2;
  temiz = kes([
    Polygon([
      [-40, -40],
      [e + 40, -40],
      [-40, e + 40],
    ]),
  ])[0];
  [u, ua] = bol(B, ust, alt, t.es);
  [du, da] = t.bx ? [dis.difference(B), EMPTY] : !dis.isEmpty ? bol(dis.difference(B), ust, alt, t.es) : [EMPTY, EMPTY];
  sym = sym.intersection(temiz).intersection(B);
  sym = union(polygons(sym).filter((p) => p.area > 1.2 * f * f));
  return [union([u.difference(u.buffer(-w, { ...J })), sym, du]), union([u.difference(sym), du]), union([ua, da])];
}

export function kemono(n, m) {
  let t, f, a, w, s, ol, B, k, ic, kare, g, x0, y0, x1, y1, v, kf, ar, sil, dis0, tum, tr, tl, dis, sym, b, dx, cx, ys, y, r;
  t = { ...T_[n], ...T_[n].kemono };
  f = m / 24;
  a = m === 24;
  [w, s] = a ? [1.5, 1.5] : [1.15, 1.1];
  ol = (g) => scale(g, f, f, [0, 0]);
  if ("ince" in t || "nokta" in t) {
    B = C(12, 14.9, 7.8);
    k = 0.47;
    ic = ince(
      {
        ...t,
        ...("ince" in t
          ? { ince: t.ince.map((l) => l.map(([x, y]) => [12 + (x - 12) * k, 14.9 + (y - 12) * k])) }
          : { nokta: t.nokta.map(([x, y]) => [12 + (x - 12) * k * 1.1, 14.9]) }),
      },
      "ince" in t ? 1.7 : 1.4,
      24,
      "round",
      "round",
    );
    if (!a) {
      ic = ince(
        {
          ...t,
          ...("ince" in t
            ? { ince: t.ince.map((l) => l.map(([x, y]) => [12 + (x - 12) * k, 14.9 + (y - 12) * k])) }
            : { nokta: t.nokta.map(([x, y]) => [12 + (x - 12) * k * 1.1, 14.9]) }),
        },
        "ince" in t ? 1.85 : 1.5,
        24,
        "round",
        "round",
      );
    }
    B = ol(B);
    ic = ol(ic);
    return [union([B.difference(B.buffer(-w)), ic]), B.difference(ic), B, [12 * f, 4 * f, 9.4 * f, 8]];
  }
  if (ROZET.includes(n)) {
    kare = ["BarChart", "PieChart", "Login", "Logout", "Wallet"].includes(n);
    B = kare ? yr(box(4, 7.5, 20, 22.7), 2.3) : C(12, 14.9, 7.8);
    g = union([t.B, ciz(t.X ?? [], 2.6, 24, "round", "round"), t.G ?? EMPTY]).difference(union([ciz(t.L ?? [], 2.4, 24), t.F ?? EMPTY]));
    [x0, y0, x1, y1] = g.bounds;
    k = (kare ? 10.2 : 9.4) / Math.max(x1 - x0, y1 - y0);
    g = translate(
      scale(g, k, k, [(x0 + x1) / 2, (y0 + y1) / 2]),
      12 - (x0 + x1) / 2 + (n === "Play" ? 0.6 : 0),
      (kare ? 15.1 : 14.9) - (y0 + y1) / 2,
    );
    [B, g] = [ol(B), ol(g)];
    return [union([B.difference(B.buffer(-w)), g]), B.difference(g), B, kare ? [12 * f, 4.2 * f, 8 * f, 0] : [12 * f, 4 * f, 9.4 * f, 8]];
  }
  if (["User", "Users"].includes(n)) {
    v = n === "User" ? 0 : -2.4;
    kf = union([
      C(12 + v, 12.6, 4.7),
      area(
        n === "User"
          ? "M3.500 22.900C3.500 19.800 7.500 18.300 12 18.300S20.500 19.800 20.500 22.900z"
          : "M1.500 22.900C1.500 19.800 5.500 18.300 9.600 18.300S17.700 19.800 17.700 22.900z",
      ),
    ]);
    ar =
      n === "User" ? EMPTY : union([C(17.4, 13.6, 3.5), area("M15 18.100C20 17.600 23 19.800 23 22.900H15z")]).difference(kf.buffer(1.1));
    [B, sil] = [ol(kf), ol(union([kf, ar]))];
    return [union([B.difference(B.buffer(-w)), ol(ar)]), sil, sil, [(12 + v) * f, 2.9 * f, 9.2 * f, 4]];
  }
  dis0 = union([ciz(t.X ?? [], 0.1, 24), t.G ?? EMPTY]);
  tum = union([t.B, dis0]);
  [x0, y0, x1, y1] = tum.bounds;
  k = Math.min(18.6 / (x1 - x0), 15.4 / (y1 - y0));
  tr = (g) => translate(scale(g, k, k, [(x0 + x1) / 2, y1]), 12 - (x0 + x1) / 2, 22.9 - y1);
  tl = (ls) => ls.map((l) => l.map(([x, y]) => [12 + (x - (x0 + x1) / 2) * k, 22.9 + (y - y1) * k]));
  B = union(polygons(tr(t.B)).map((p) => (p.area > 9 ? yr(p, 0.7) : p)));
  dis = union([ciz(tl(t.X ?? []), a ? 1.8 : 2, 24, "round", "round"), tr(t.G ?? EMPTY)]);
  sym = union([ciz(tl(t.L ?? []), s / f, 24, "round", "round"), tr(t.F ?? EMPTY)]).intersection(B);
  sil = union([B, dis]);
  b = sil.bounds;
  // kul: where the ears sit when the middle of the icon is not a good place
  cx = t.kul ? 12 + (t.kul[0] - (x0 + x1) / 2) * k : 12;
  dx = t.kul ? t.kul[1] : Math.min(4.4, (b[2] - b[0]) * 0.27);
  function tepe(x) {
    let q;
    q = sil.intersection(
      LineString([
        [x, 0],
        [x, 24],
      ]),
    );
    return !q.isEmpty ? q.bounds[1] : 12;
  }

  ys = [1, -1].map((g) => Math.min(...[-1.2, 0, 1.2].map((o) => tepe(cx + g * dx + o))));
  y = Math.min(12.5, Math.max(7.6, Math.max(...ys) + 0.6));
  [B, dis, sym, sil] = [B, dis, sym, sil].map(ol);
  r = B.buffer(-w);
  return [union([B.difference(r), sym, dis]), union([B.difference(sym), dis]), sil, [cx * f, dx * f, y * f, t.kul?.[3] ?? 6, ...(t.kul?.[2] ? [t.kul[2]] : [])]];
}

export function parcala(r) {
  let c, n, k, a, b, d, v, u;
  c = LineString(r).coords.slice(0, -1);
  n = c.length;
  k = [];
  for (const i of range(n)) {
    [a, b, d] = [c.at(i - 1), c[i], c[mod(i + 1, n)]];
    v = Math.atan2(b[1] - a[1], b[0] - a[0]);
    u = Math.atan2(d[1] - b[1], d[0] - b[0]);
    if (Math.abs(mod(u - v + Math.PI, 2 * Math.PI) - Math.PI) > 0.6) {
      k.push(i);
    }
  }
  if (!k.length) {
    return [null, c];
  }
  return [
    enumerate(k).map(([q, i]) => range(k.length > 1 ? mod(k[mod(q + 1, k.length)] - i, n) + 1 : n + 1).map((j) => c[mod(i + j, n)])),
    c,
  ];
}

export function sumi(n, m, dolu) {
  let t, K, z, kat, big, w0, o, iki, il, amp, tas, kal, g, b, B, q, run, c, j, v, L, b_, s0, D_, H, ko, F, sp, sh, x, y;
  t = T_[n];
  K = Kalem(n + "3");
  z = { 48: 1, 24: 1.55, 16: 2.3 }[m];
  kat = { 48: 4, 24: 2, 16: 1 }[m];
  big = m === 48;
  w0 = 1.75 * z;
  o = [];
  iki = (g) => scale(g, 2, 2, [0, 0]);
  il = (ls) => ls.map((l) => l.map(([x, y]) => [2 * x + K.r.uniform(-0.4, 0.4), 2 * y + K.r.uniform(-0.4, 0.4)]));
  amp = big ? 0.4 : 0.25;
  tas = big ? 2.3 : 1.0;
  function son(g) {
    return scale(union(polygons(g).filter((p) => p.area > (big ? 0.12 : 0.8))), m / 48, m / 48, [0, 0]);
  }

  if ("ince" in t || "nokta" in t) {
    kal = (dolu ? 3.4 : 2.0) * Math.max(1, z * 0.72);
    if ("nokta" in t) {
      g = union(
        t.nokta.map(([x, y]) =>
          union([C(2 * x, 2 * y, dolu ? 4.4 : 3.3), K.kara(C(2 * x, 2 * y, dolu ? 5.0 : 3.9), -50, 1, 1.3, big ? 0.8 : 0.1)]),
        ),
      );
    } else {
      g = union(il(t.ince).map((l) => K.hat(l, (w0 * (!dolu ? 1.9 : 2.7)) / (big ? 1 : 1.25), kat, amp, l.length < 5 ? tas : 0.8)));
      if (dolu) {
        g = union([g, ...t.ince.map((l) => LineString(l.map(([x, y]) => [2 * x, 2 * y])).buffer(big ? 2.2 : 2.5, { cap: "flat" }))]);
      }
    }
    if (big) {
      b = g.bounds;
      g = union([g, K.sic(b[2] - 3, b[3] - 3, 8, 5)]);
      if (dolu) {
        g = union([
          g.difference(
            union(
              range(9)
                .map(() => [K.r.uniform(b[0], b[2]), K.r.uniform(b[1], b[3])])
                .map(([x, y]) =>
                  K.cek(
                    [
                      [x, y],
                      [x - 7, y + 9],
                    ],
                    0.4,
                    0.4,
                    0,
                    0,
                    0.05,
                  ),
                ),
            ),
          ),
          K.sic(b[2] - 3, b[3] - 3, 5, 5),
        ]);
      }
    }
    return son(g);
  }
  B = iki(t.B);
  for (const p of polygons(B)) {
    for (const r of [p.exterior, ...p.interiors]) {
      q = Polygon(r).simplify(0.3).exterior;
      [run, c] = parcala(q);
      if (run === null) {
        j = K.r.randrange(c.length);
        c = [...c.slice(j), ...c.slice(0, j)];
        for (const i of range(kat)) {
          v = i ? K.r.uniform(-0.6, 0.6) : 0;
          L = c.length;
          b_ =
            i === 0
              ? [...c, ...c.slice(0, Math.max(2, Math.floor(L / 9)))]
              : [...c, ...c].slice((s0 = K.r.randrange(L)), s0 + Math.trunc(L * K.r.uniform(0.4, 0.85)) + 2);
          o.push(
            K.cek(
              b_.map(([x, y]) => [x + v, y - v]),
              i === 0 ? w0 * 1.2 : w0 * K.r.uniform(0.25, 0.5),
              big ? 0.5 : 0.25,
              0,
              0,
              0.12,
            ),
          );
        }
      } else {
        for (const l of run) {
          if (LineString(l).length > 1) {
            o.push(K.hat(l, w0, kat, amp, l.length < 4 && LineString(l).length > 9 ? tas : 0.7));
          }
        }
      }
    }
  }
  D_ = t.L ? union(il(t.L ?? []).map((l) => K.hat(l, w0 * 1.15, Math.max(1, kat - 1), 0.3, big ? 1.2 : 0.4))) : EMPTY;
  H = t.X ? union(il(t.X).map((l) => K.hat(l, w0 * 1.35, Math.max(1, kat - 1), 0.35, big ? 1.2 : 0.4))) : EMPTY;
  ko = (g) => union([K.kara(g, K.r.uniform(-60, -40), 0.95, 1.5, big ? 0.9 : 0.2), g.buffer(big ? -0.4 : 0)]);
  F = "F" in t ? ko(iki(t.F)) : EMPTY;
  if ("G" in t) {
    H = union([H, ko(iki(t.G))]);
  }
  b = B.bounds;
  sp = [b[2] - 3, b[3] - 3];
  sh = B.buffer(-0.5).difference(translate(B, -5, -3.5));
  if (!dolu) {
    g = union([...o, D_, F, H]);
    if (big) {
      g = union([g, K.kara(sh, -52, 1.7, 0.62, 1.6), K.sic(...sp, 9, 6)]);
    } else {
      if (m === 24) {
        g = union([g, K.kara(sh, -52, 2.6, 1.1, 0.5)]);
      }
    }
  } else {
    g = union([B.buffer(-0.8), K.kara(B, -54, 1.0, 1.7, big ? 1.7 : 0.4), ...o]).difference(union([D_, F]));
    if (big) {
      c = [];
      for (const _ of range(7)) {
        [x, y] = [K.r.uniform(8, 40), K.r.uniform(8, 38)];
        L = K.r.uniform(6, 16);
        c.push(
          K.cek(
            [
              [x, y],
              [x - L * 0.6, y + L * 0.8],
            ],
            K.r.uniform(0.25, 0.55),
            0.4,
            0,
            0,
            0.05,
          ),
        );
      }
      g = union([g.difference(union(c)), K.sic(...sp, 10, 7)]);
    }
    g = union([g, H]);
  }
  return son(g);
}
