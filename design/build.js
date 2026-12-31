// Writes the icon data in src/ from the drawings in this folder.
import { writeFileSync } from "node:fs";
import * as first from "./first.js";
import { decimals, toPath } from "./geometry.js";
import { T_ } from "./recipes.js";
import * as second from "./second.js";
import * as styles from "./styles.js";

const FIRST = { fatura: "Invoice", xml: "XmlFile", kaydet: "Save", ara: "Search", klasor: "Folder", ayar: "Settings" };
const names = { ...FIRST, ...second.YENI, ...Object.fromEntries(Object.keys(T_).map((k) => [k, k])) };
const from = (k) => (k in T_ ? styles : second);
const bySize = (sizes, f) => Object.fromEntries(sizes.map((m) => [m, f(m)]));

function kiri(k, m) {
  if (k in FIRST) {
    const right = m === 16 ? first.kiri16(k) : first.kiri24(k);
    return [...right, ...second.eski_sol(k, m, right)];
  }
  const right = from(k).kiri(k, m), left = from(k).kiri(k, m, true);
  return [...right.slice(0, 3), ...left.slice(0, 3), ...(right.length > 3 ? [right[3], left[3]] : [])];
}
function kemono(k, m) {
  if (k in FIRST) return first.kemono(k, m);
  const [line, solid, body, at] = from(k).kemono(k, m);
  return [toPath(line), toPath(solid), toPath(body), at.map(decimals)];
}
const sumi = (k, m, filled) => (k in FIRST ? first : from(k)).sumi(k, m, filled);
const detail = { 16: 0.02, 24: 0.025, 48: 0.045 };
const races = { ...first.FIRST_RACES, ...second.IRKI, ...Object.fromEntries(Object.entries(T_).map(([k, t]) => [k, t.irk])) };
const cutLeft = (k) => k === "ileri" || T_[k]?.ters;

const write = (file, text) => writeFileSync(new URL(`../src/${file}`, import.meta.url), text);
const icons = (create, options, data) => Object.entries(names).map(([k, name]) =>
  `export const ${name}Icon = /*#__PURE__*/ ${create}("${name}Icon", ${options(k)}${JSON.stringify(data(k))});\n`).join("");
const types = (type) => Object.values(names).map((name) => `export const ${name}Icon: ${type};\n`).join("");

write("races.js", `export const races = {\n${first.RACES.map((n) => `  ${n}: ${JSON.stringify(bySize([16, 24], (m) => first.earPaths(n, m)))},\n`).join("")}};\n`);
write("kiri.js", 'import { createCutIcon } from "./createCutIcon.js";\n' +
  icons("createCutIcon", (k) => (cutLeft(k) ? '"left", ' : '"right", '), (k) => bySize([16, 24], (m) => kiri(k, m).map((g) => toPath(g)))));
write("sumi.js", 'import { createIcon } from "./createIcon.js";\n' +
  icons("createIcon", () => "", (k) => bySize([16, 24, 48], (m) => [false, true].map((filled) => toPath(sumi(k, m, filled), detail[m])))));
write("kemono.js", 'import { createRaceIcon } from "./createRaceIcon.js";\nexport { races } from "./races.js";\n' +
  icons("createRaceIcon", (k) => `"${races[k]}", `, (k) => bySize([16, 24], (m) => kemono(k, m))));
write("kiri.d.ts", 'import type { CutIcon } from "./types.js";\nexport type { CutIcon, CutIconProps } from "./types.js";\n' + types("CutIcon"));
write("sumi.d.ts", 'import type { Icon } from "./types.js";\nexport type { Icon, IconProps } from "./types.js";\n' + types("Icon"));
write("kemono.d.ts", 'import type { Race, RaceIcon } from "./types.js";\nexport type { Race, RaceIcon, RaceIconProps } from "./types.js";\nexport const races: Record<Race, unknown>;\n' + types("RaceIcon"));

// a plain text guide for AI assistants
writeFileSync(new URL("../llms.txt", import.meta.url), `# mikon-icons

> ${Object.keys(names).length} React icons in three styles. Every style exports the same component names.

Install: npm install mikon-icons (React 18 or newer, types included)

## Import

There is no root export. Import from one of these paths:

- mikon-icons/kiri: sharp shapes with one diagonal cut, one or two colors
- mikon-icons/sumi: manga ink, one color
- mikon-icons/kemono: animal ears and horns, one or two colors

\`\`\`jsx
import { SaveIcon } from "mikon-icons/kiri";

<SaveIcon size={24} filled accent="#ff4a26" cut="left" />
\`\`\`

## Props

No prop is required.

- size: number or string, default 24. 16 and 24 are separate drawings, sumi also has 48.
- filled: boolean, default false.
- color: string, default currentColor.
- accent: string, no default. Second color in kiri and kemono. No effect in sumi.
- cut: "left" or "right", kiri only. Default "right", except ${Object.keys(names).filter(cutLeft).map((k) => names[k] + "Icon").join(" and ")} ("left").
- race: kemono only, the default depends on the icon. One of: ${first.RACES.join(", ")}.
- title: string, no default. Accessible name. Without it the icon is hidden from screen readers.

Other props and ref go to the svg element.

## Icons

Use only these names:

${Object.values(names).map((n) => `- ${n}Icon`).sort().join("\n")}
`);
console.log(`${Object.keys(names).length} icons`);
