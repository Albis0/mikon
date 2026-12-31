// Fourteen icons that are drawn separately for each style.
import {
  EMPTY,
  LineString,
  Polygon,
  area,
  box,
  circle,
  enumerate,
  line,
  mod,
  polygons,
  range,
  round,
  scale,
  translate,
  union,
} from "./geometry.js";
import { Kalem, daire } from "./pen.js";
import { bl, rl } from "./first.js";

const J = { join: "mitre", mitre: 8 };
export const YENI = {
  xslt: "XsltFile",
  duzenle: "Edit",
  sil: "Delete",
  ekle: "Add",
  kapat: "Close",
  geri: "Undo",
  ileri: "Redo",
  onizle: "Preview",
  yazdir: "Print",
  indir: "Download",
  yukle: "Upload",
  dogrula: "Validate",
  uyari: "Warning",
  kopyala: "Copy",
};

export function pt(p, m, b = 1) {
  return m === 24 ? p.map(([x, y]) => [x, y]) : p.map(([x, y]) => [round((x * 2) / 3 / b) * b, round((y * 2) / 3 / b) * b]);
}

export function cz(ls, w, m, uc = "flat", j = "mitre", b = 0.5) {
  return union(ls.map((l) => LineString(pt(l, m, b)).buffer(w / 2, { cap: uc, join: j, mitre: 8 })));
}

export const sc = (g, m) => (m === 24 ? g : scale(g, 2 / 3, 2 / 3, [0, 0]));

export const yr = (g, r) =>
  g
    .buffer(-r, { join: "mitre" })
    .buffer(2 * r)
    .buffer(-r);

export const ayna = (g, m) => scale(g, -1, 1, [m / 2, 0]);

export function kesik(B, d, ust_s, alt_s, ek, w, h, m, sol) {
  let ust, alt, u, ic;
  ust = Polygon([
    [-40, -40],
    [d + 40 - h, -40],
    [-40, d + 40 - h],
  ]);
  alt = Polygon([
    [60, 60],
    [d - 60 + h, 60],
    [60, d - 60 + h],
  ]);
  if (sol) {
    [ust, alt] = [ayna(ust, m), ayna(alt, m)];
  }
  u = B.intersection(ust);
  ic = u.difference(u.buffer(-w, { ...J }));
  return [union([ic, ust_s.intersection(u), ek]), union([u.difference(ust_s), ek]), B.intersection(alt).difference(alt_s)];
}

export function tasi(g, m) {
  let a, _, b;
  [a, _, b, _] = g.bounds;
  return translate(g, m - (a + b), 0);
}

export function eski_sol(k, m, sag) {
  let a, w, h, B, t, u, v;
  a = m === 24;
  [w, h] = a ? [1.75, 0.8] : [1.25, 0.65];
  if (k === "xml") {
    B = Polygon(
      a
        ? [
            [3, 2],
            [15, 2],
            [21, 8],
            [21, 22],
            [3, 22],
          ]
        : [
            [2, 1],
            [10, 1],
            [14, 5],
            [14, 15],
            [2, 15],
          ],
    );
    t = a ? 1.9 : 1.3;
    [u, v] = a
      ? ["M10 7.700L7 10.700L10 13.700", "M14.600 13.900L17.600 16.900L14.600 19.900"]
      : ["M6.800 5L4.800 7L6.800 9", "M9.700 9.300L11.700 11.300L9.700 13.300"];
    return kesik(B, a ? 28.5 : 19, ayna(bl(u, t), m), ayna(bl(v, t), m), EMPTY, w, h, m, true);
  }
  if (k === "kaydet") {
    B = Polygon(
      a
        ? [
            [2.5, 2.5],
            [17.5, 2.5],
            [21.5, 6.5],
            [21.5, 21.5],
            [2.5, 21.5],
          ]
        : [
            [2, 2],
            [11.5, 2],
            [14, 4.5],
            [14, 14],
            [2, 14],
          ],
    );
    return kesik(
      B,
      a ? 29.5 : 20,
      a ? bl("M7.500 2.500V8.500H15.500V2.500", 1.6) : bl("M5.500 2V5.500H10.500V2", 1),
      ayna(a ? box(12.5, 18, 18.5, 19.6) : box(9.5, 12, 12.5, 13), m),
      EMPTY,
      w,
      h,
      m,
      true,
    );
  }
  if (k === "klasor") {
    B = Polygon(
      a
        ? [
            [2, 4.5],
            [9, 4.5],
            [11.5, 7],
            [22, 7],
            [22, 20.5],
            [2, 20.5],
          ]
        : [
            [1, 3],
            [6, 3],
            [8, 5],
            [15, 5],
            [15, 14],
            [1, 14],
          ],
    );
    return kesik(B, a ? 30 : 20.5, EMPTY, EMPTY, EMPTY, w, h, m, true);
  }
  return sag.map((g) => ayna(g, m));
}

