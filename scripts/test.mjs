// Renders every icon with every prop combination and checks the output.
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import * as kiri from "mikon-icons/kiri";
import * as sumi from "mikon-icons/sumi";
import * as kemono from "mikon-icons/kemono";
const names = (s) => Object.keys(s).filter((n) => n.endsWith("Icon")).sort();
const all = names(kiri), errors = [];
let count = 0;
for (const s of [sumi, kemono]) if (names(s).join() !== all.join()) errors.push("sets do not export the same icons");
const check = (label, C, props) => {
  const out = render(h(C, { accent: "#f00", ...props })); count++;
  if (/NaN|undefined|null|Infinity/.test(out)) errors.push(`${label}: broken value`);
  if (!/<path[^>]* d="M/.test(out)) errors.push(`${label}: empty`);
  return out;
};
for (const n of all) for (const size of [16, 24, 48]) {
  const state = (s, p) => { const a = check(n, s[n], { size, ...p }), b = check(n, s[n], { size, filled: true, ...p }); if (a === b) errors.push(`${n} ${size}: filled equals unfilled`); return a; };
  state(sumi, {});
  if (state(kiri, { cut: "left" }) === state(kiri, { cut: "right" })) errors.push(`${n} ${size}: cuts are equal`);
  if (size < 48) for (const race of Object.keys(kemono.races)) state(kemono, { race });
}
console.log(`${all.length} icons, ${count} renders, ${errors.length} errors`);
if (errors.length) { console.log([...new Set(errors)].slice(0, 40).join("\n")); process.exit(1); }
