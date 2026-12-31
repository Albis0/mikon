// The first six icons in all three styles, and the ears of the kemono races.
import { EMPTY, Polygon, area, box, circle, decimals, line, mod, polygons, range, rotate, scale, toPath, translate, union } from "./geometry.js";
import { Kalem, daire } from "./pen.js";

const J = { join: "mitre", mitre: 8 };
export const rl = (d, w) => line(d, w);
export const bl = (d, w) => line(d, w, "flat", "mitre");
export function gear(R, r, n, c, o = 0, k1 = 0.27, k2 = 0.17) {
  let p, a;
  p = [];
  for (const i of range(n)) {
    a = (2 * Math.PI * i) / n + o;
    for (const [d, q] of [
      [(-k1 * 8) / n, r],
      [(-k2 * 8) / n, R],
      [(k2 * 8) / n, R],
      [(k1 * 8) / n, r],
    ]) {
      p.push([c + q * Math.sin(a + d), c - q * Math.cos(a + d)]);
    }
  }
  return Polygon(p).union(circle(c, c, r * 0.995));
}

export function sumi(k, m, dolu) {
  let K, z, kat, big, det, ek, kesik, c, ed, kb, sh, sp, g, o, w0, a, d, gl, body, D, siyah, gv, beyaz, cz, x, y, L, q;
  K = Kalem(k + "4");
  z = { 48: 1, 24: 1.55, 16: 2.3 }[m];
  kat = { 48: 4, 24: 2, 16: 1 }[m];
  big = m === 48;
  det = [];
  ek = [];
  kesik = [];
  if (k === "fatura") {
    c = [
      [9, 4.5],
      [38, 3],
      [39.5, 42],
      [34, 37.5],
      [29.5, 44],
      [24.5, 38],
      [19, 44.5],
      [14.5, 38.5],
      [10, 43],
    ];
    ed = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 0],
    ];
    det = [
      [
        [16, 13],
        [31, 12],
      ],
      [
        [16, 20],
        [26, 19.3],
      ],
    ];
    kb = Polygon([
      [22, 27],
      [33.5, 26],
      [33, 31.5],
      [23, 32.5],
    ]);
    sh = Polygon([
      [33.5, 4],
      [38, 3],
      [39.3, 41],
      [35.5, 37],
    ]);
    sp = [38, 40];
  }
  if (k === "xml") {
    c = [
      [8.5, 4],
      [28, 3],
      [39, 14],
      [40, 43.5],
      [8, 44.5],
    ];
    ed = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ];
    det = [
      [
        [20, 22],
        [13.5, 28.5],
        [20.5, 35.5],
      ],
      [
        [28, 21.5],
        [34.5, 28],
        [28.5, 35],
      ],
    ];
    kb = Polygon([
      [28, 3.5],
      [38.5, 14],
      [27.5, 15.5],
    ]);
    sh = Polygon([
      [35, 40],
      [39.5, 30],
      [40, 43.5],
      [22, 44],
    ]);
    sp = [30, 8];
  }
  if (k === "kaydet") {
    c = [
      [5, 5.5],
      [34, 4],
      [43, 13],
      [42.5, 43],
      [6, 44],
    ];
    ed = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ];
    det = [
      [
        [12.5, 43],
        [12, 26.5],
        [36, 25.5],
        [36.5, 42.5],
      ],
      ...(big
        ? [
            [
              [17.5, 32],
              [30, 31.5],
            ],
            [
              [17.5, 37.5],
              [26, 37],
            ],
          ]
        : []),
    ];
    kb = Polygon([
      [14, 5],
      [31, 4.5],
      [30.5, 17],
      [14.5, 17.5],
    ]).difference(
      Polygon([
        [24.5, 7.5],
        [27.5, 7.2],
        [27.5, 14],
        [24.5, 14.2],
      ]),
    );
    sh = Polygon([
      [39, 12],
      [43, 13],
      [42.5, 43],
      [38.5, 43],
    ]);
    sp = [40, 40];
  }
  if (k === "ara") {
    c = null;
    sp = [38, 41];
    kb = Polygon([
      [29, 32.5],
      [33, 29],
      [45, 41],
      [43.5, 45],
      [40, 44.5],
    ]);
    sh = circle(19, 19, 14).difference(circle(16, 15.5, 14.5));
  }
  if (k === "klasor") {
    c = [
      [4, 8.5],
      [18, 7],
      [22.5, 13],
      [43.5, 12],
      [44, 41],
      [5, 42.5],
    ];
    ed = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
    ];
    det = [
      [
        [5, 20.5],
        [43.5, 19],
      ],
    ];
    kb = Polygon([
      [5, 9.5],
      [17.5, 8],
      [22, 14],
      [43, 13],
      [43, 18.5],
      [5, 20],
    ]);
    sh = Polygon([
      [38, 30],
      [44, 22],
      [44, 41],
      [26, 42],
    ]);
    sp = [41, 38];
  }
  if (k === "ayar") {
    g = gear(19.5, 14, 7, 24, 0.15, 0.3, 0.2);
    c = Polygon(g.simplify(0.6).exterior.coords)
      .exterior.coords.slice(0, -1)
      .map(([x, y]) => [x + K.r.uniform(-0.7, 0.7), y + K.r.uniform(-0.7, 0.7)]);
    ed = range(c.length).map((i) => [i, mod(i + 1, c.length)]);
    kb = circle(24, 24, 7.5).difference(circle(22.8, 22.8, 3.6));
    sh = Polygon(c)
      .buffer(-0.5)
      .difference(circle(20.5, 20, 16));
    sp = [39, 37];
  }
  o = [];
  w0 = 1.75 * z;
  if (c === null) {
    for (const i of range(kat + (big ? 1 : 0))) {
      a = i ? K.r.uniform(-60, 200) : 100;
      d = i ? K.r.uniform(-0.7, 0.7) : 0;
      o.push(
        K.cek(
          daire(19 + d, 19 - d, 14 + d * 0.6, a, a + (i === 0 ? 395 : K.r.uniform(150, 330)), 56, 1 - (i ? 0.03 : 0)),
          i === 0 ? w0 * 1.25 : w0 * K.r.uniform(0.25, 0.5),
          0.55,
          0,
          0,
          0.1,
        ),
      );
    }
    gl = [K.cek(daire(19, 19, 9, 185, 255, 14), w0 * 0.8, 0.3)];
    body = circle(19, 19, 14);
  } else {
    for (const a of ed) {
      o.push(
        K.hat(
          a.map((i) => c[i]),
          w0,
          kat,
          big ? 0.4 : 0.25,
          big && k !== "ayar" ? 2.3 : 1.0,
        ),
      );
    }
    body = Polygon(c);
  }
  D = det.map((d) => K.hat(d, w0 * (k !== "xml" ? 1.05 : 1.5), Math.max(1, kat - 1), 0.3, big ? 1.5 : 0.6));
  siyah = union([K.kara(kb, K.r.uniform(-60, -40), 0.95, 1.6 * (big ? 1 : 1.3), big ? 1.0 : 0.4), kb.buffer(big ? -0.7 : 0)]);
  if (["kaydet", "ayar"].includes(k)) {
    siyah = siyah.difference(
      k === "kaydet"
        ? Polygon([
            [24.5, 7.5],
            [27.5, 7.2],
            [27.5, 14],
            [24.5, 14.2],
          ])
        : circle(22.8, 22.8, 3.2),
    );
  }
  if (!dolu) {
    g = union([...o, ...D, siyah, ...(c === null ? gl : [])]);
    if (big) {
      g = union([g, K.kara(sh, -52, 1.7, 0.62, 1.8), K.sic(...sp, 9, 6)]);
    } else {
      if (m === 24) {
        g = union([g, K.kara(sh, -52, 2.6, 1.1, 0.6)]);
      }
    }
  } else {
    gv = c !== null ? body : body.difference(circle(19, 19, 10.3).difference(union([])));
    if (c === null) {
      gv = body;
    }
    if (k === "ayar") {
      gv = gv.difference(circle(24, 24, 6.5));
    }
    g = union([gv.buffer(-0.8), K.kara(gv, -54, 1.0, 1.7, big ? 1.9 : 0.5), ...o]);
    beyaz = D;
    if (["fatura", "kaydet"].includes(k)) {
      beyaz.push(union([kb.buffer(-0.2), K.kara(kb, -48, 1, 1.4, big ? 0.9 : 0.2)]));
    }
    if (k === "xml") {
      beyaz.push(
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
    if (c === null) {
      beyaz = [K.cek(daire(19, 19, 8.5, 150, 290, 24), w0 * 1.8, 0.5), K.cek(daire(19, 19, 8.7, 320, 372, 10), w0 * 0.8, 0.3)];
    }
    g = g.difference(union(beyaz));
    if (c === null) {
      g = union([g, siyah]);
    }
    if (big) {
      cz = [];
      for (const _ of range(7)) {
        [x, y] = [K.r.uniform(8, 40), K.r.uniform(8, 38)];
        L = K.r.uniform(6, 16);
        cz.push(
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
      g = union([g.difference(union(cz)), K.sic(...sp, 10, 7)]);
    }
  }
  g = union(polygons(g).filter((p) => p.area > (big ? 0.12 : 0.8)));
  q = m / 48;
  return scale(g, q, q, [0, 0]);
}
export const yum = (g, r) =>
  g
    .buffer(-r)
    .buffer(2 * r)
    .buffer(-r);
export function bant(g, ys, h, egim = -14) {
  return union(ys.map((y) => rotate(box(-8, y, 9, y + h), egim, [1, y]))).intersection(g.buffer(-1.0));
}

export function ear(n) {
  let a, T_, d, i, s, sp;
  a = area;
  T_ = {
    neko: [
      "M-3.700 2C-3.100 -1.500 -.7 -5 2.500 -6.900C3.300 -7.300 3.900 -6.900 4 -6.100C4.400 -3 4.100 0 3.400 2z",
      "M-.8 1.500C-.3 -1.200 1 -3 2.600 -4.300C3 -2.400 2.800 -.4 2.300 1.500z",
      0,
    ],
    kitsune: [
      "M-4.200 2C-3.700 -2.200 -1.200 -6 2.800 -8.200C3.600 -8.600 4.200 -8.200 4.300 -7.400C5 -4 4.700 -.5 3.600 2z",
      "M-1.400 1.500C-.8 -1.700 .8 -4 2.900 -5.600C3.400 -3.500 3.300 -.6 2.600 1.500L1.700 -.5L.9 1.100L.1 -.2z",
      0,
    ],
    inu: [
      "M-3.700 2C-3.400 -1.600 -2 -4.700 .8 -6.100C2.400 -6.900 4.300 -6.300 5.300 -4.800L6.700 -2.200C7.300 -1 6.300 .2 5 0L3.900 -.2L3.700 2z",
      "M-1.200 1.500C-1 -1.300 .2 -3.200 1.800 -4.300C3.200 -3.900 4.100 -2.900 4.600 -1.700C3.200 -1.900 2.400 -.6 2.300 1.500z",
      0,
    ],
    ookami: [
      "M-4.200 2C-3.700 -1.700 -1.300 -5.400 2.200 -7.900L3.200 -5.900L4.700 -5.700C5.100 -3 4.700 0 3.700 2z",
      "M-1.200 1.500C-.6 -1.300 .8 -3.200 2.400 -4.500C3 -2.500 3 -.4 2.400 1.500L1.600 -.4L.8 1.100L0 -.2z",
      0,
    ],
    usagi: [
      "M-2.300 2C-3.200 -2 -2.700 -7.800 .5 -8.300C3.700 -8.500 3.500 -2.600 1.900 2z",
      "M-.8 1.500C-1.200 -2 -.8 -5.900 .5 -6.300C1.900 -6.200 1.500 -2 .8 1.500z",
      0,
    ],
    uma: [
      "M-2.200 2C-3.200 -1.500 -1.700 -5.700 1.600 -8.200C3.800 -5.300 4 -1.500 2.400 2z",
      "M-.6 1.500C-1 -1.200 0 -3.800 1.500 -5.500C2.400 -3.400 2.200 -.6 1.200 1.500z",
      0,
    ],
    tanuki: [
      "M-3.700 2C-4.200 -2.200 -1.700 -5.300 1.700 -5.500C4.900 -5.500 5.600 -1.700 4.200 2z",
      "M-1.200 1.500C-1.500 -1 0 -2.700 1.700 -2.900C3.100 -2.800 3.300 -.6 2.500 1.500z",
      0,
    ],
    oni: ["M-2.900 2C-2.600 -1.700 -1 -5 1.700 -7.600C3.100 -4.700 3.600 -1.200 3.200 2z", null, 0],
    ushi: [
      "M-2.800 2C-2.700 -.8 0 -1.300 1.700 -2.300C3.200 -3.200 3.300 -5 2.700 -7.200C6 -5.700 7 -1.900 4.800 .7C3.800 1.700 2 2 0 2z",
      null,
      1,
    ],
    akuma: [
      "M-2.800 2C-2.200 -1.500 2.700 -1.300 3.400 -4.100C3.700 -5.600 2.700 -6.900 1.300 -7.900C5 -8.200 7.500 -5.500 6.900 -2C6.400 .7 4 2 1 2z",
      null,
      1,
    ],
    ryu: [
      "M-2.700 2C-2.800 -2 -.7 -4.700 2.100 -5.900C3.500 -6.500 4.900 -7 6.200 -8.300C6.600 -5.700 5.300 -3.900 3.600 -3L6.600 -2.500C5.700 -.6 3.700 -.3 2.900 2z",
      null,
      1,
    ],
    elf: [
      "M-1 3C0 -1.200 3.300 -2.600 8.200 -5.600C8.600 -.6 6.500 3.900 2.500 5.500z",
      "M4.700 1.800C4.900 -.3 5.900 -1.600 7 -2.500C6.900 -.3 6.100 1.700 4.900 3z",
      0,
    ],
    koumori: [
      "M-4 2C-3.400 -.5 -2 -1.500 -1.400 -3L-.6 -8.200C3.600 -7.600 7 -4 7.500 1.700C6.500 .5 5.500 .4 4.600 1.500L3 2z",
      "M.6 1.500L.8 -5.300C2 -4.300 2.600 -2.500 2.500 1.500zM3.700 .6C3.800 -1.500 3.500 -3 3 -4.200C4.600 -2.800 5.400 -1.300 5.700 -.4C4.900 -.5 4.200 -.2 3.700 .6z",
      0,
    ],
  };
  if (n in T_) {
    [d, i, s] = T_[n];
    d = yum(a(d), 0.18);
    i = i ? a(i) : EMPTY;
    if (n === "oni") {
      i = bant(d, [-0.9, -3.5], 1.15);
    }
    return [d, i, s];
  }
  if (n === "nezumi") {
    return [circle(1.9, -2.7, 4.5), circle(1.9, -2.4, 2.5), 0];
  }
  if (n === "kuma") {
    return [circle(1.7, -1.1, 3.5), circle(1.7, -0.7, 1.7), 0];
  }
  if (n === "tora") {
    d = circle(1.6, -1.7, 3.9);
    return [d, union([d.buffer(-1.2).intersection(box(-9, -3.9, 9, -2.6)), d.buffer(-1.2).intersection(box(-9, -1.5, 9, -0.2))]), 0];
  }
  if (n === "hitsuji") {
    sp = range(52).map((i) => {
      const t = -2.2 + i * 0.16, r = 3 - i * 0.052;
      return `${(2.7 + r * Math.cos(t)).toFixed(3)} ${(-0.7 + r * Math.sin(t)).toFixed(3)}`;
    });
    return [circle(2.7, -0.7, 4.5), rl(`M${sp.join("L")}`, 1), 1];
  }
  if (n === "shika") {
    return [
      union([
        rl(
          "M0 2.500C-.4 -1 .4 -3 2 -5.200C2.500 -6 2.700 -6.900 2.600 -7.900M.3 -1.300C2.300 -1.400 4.500 -2.600 5.300 -5.400M1.200 -4C.2 -4.800 -.3 -5.800 -.3 -7.300",
          1.7,
        ),
      ]),
      EMPTY,
      1,
    ];
  }
}

export const RACES = [
  "neko",
  "kitsune",
  "inu",
  "ookami",
  "usagi",
  "nezumi",
  "kuma",
  "tanuki",
  "tora",
  "uma",
  "ushi",
  "hitsuji",
  "shika",
  "oni",
  "akuma",
  "ryu",
  "elf",
  "koumori",
];

export function object(k) {
  let w, G;
  w = 1.5;
  if (k === "fatura") {
    return [
      area(
        "M4.500 9.500A2 2 0 0 1 6.500 7.500H17.500A2 2 0 0 1 19.500 9.500V22.600L17 20.800L14.500 22.600L12 20.800L9.500 22.600L7 20.800L4.500 22.600z",
      ),
      rl("M8.300 12H15.700M8.300 15.700H12.500", w),
      EMPTY,
      [12, 4, 8, 0],
    ];
  }
  if (k === "xml") {
    return [
      area(
        "M4 10A2.500 2.500 0 0 1 6.500 7.500H17.500A2.500 2.500 0 0 1 20 10V20A2.500 2.500 0 0 1 17.500 22.500H6.500A2.500 2.500 0 0 1 4 20z",
      ),
      rl("M10 12L7.200 15L10 18M14 12L16.800 15L14 18", 1.6),
      EMPTY,
      [12, 4.2, 8, 0],
    ];
  }
  if (k === "kaydet") {
    return [
      area("M3.500 9.500A2 2 0 0 1 5.500 7.500H16.900L20.500 11.100V20.500A2 2 0 0 1 18.500 22.500H5.500A2 2 0 0 1 3.500 20.500z"),
      union([rl("M7.500 22.500V16.500H16.500V22.500", w), rl("M8.500 7.500V11H13.500V7.500", w)]).intersection(box(3.5, 7.5, 20.5, 22.5)),
      EMPTY,
      [12, 4.2, 8.3, 0],
    ];
  }
  if (k === "ara") {
    return [
      circle(11, 14.3, 7.5),
      rl("M7.400 14.300A3.600 3.600 0 0 1 11 10.700", w),
      rl("M16.600 19.800L19.800 22.700", 2.3),
      [11, 4, 9, 8],
    ];
  }
  if (k === "klasor") {
    return [
      yum(
        area(
          "M2.500 9.800A1.800 1.800 0 0 1 4.300 8H9L10.500 9.500H19.700A1.800 1.800 0 0 1 21.500 11.300V20.200A1.800 1.800 0 0 1 19.700 22H4.300A1.800 1.800 0 0 1 2.500 20.200z",
        ),
        0.2,
      ),
      rl("M6 18.300H10", w),
      EMPTY,
      [12, 4.8, 9, 0],
    ];
  }
  G = translate(yum(gear(8.4, 6.3, 8, 12, 0, 0.3, 0.21), 0.45), 0, 3);
  return [G, circle(12, 15, 2.9).difference(circle(12, 15, 1.4)), EMPTY, [12, 3.9, 9.3, 6]];
}

export const FIRST_RACES = { fatura: "neko", xml: "kitsune", kaydet: "inu", ara: "ookami", klasor: "kuma", ayar: "oni" };
export function kiri24(k) {
  let w, det, delik, d, B, ust, alt, u, a;
  w = 1.75;
  det = EMPTY;
  delik = EMPTY;
  d = 28;
  if (k === "fatura") {
    B = Polygon([
      [4.5, 2],
      [19.5, 2],
      [19.5, 22],
      [17, 19.6],
      [14.5, 22],
      [12, 19.6],
      [9.5, 22],
      [7, 19.6],
      [4.5, 22],
    ]);
    d = 27.5;
    det = bl("M8 7H16M8 11H13", 1.6);
  }
  if (k === "xml") {
    B = Polygon([
      [3, 2],
      [15, 2],
      [21, 8],
      [21, 22],
      [3, 22],
    ]);
    d = 28.5;
    det = bl("M10 7.700L7 10.700L10 13.700", 1.9);
    delik = bl("M14.600 13.900L17.600 16.900L14.600 19.900", 1.9);
  }
  if (k === "kaydet") {
    B = Polygon([
      [2.5, 2.5],
      [17.5, 2.5],
      [21.5, 6.5],
      [21.5, 21.5],
      [2.5, 21.5],
    ]);
    d = 29.5;
    det = bl("M7.500 2.500V8.500H15.500V2.500", 1.6);
    delik = box(12.5, 18, 18.5, 19.6);
  }
  if (k === "ara") {
    B = union([circle(10, 10, 8), bl("M15 15L21.500 21.500", 3.2)]);
    d = 30;
  }
  if (k === "klasor") {
    B = Polygon([
      [2, 4.5],
      [9, 4.5],
      [11.5, 7],
      [22, 7],
      [22, 20.5],
      [2, 20.5],
    ]);
    d = 28.5;
  }
  if (k === "ayar") {
    B = union([
      circle(12, 12, 7.8),
      ...range(8).map((i) =>
        rotate(
          Polygon([
            [10, 1.2],
            [14, 1.2],
            [14.7, 6],
            [9.3, 6],
          ]),
          45 * i,
          [12, 12],
        ),
      ),
    ]).difference(circle(12, 12, 3));
    d = 27;
  }
  ust = Polygon([
    [-40, -40],
    [d + 39.2, -40],
    [-40, d + 39.2],
  ]);
  alt = Polygon([
    [60, 60],
    [d - 59.2, 60],
    [60, d - 59.2],
  ]);
  u = B.intersection(ust);
  a = B.intersection(alt).difference(delik);
  return [union([u.difference(u.buffer(-w, { ...J })), det]).intersection(u), u.difference(det), a];
}
export function kiri16(k) {
  let w, det, delik, d, B, ust, alt, u;
  w = 1.25;
  det = delik = EMPTY;
  d = 19;
  if (k === "fatura") {
    B = Polygon([
      [3, 1],
      [13, 1],
      [13, 15],
      [11.33, 13.4],
      [9.67, 15],
      [8, 13.4],
      [6.33, 15],
      [4.67, 13.4],
      [3, 15],
    ]);
    d = 18.5;
    det = bl("M5.500 4.500H11M5.500 7.500H8", 1);
  }
  if (k === "xml") {
    B = Polygon([
      [2, 1],
      [10, 1],
      [14, 5],
      [14, 15],
      [2, 15],
    ]);
    d = 19;
    det = bl("M6.800 5L4.800 7L6.800 9", 1.3);
    delik = bl("M9.700 9.300L11.700 11.300L9.700 13.300", 1.3);
  }
  if (k === "kaydet") {
    B = Polygon([
      [2, 2],
      [11.5, 2],
      [14, 4.5],
      [14, 14],
      [2, 14],
    ]);
    d = 20;
    det = bl("M5.500 2V5.500H10.500V2", 1);
    delik = box(9.5, 12, 12.5, 13);
  }
  if (k === "ara") {
    B = union([circle(6.5, 6.5, 5.5), bl("M10 10L14.600 14.600", 2.4)]);
    d = 20;
  }
  if (k === "klasor") {
    B = Polygon([
      [1, 3],
      [6, 3],
      [8, 5],
      [15, 5],
      [15, 14],
      [1, 14],
    ]);
    d = 19.5;
  }
  if (k === "ayar") {
    B = union([
      circle(8, 8, 5.2),
      ...range(8).map((i) =>
        rotate(
          Polygon([
            [6.6, 0.8],
            [9.4, 0.8],
            [9.9, 4],
            [6.1, 4],
          ]),
          45 * i,
          [8, 8],
        ),
      ),
    ]).difference(circle(8, 8, 2));
    d = 18.5;
  }
  ust = Polygon([
    [-40, -40],
    [d + 39.35, -40],
    [-40, d + 39.35],
  ]);
  alt = Polygon([
    [60, 60],
    [d - 59.35, 60],
    [60, d - 59.35],
  ]);
  u = B.intersection(ust);
  return [union([u.difference(u.buffer(-w, { ...J })), det]).intersection(u), u.difference(det), B.intersection(alt).difference(delik)];
}

export function kem16(k) {
  let B, f, _, e, _s;
  if (k === "fatura") {
    return [
      area(
        "M3 6.500A1.500 1.500 0 0 1 4.500 5H11.500A1.500 1.500 0 0 1 13 6.500V15L11.330 13.800L9.670 15L8 13.800L6.330 15L4.670 13.800L3 15z",
      ),
      rl("M5.500 8.500H10.500M5.500 11H8", 1.1),
      EMPTY,
      [8, 2.7, 5.4, 0],
    ];
  }
  if (k === "xml") {
    return [
      area(
        "M2 6.600A1.600 1.600 0 0 1 3.600 5H12.400A1.600 1.600 0 0 1 14 6.600V13.400A1.600 1.600 0 0 1 12.400 15H3.600A1.600 1.600 0 0 1 2 13.400z",
      ),
      rl("M6.700 8L4.900 10L6.700 12M9.300 8L11.100 10L9.300 12", 1.1),
      EMPTY,
      [8, 3, 5.4, 0],
    ];
  }
  if (k === "kaydet") {
    B = area("M2 6.300A1.300 1.300 0 0 1 3.300 5H11.600L14 7.400V13.700A1.300 1.300 0 0 1 12.700 15H3.300A1.300 1.300 0 0 1 2 13.700z");
    return [B, union([bl("M5.500 15V11.500H10.500V15", 1), bl("M6.500 5V7.500H9.500V5", 1)]).intersection(B), EMPTY, [8, 3, 5.6, 0]];
  }
  if (k === "ara") {
    return [circle(7.3, 9.5, 5), EMPTY, rl("M11.100 13.100L13.200 15.100", 1.6), [7.3, 2.7, 6, 8]];
  }
  if (k === "klasor") {
    return [
      area(
        "M1 6.700A1.200 1.200 0 0 1 2.200 5.500H6L7 6.500H13.800A1.200 1.200 0 0 1 15 7.700V13.800A1.200 1.200 0 0 1 13.800 15H2.200A1.200 1.200 0 0 1 1 13.800z",
      ),
      rl("M4 12.500H6.500", 1),
      EMPTY,
      [8, 3.2, 6.1, 0],
    ];
  }
  f = (g) => scale(g, 2 / 3, 2 / 3, [0, 0]);
  [B, _, e, _s] = object(k);
  return [f(B), circle(8, 10, 2).difference(circle(8, 10, 0.9)), e, [8, 2.6, 6.2, 6]];
}

export function kemono(k, m) {
  let B, det, ek, yer, w, g;
  [B, det, ek, yer] = m === 24 ? object(k) : kem16(k);
  w = m === 24 ? 1.5 : 1.15;
  g = k === "ayar" ? (m === 24 ? circle(12, 15, 2.5) : circle(8, 10, 1.7)) : EMPTY;
  return [toPath(union([B.difference(B.buffer(-w)), det, ek])), toPath(union([B.difference(det).difference(g), ek])), toPath(B), yer];
}

export function earPaths(n, m) {
  let d, i, s, f, r, dolu, bos, ince;
  [d, i, s] = ear(n);
  f = m === 16 ? 2 / 3 : 1;
  [d, i] = [d, i].map((x) => scale(x, f, f, [0, 0]));
  r = m === 24 ? 1.25 : 1.05;
  dolu = d.difference(i);
  bos = s ? dolu : d.difference(d.buffer(-r));
  ince = s ? i : i.intersection(union([d.buffer(-r - (m === 24 ? 0.5 : 0.25)), d.difference(d.buffer(-r))]));
  if (!s) {
    ince = i.intersection(d.buffer(-r - (m === 24 ? 0.5 : 0.25)));
  }
  return [toPath(bos), toPath(dolu), toPath(ince), toPath(i), decimals(-d.bounds[1]), decimals(d.bounds[2])];
}