export function kiri(k, m, sol = false) {
  let w, s, q, PG, sym, ek, d, B, t, c, f, h, ua;
  if (sol && ["duzenle", "kopyala"].includes(k)) {
    return kiri(k, m).map((g) => ayna(g, m));
  }
  if (sol && ["geri", "ileri"].includes(k)) {
    return kiri(k === "geri" ? "ileri" : "geri", m).map((g) => ayna(g, m));
  }
  w = m === 24 ? 1.75 : 1.25;
  s = m === 24 ? 1.6 : 1.15;
  q = m === 24 ? 2.2 : 1.6;
  PG = (p) => Polygon(pt(p, m));
  sym = ek = EMPTY;
  d = 28;
  if (k === "xslt") {
    B = PG([
      [3, 2],
      [15, 2],
      [21, 8],
      [21, 22],
      [3, 22],
    ]);
    d = 28.5;
    sym = union([
      cz(
        [
          [
            [10, 7.7],
            [7, 10.7],
            [10, 13.7],
          ],
        ],
        m === 24 ? 1.9 : 1.3,
        m,
      ),
      cz(
        [
          [
            [12.6, 17.6],
            [18.2, 17.6],
          ],
          [
            [15.6, 14.6],
            [18.6, 17.6],
            [15.6, 20.6],
          ],
        ],
        s,
        m,
      ),
    ]);
  }
  if (k === "duzenle") {
    B = PG([
      [1.8, 6.6],
      [6.6, 1.8],
      [18.9, 14.1],
      [22.2, 22.2],
      [14.1, 18.9],
    ]);
    d = 31.6;
    sym = cz(
      [
        [
          [4.6, 9.4],
          [9.4, 4.6],
        ],
      ],
      s,
      m,
    );
  }
  if (k === "sil") {
    B = union([
      PG([
        [3, 4.5],
        [8.5, 4.5],
        [8.5, 2],
        [15.5, 2],
        [15.5, 4.5],
        [21, 4.5],
        [21, 7],
        [3, 7],
      ]),
      PG([
        [4.5, 8.8],
        [19.5, 8.8],
        [18.2, 22.3],
        [5.8, 22.3],
      ]),
    ]);
    d = 31.5;
    sym = cz(
      [
        [
          [9.2, 11.6],
          [9.2, 17.4],
        ],
        [
          [13, 11.6],
          [13, 14],
        ],
      ],
      s,
      m,
    );
  }
  if (k === "ekle") {
    B = PG([
      [2.5, 2.5],
      [21.5, 2.5],
      [21.5, 21.5],
      [2.5, 21.5],
    ]);
    sym = cz(
      [
        [
          [10.5, 5.8],
          [10.5, 15.2],
        ],
        [
          [5.8, 10.5],
          [15.2, 10.5],
        ],
      ],
      q,
      m,
    );
    d = 32.4;
  }
  if (k === "kapat") {
    B = PG([
      [2.5, 2.5],
      [21.5, 2.5],
      [21.5, 21.5],
      [2.5, 21.5],
    ]);
    sym = cz(
      [
        [
          [6.9, 6.9],
          [14.1, 14.1],
        ],
        [
          [14.1, 6.9],
          [6.9, 14.1],
        ],
      ],
      q,
      m,
    );
    d = 32.4;
  }
  if (["geri", "ileri"].includes(k)) {
    [t, w] = m === 24 ? [4.8, 1.5] : [3.3, 1.0];
    c = m === 24 ? 24 : 16;
    f = m / 24;
    B = union([
      line(`M${7 * f} ${8.6 * f}H${15 * f}A${5.4 * f} ${5.4 * f} 0 0 1 ${15 * f} ${19.4 * f}H${8.6 * f}`, t, "flat", "mitre"),
      Polygon([
        [1.4 * f, 8.6 * f],
        [8.4 * f, 1.9 * f],
        [8.4 * f, 15.3 * f],
      ]),
    ]);
    d = 24.5;
    if (k === "ileri") {
      B = ayna(B, m);
      d = 32;
    }
  }
  if (k === "onizle") {
    B = sc(area("M.8 12C4 6.300 8 4 12 4S20 6.300 23.200 12C20 17.700 16 20 12 20S4 17.700 .8 12z"), m);
    sym = sc(circle(11.4, 11.4, 3.4), m);
    d = 31.4;
  }
  if (k === "yazdir") {
    B = PG([
      [6, 1.5],
      [18, 1.5],
      [18, 7.5],
      [22, 7.5],
      [22, 18],
      [18, 18],
      [18, 22.5],
      [6, 22.5],
      [6, 18],
      [2, 18],
      [2, 7.5],
      [6, 7.5],
    ]);
    sym = cz(
      [
        [
          [6, 7.6],
          [18, 7.6],
        ],
        [
          [5.6, 13],
          [12.4, 13],
        ],
      ],
      m === 24 ? s : 1,
      m,
    );
    d = 31;
  }
  if (k === "indir") {
    B = union([
      PG([
        [9.4, 1.5],
        [14.6, 1.5],
        [14.6, 8],
        [19.5, 8],
        [12, 15.8],
        [4.5, 8],
        [9.4, 8],
      ]),
      cz(
        [
          [
            [3.2, 15],
            [3.2, 21.2],
            [20.8, 21.2],
            [20.8, 15],
          ],
        ],
        m === 24 ? 2.4 : 1.6,
        m,
      ),
    ]);
    d = 29.5;
  }
  if (k === "yukle") {
    B = union([
      PG([
        [12, 1.5],
        [19.5, 9],
        [14.6, 9],
        [14.6, 14.6],
        [9.4, 14.6],
        [9.4, 9],
        [4.5, 9],
      ]),
      cz(
        [
          [
            [3.2, 15],
            [3.2, 21.2],
            [20.8, 21.2],
            [20.8, 15],
          ],
        ],
        m === 24 ? 2.4 : 1.6,
        m,
      ),
    ]);
    d = 30.4;
  }
  if (k === "dogrula") {
    B = sc(area("M12 1.500L21 4.500V11.500C21 17 17 20.800 12 22.500C7 20.800 3 17 3 11.500V4.500z"), m);
    sym = cz(
      [
        [
          [6.6, 10.4],
          [9.6, 13.4],
          [15, 7.4],
        ],
      ],
      q,
      m,
    );
    d = 29.6;
  }
  if (k === "uyari") {
    B = Polygon(
      pt(
        [
          [12, 1.6],
          [23.2, 21.6],
          [0.8, 21.6],
        ],
        m,
        0.5,
      ),
    );
    sym = cz(
      [
        [
          [12, 8],
          [12, 13.6],
        ],
        [
          [12, 15.6],
          [12, 17.8],
        ],
      ],
      m === 24 ? 2.3 : 1.5,
      m,
      "flat", "mitre", m === 24 ? 0.5 : 1,
    );
    d = 34.6;
  }
  if (k === "kopyala") {
    B = PG([
      [8, 7],
      [21, 7],
      [21, 22],
      [8, 22],
    ]);
    d = 30.5;
    ek = cz(
      [
        [
          [3.9, 17],
          [3.9, 2.9],
          [16.5, 2.9],
        ],
      ],
      m === 24 ? 1.75 : 1.25,
      m,
    );
    sym = cz(
      [
        [
          [11.2, 11.2],
          [14.6, 11.2],
        ],
      ],
      s,
      m,
    );
  }
  f = m === 24 ? 1 : 2 / 3;
  d *= f;
  h = m === 24 ? 0.8 : 0.65;
  ua = sym;
  if (sol && !sym.isEmpty) {
    ua = sym = ["sil", "yazdir"].includes(k) ? ayna(sym, m) : tasi(sym, m);
    if (k === "dogrula") {
      ua = sym = translate(sym, (1.2 * m) / 24, (-0.6 * m) / 24);
    }
    if (k === "xslt") {
      ua = cz(
        [
          [
            [11, 10.7],
            [16.9, 10.7],
          ],
          [
            [14.3, 7.7],
            [17.3, 10.7],
            [14.3, 13.7],
          ],
        ],
        s,
        m,
      );
      sym = cz(
        [
          [
            [8.8, 13.9],
            [5.8, 16.9],
            [8.8, 19.9],
          ],
        ],
        m === 24 ? 1.9 : 1.3,
        m,
      );
    }
  }
  return kesik(B, d, ua, sym, ek, w, h, m, sol);
}

export const IRKI = {
  xslt: "kitsune",
  duzenle: "tanuki",
  sil: "akuma",
  ekle: "usagi",
  kapat: "oni",
  geri: "uma",
  ileri: "uma",
  onizle: "koumori",
  yazdir: "hitsuji",
  indir: "inu",
  yukle: "shika",
  dogrula: "ryu",
  uyari: "tora",
  kopyala: "nezumi",
};

export function kemono(k, m) {
  let w, s, R, PG, kut, det, eb, ed, kes, yer, B, p, f, a, o, g;
  w = m === 24 ? 1.5 : 1.15;
  s = m === 24 ? 1.6 : 1.15;
  R = (l, b = 0.5, t = null) => cz(l, t || s, m, "round", "round", b);
  PG = (p, r = 1.6) => yr(Polygon(pt(p, m)), m === 24 ? r : r * 0.62);
  kut = PG(
    [
      [4, 7.5],
      [20, 7.5],
      [20, 22.5],
      [4, 22.5],
    ],
    2.3,
  );
  det = eb = ed = kes = EMPTY;
  yer = [12, 4.2, 8, 0];
  B = kut;
  if (k === "xslt") {
    det = R([
      [
        [9, 12],
        [6.8, 15],
        [9, 18],
      ],
      [
        [11.6, 15],
        [17, 15],
      ],
      [
        [14.9, 12.6],
        [17.2, 15],
        [14.9, 17.4],
      ],
    ]);
  }
  if (k === "duzenle") {
    B = PG(
      [
        [3.5, 7.5],
        [17.5, 7.5],
        [17.5, 22.5],
        [3.5, 22.5],
      ],
      1.8,
    );
    yer = [10.5, 3.8, 8, 0];
    p = sc(
      Polygon([
        [10.4, 14.4],
        [13, 11.8],
        [20.6, 19.4],
        [21.6, 23],
        [18, 22],
      ]).buffer(0.35),
      m,
    );
    eb = ed = p;
    kes = p.buffer(m === 24 ? 1.2 : 0.85);
    det = R([
      [
        [6.8, 11.4],
        [9.4, 11.4],
      ],
      [
        [6.8, 15],
        [8.6, 15],
      ],
    ]);
  }
  if (k === "sil") {
    B = union([
      PG(
        [
          [3.2, 7.5],
          [20.8, 7.5],
          [20.8, 11.4],
          [3.2, 11.4],
        ],
        1.2,
      ),
      PG(
        [
          [5, 9],
          [19, 9],
          [17.8, 22.5],
          [6.2, 22.5],
        ],
        1.4,
      ),
    ]);
    det = union([
      cz(
        [
          [
            [2, 11.7],
            [22, 11.7],
          ],
        ],
        w,
        m,
      ),
      R([
        [
          [10, 15],
          [10, 19],
        ],
        [
          [14, 15],
          [14, 19],
        ],
      ]),
    ]).intersection(B);
  }
  if (["ekle", "geri", "ileri"].includes(k)) {
    B = sc(circle(12, 14.9, 7.8), m);
    yer = [12, 4, 9.4, 8];
    if (k === "ekle") {
      det = R(
        [
          [
            [12, 11.2],
            [12, 18.6],
          ],
          [
            [8.3, 14.9],
            [15.7, 14.9],
          ],
        ],
        0.5, m === 24 ? 1.8 : 1.3,
      );
    } else {
      f = m / 24;
      det = union([
        rl(`M${8.6 * f} ${13 * f}H${13.4 * f}A${2.7 * f} ${2.7 * f} 0 0 1 ${13.4 * f} ${18.4 * f}H${10.4 * f}`, s),
        rl(`M${10.8 * f} ${10.6 * f}L${8.2 * f} ${13 * f}L${10.8 * f} ${15.4 * f}`, s),
      ]);
      if (k === "ileri") {
        det = ayna(det, m);
      }
    }
  }
  if (k === "kapat") {
    det = R(
      [
        [
          [8.7, 11.7],
          [15.3, 18.3],
        ],
        [
          [15.3, 11.7],
          [8.7, 18.3],
        ],
      ],
      0.5, m === 24 ? 1.8 : 1.3,
    );
  }
  if (k === "onizle") {
    B = sc(
      area("M1 15.500C4 10.500 8 8.500 12 8.500S20 10.500 23 15.500C20 20.500 16 22.500 12 22.500S4 20.500 1 15.500z")
        .buffer(-0.4)
        .buffer(0.4),
      m,
    );
    det = sc(circle(12, 15.4, 3.5).difference(circle(13.1, 14.3, 1.1)), m);
    yer = [12, 4.4, 10.2, 8];
  }
  if (k === "yazdir") {
    B = yr(
      Polygon(
        pt(
          [
            [6, 7.5],
            [18, 7.5],
            [18, 11],
            [22, 11],
            [22, 19],
            [18, 19],
            [18, 22.5],
            [6, 22.5],
            [6, 19],
            [2, 19],
            [2, 11],
            [6, 11],
          ],
          m,
        ),
      ),
      m === 24 ? 0.7 : 0.45,
    );
    det = union([
      cz(
        [
          [
            [6, 11.2],
            [18, 11.2],
          ],
        ],
        w,
        m,
      ),
      cz(
        [
          [
            [6.6, 23],
            [6.6, 16],
            [17.4, 16],
            [17.4, 23],
          ],
        ],
        w,
        m,
      ),
    ]).intersection(B);
    yer = [12, 3.4, 8, 0];
  }
  if (["indir", "yukle"].includes(k)) {
    a =
      k === "indir"
        ? [
            [
              [12, 10.6],
              [12, 16.4],
            ],
            [
              [9.1, 13.7],
              [12, 16.6],
              [14.9, 13.7],
            ],
          ]
        : [
            [
              [12, 10.8],
              [12, 16.6],
            ],
            [
              [9.1, 13.5],
              [12, 10.6],
              [14.9, 13.5],
            ],
          ];
    det = R([
      ...a,
      [
        [8.2, 19.4],
        [15.8, 19.4],
      ],
    ]);
  }
  if (k === "dogrula") {
    B = sc(
      area("M4 9.200C7 9.200 10 8.600 12 7.200C14 8.600 17 9.200 20 9.200V14C20 18.500 16.500 21.400 12 23C7.500 21.400 4 18.500 4 14z")
        .buffer(-0.5)
        .buffer(0.5),
      m,
    );
    yer = [12, 4.4, 9.3, 0];
    det = R(
      [
        [
          [8.6, 14.8],
          [11.1, 17.3],
          [15.6, 12.5],
        ],
      ],
      0.5, m === 24 ? 1.8 : 1.3,
    );
  }
  if (k === "uyari") {
    B = yr(
      Polygon(
        pt(
          [
            [12, 5.2],
            [23, 23],
            [1, 23],
          ],
          m,
          0.5,
        ),
      ),
      m === 24 ? 1.3 : 0.8,
    );
    yer = [12, 4.6, 13.4, 20];
    det = union([
      R(
        [
          [
            [12, 12.4],
            [12, 16.4],
          ],
        ],
        0.5, m === 24 ? 1.9 : 1.4,
      ),
      sc(circle(12, 19.5, 1.15), m),
    ]);
  }
  if (k === "kopyala") {
    B = PG(
      [
        [4, 7.5],
        [17, 7.5],
        [17, 20],
        [4, 20],
      ],
      1.8,
    );
    yer = [10.5, 3.6, 8, 0];
    o = PG(
      [
        [8, 11],
        [21.2, 11],
        [21.2, 23.3],
        [8, 23.3],
      ],
      1.8,
    );
    g = B.buffer(m === 24 ? 1.3 : 0.9);
    ed = o.difference(g);
    eb = o.difference(o.buffer(-w)).difference(g);
    det = R([
      [
        [7.6, 12],
        [13.4, 12],
      ],
      [
        [7.6, 15.6],
        [11, 15.6],
      ],
    ]);
  }
  f = m === 24 ? 1 : 2 / 3;
  return [
    union([union([B.difference(B.buffer(-w)), det]).difference(kes), eb]),
    union([B.difference(det).difference(kes), ed]),
    B.difference(kes),
    [yer[0] * f, yer[1] * f, yer[2] * f, yer[3]],
  ];
}

export function sumi(k, m, dolu) {
  let K,
    z,
    kat,
    big,
    w0,
    G,
    hat,
    tur,
    det,
    hep,
    kb,
    kag,
    sh,
    sp,
    kbeyaz,
    kalin,
    cift,
    belge,
    dis,
    ic,
    p,
    n,
    runs,
    v,
    u,
    a,
    s1,
    s2,
    amp,
    tas,
    o,
    t,
    DT,
    H,
    kara,
    body,
    g_,
    by,
    c,
    x,
    y,
    L,
    q;
  K = Kalem(k + "7");
  z = { 48: 1, 24: 1.55, 16: 2.3 }[m];
  kat = { 48: 4, 24: 2, 16: 1 }[m];
  big = m === 48;
  w0 = 1.75 * z;
  G = [];
  hat = [];
  tur = [];
  det = [];
  hep = [];
  kb = EMPTY;
  kag = [];
  sh = EMPTY;
  sp = [39, 40];
  kbeyaz = true;
  kalin = 1.05;
  cift = (p) => range(p.length).map((i) => [p[i], p[mod(i + 1, p.length)]]);
  function g(p, kenar = true) {
    G.push(Polygon(p));
    hat.push(...(kenar ? cift(p) : []));
  }

  belge = [
    [8.5, 4],
    [28, 3],
    [39, 14],
    [40, 43.5],
    [8, 44.5],
  ];
  if (k === "xslt") {
    g(belge);
    det = [
      [
        [18.5, 20],
        [12.5, 26],
        [19, 32.5],
      ],
      [
        [21.5, 27],
        [35, 26.5],
      ],
      [
        [29, 20.5],
        [35.5, 26.5],
        [29.5, 33],
      ],
    ];
    kalin = 1.35;
    kb = Polygon([
      [28, 3.5],
      [38.5, 14],
      [27.5, 15.5],
    ]);
    kbeyaz = false;
    sh = Polygon([
      [35, 40],
      [39.5, 30],
      [40, 43.5],
      [22, 44],
    ]);
    sp = [30, 8];
  }
  if (k === "duzenle") {
    g([
      [3.5, 12.5],
      [13, 3.5],
      [37.5, 28.5],
      [44.5, 44.5],
      [28.5, 37.5],
    ]);
    det = [
      [
        [9.5, 19],
        [19, 9.5],
      ],
      [
        [28.5, 37.5],
        [33, 33],
        [37.5, 28.5],
      ],
    ];
    kb = Polygon([
      [40.5, 35],
      [44.5, 44.5],
      [35, 40.5],
    ]);
    kbeyaz = false;
    sh = Polygon([
      [9.5, 19],
      [12.5, 16],
      [32, 35],
      [28.5, 37.5],
    ]);
    sp = [41, 42];
  }
  if (k === "sil") {
    g([
      [9.5, 16.5],
      [38.5, 16],
      [35.5, 44],
      [12.5, 44.5],
    ]);
    det = [
      [
        [19, 22],
        [20, 38],
      ],
      [
        [29, 21.5],
        [28, 38],
      ],
    ];
    hep = [
      [
        [18.5, 8.5],
        [19.5, 3.8],
        [29, 3.5],
        [30, 8],
      ],
    ];
    kb = Polygon([
      [5.5, 8.5],
      [42.5, 7.5],
      [42.8, 12.8],
      [6, 13.8],
    ]);
    kbeyaz = null;
    sh = Polygon([
      [33, 17],
      [38, 17],
      [35.5, 43],
      [31, 43],
    ]);
    sp = [38, 43];
  }
  if (["ekle"].includes(k)) {
    G = [circle(24, 24, 19)];
    tur = [[24, 24, 19]];
    det = [
      [
        [24, 14],
        [24.3, 34],
      ],
      [
        [14, 24.3],
        [34, 23.8],
      ],
    ];
    kalin = 1.9;
    sh = circle(24, 24, 18).difference(circle(20.5, 20, 18.5));
    sp = [39, 38];
  }
  if (k === "kapat") {
    g([
      [5, 6],
      [42.5, 4.5],
      [43, 42.5],
      [5.5, 43.5],
    ]);
    det = [
      [
        [15, 15],
        [33.5, 33],
      ],
      [
        [33.5, 14.5],
        [15, 33.5],
      ],
    ];
    kalin = 1.9;
    sh = Polygon([
      [43, 24],
      [43, 42.5],
      [22, 43],
      [38, 38],
    ]);
    sp = [40, 41];
  }
  if (["geri", "ileri"].includes(k)) {
    dis = daire(30, 28, 15.3, -90, 90, 18);
    ic = daire(30, 28, 6.4, 90, -90, 12);
    p = [[3.5, 17.5], [18.5, 3.5], [18.5, 12.7], ...dis, [14.5, 43.3], [14.5, 34.4], ...ic, [18.5, 21.6], [18.5, 31]];
    n = dis.length;
    runs = [
      p.slice(0, 2),
      p.slice(1, 3),
      p.slice(2, 3 + n),
      [p[2 + n], p[3 + n]],
      [p[3 + n], p[4 + n]],
      p.slice(4 + n, -1),
      p.slice(-2),
      [p.at(-1), p[0]],
    ];
    if (k === "ileri") {
      v = (l) => l.map(([x, y]) => [48 - x, y]);
      p = v(p);
      runs = runs.map((r) => v(r));
    }
    G = [Polygon(p).buffer(0)];
    hat = runs;
    sh =
      k === "geri"
        ? Polygon([
            [30, 34],
            [44, 24],
            [45, 34],
            [34, 43],
            [16, 43],
            [16, 39],
          ])
        : Polygon([
            [18, 34],
            [34, 35],
            [34, 43],
            [14, 42],
            [5, 34],
            [12, 36],
          ]);
    sh = sh.intersection(G[0]);
    sp = k === "geri" ? [41, 41] : [10, 42];
  }
  if (k === "onizle") {
    u = range(21).map((i) => [2 + (44 * i) / 20, 24.5 - 15.5 * Math.sin((Math.PI * i) / 20) ** 0.85]);
    a = range(21).map((i) => [46 - (44 * i) / 20, 24.5 + 14 * Math.sin((Math.PI * i) / 20) ** 0.9]);
    G = [Polygon([...u, ...a]).buffer(0)];
    hat = [u, a];
    kb = circle(24, 24, 8.3).difference(circle(27, 20.8, big ? 2.6 : 3));
    sh = G[0].difference(translate(G[0], -1, -5));
    sp = [41, 33];
    if (big) {
      hep = [
        [
          [9, 14],
          [5.5, 9.5],
        ],
        [
          [16.5, 9.5],
          [14.5, 4.5],
        ],
        [
          [31, 9.2],
          [33.5, 4],
        ],
        [
          [39, 13.5],
          [43, 9],
        ],
      ];
    }
  }
  if (k === "yazdir") {
    g([
      [4, 16.5],
      [44, 15.5],
      [44, 35.5],
      [4, 36.5],
    ]);
    kag = [
      [
        [12.5, 17],
        [13, 4],
        [35, 3.5],
        [35.5, 16.5],
      ],
      [
        [11.5, 28],
        [36.5, 27.5],
        [37, 44],
        [11, 44.5],
      ],
    ];
    sh = Polygon([
      [5, 30],
      [10.5, 30],
      [10.5, 36],
      [5, 36],
    ]);
    sp = [40, 38];
    kb = Polygon([
      [5, 17.5],
      [43, 16.5],
      [43, 22],
      [5, 23],
    ]);
    kbeyaz = false;
  }
  if (["indir", "yukle"].includes(k)) {
    p = [
      [18.5, 3.5],
      [29.5, 3],
      [29.5, 16],
      [39, 16],
      [24.2, 31.5],
      [9, 16.5],
      [18.5, 16],
    ];
    if (k === "yukle") {
      p = [
        [24, 2.5],
        [39, 18],
        [29.5, 18.3],
        [29.5, 32.5],
        [18.5, 33],
        [18.5, 18.3],
        [9, 18.5],
      ];
    }
    g(p);
    hep = [
      [
        [5.5, 31],
        [6, 43.5],
        [42.5, 43],
        [42.5, 30.5],
      ],
    ];
    sh =
      k === "indir"
        ? Polygon([
            [26, 4],
            [29.5, 4],
            [29.5, 16],
            [38, 16],
            [25, 30],
          ])
        : Polygon([
            [26, 8],
            [38, 18],
            [29.5, 18.3],
            [29.5, 32],
            [26, 32],
          ]);
    sp = [41, 42];
  }
  if (k === "dogrula") {
    s1 = [
      [41.5, 9],
      [41.5, 23],
      [38.5, 32],
      [32, 39.5],
      [24, 45],
    ];
    s2 = [
      [24, 45],
      [16, 39.5],
      [9.5, 32],
      [6.5, 23],
      [6.5, 9.5],
    ];
    G = [Polygon([[24, 3], ...s1, ...s2.slice(1)])];
    hat = [
      [
        [6.5, 9.5],
        [24, 3],
      ],
      [
        [24, 3],
        [41.5, 9],
      ],
      s1,
      s2,
    ];
    det = [
      [
        [14.5, 23.5],
        [21.5, 31],
        [34, 16],
      ],
    ];
    kalin = 1.9;
    sh = Polygon([
      [37, 10],
      [41.5, 9],
      [41.5, 23],
      [32, 39],
      [24, 44],
      [35, 28],
    ]);
    sp = [36, 40];
  }
  if (k === "uyari") {
    g([
      [24.5, 3.5],
      [46, 43],
      [2, 44],
    ]);
    det = [
      [
        [24.3, 16.5],
        [24, 30],
      ],
    ];
    kalin = 2.3;
    kb = circle(24.2, 37, big ? 2.1 : 2.7);
    sh = Polygon([
      [30, 14],
      [45, 42.5],
      [28, 43],
      [38, 38],
    ]);
    sp = [42, 42];
  }
  if (k === "kopyala") {
    g([
      [16, 14.5],
      [42.5, 13.5],
      [43, 44],
      [15.5, 44.5],
    ]);
    G.push(
      Polygon([
        [5, 4.5],
        [32, 3.5],
        [32, 10.5],
        [12.3, 11.3],
        [12.3, 34.5],
        [5.5, 34.5],
      ]),
    );
    hat.push(
      ...[
        [
          [12.3, 34.3],
          [5.5, 34.5],
        ],
        [
          [5.5, 34.5],
          [5, 4.5],
        ],
        [
          [5, 4.5],
          [32, 3.5],
        ],
        [
          [32, 3.5],
          [32.2, 10.5],
        ],
      ],
    );
    det = [
      [
        [22, 23],
        [36, 22.5],
      ],
      [
        [22, 31],
        [32, 30.7],
      ],
    ];
    sh = Polygon([
      [37, 26],
      [42.5, 15],
      [43, 43.5],
      [24, 44],
    ]);
    sp = [41, 42];
  }
  amp = big ? 0.4 : 0.25;
  tas = big ? 2.3 : 1.0;
  o = [];
  for (const h of hat) {
    o.push(K.hat(h, w0, kat, amp, h.length < 4 ? tas : 0.8));
  }
  for (const [x, y, r] of tur) {
    for (const i of range(kat + (big ? 1 : 0))) {
      a = i ? K.r.uniform(-60, 200) : 100;
      t = i ? K.r.uniform(-0.7, 0.7) : 0;
      o.push(
        K.cek(
          daire(x + t, y - t, r + t * 0.6, a, a + (i === 0 ? 395 : K.r.uniform(150, 330)), 56, 1 - (i ? 0.03 : 0)),
          i === 0 ? w0 * 1.25 : w0 * K.r.uniform(0.25, 0.5),
          0.55,
          0,
          0,
          0.1,
        ),
      );
    }
  }
  DT = union(det.map((d) => K.hat(d, w0 * kalin, Math.max(1, kat - 1), 0.3, big ? 1.5 : 0.5)));
  H = union(hep.map((h) => K.hat(h, w0 * 1.25, Math.max(1, kat - 1), 0.35, big ? 1.2 : 0.4)));
  kara = !kb.isEmpty
    ? union([K.kara(kb, K.r.uniform(-60, -40), 0.95, 1.6 * (big ? 1 : 1.3), big ? 1.0 : 0.4), kb.buffer(big ? -0.7 : 0)])
    : EMPTY;
  if (k === "onizle") {
    kara = kara.difference(circle(27, 20.8, big ? 2.4 : 3));
  }
  body = union(G);
  if (!dolu) {
    g_ = union([...o, DT, kara, H]);
    if (big) {
      g_ = union([g_, K.kara(sh, -52, 1.7, 0.62, 1.8), K.sic(...sp, 9, 6)]);
    } else {
      if (m === 24 && !sh.isEmpty) {
        g_ = union([g_, K.kara(sh, -52, 2.6, 1.1, 0.6)]);
      }
    }
  } else {
    g_ = union([body.buffer(-0.8), K.kara(body, -54, 1.0, 1.7, big ? 1.9 : 0.5), ...o]);
    by = [DT];
    if (kbeyaz === true && !kb.isEmpty) {
      by.push(
        k !== "onizle"
          ? K.kara(kb, -48, 1, 1.4, big ? 0.9 : 0.2)
          : circle(24, 24, big ? 10.5 : 11.5).difference(circle(24, 24, big ? 7.6 : 7)),
      );
    }
    if (kbeyaz === true && k === "onizle") {
      by.push(circle(27, 20.8, big ? 2.4 : 3));
    }
    if (kbeyaz === true && k === "uyari") {
      by.push(kb);
    }
    if (k === "xslt") {
      by.push(
        K.hat(
          [
            [27.5, 4],
            [27, 15.5],
            [39, 14.5],
          ],
          w0 * 0.9,
          Math.max(1, kat - 2),
          0.3,
          0.5,
        ),
      );
    }
    g_ = g_.difference(union(by));
    if (kbeyaz === null) {
      g_ = union([g_, kara]);
    }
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
      g_ = union([g_.difference(union(c)), K.sic(...sp, 10, 7)]);
    }
    g_ = union([g_, H]);
  }
  if (kag.length) {
    for (const [i, p] of enumerate(kag)) {
      g_ = g_.difference(Polygon(p).buffer(dolu && !big ? 0.9 : 0.3));
      g_ = union([g_, ...(i === 0 ? cift(p).slice(0, -1) : cift(p)).map((e) => K.hat(e, w0, kat, amp, tas * 0.6))]);
    }
    g_ = union([
      g_,
      ...(m !== 16
        ? [
            [
              [17.5, 34],
              [31, 33.5],
            ],
            [
              [17.5, 39],
              [27, 38.7],
            ],
          ]
        : [
            [
              [18, 36.5],
              [30, 36],
            ],
          ]
      ).map((l) => K.hat(l, w0 * 0.9, Math.max(1, kat - 1), 0.3, 0.6)),
    ]);
  }
  g_ = union(polygons(g_).filter((p) => p.area > (big ? 0.12 : 0.8)));
  q = m / 48;
  return scale(g_, q, q, [0, 0]);
}
