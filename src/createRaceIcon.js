import { createElement as h, forwardRef } from "react";
import { path, pickMaster, svg } from "./createIcon.js";
import { races } from "./races.js";

// data: { [size]: [outline, filled, body, [cx, dx, y, tilt, scale]] }
// An icon only knows where ears attach; the ears are in races.js.
export function createRaceIcon(name, defaultRace, data) {
  const Icon = forwardRef(function Icon(
    { size = 24, color = "currentColor", accent, filled = false, race = defaultRace, title, ...rest }, ref
  ) {
    const m = pickMaster(data, size);
    // the mask depends only on the icon and size, so repeated ids are the same mask
    const id = `kemono-${name}-${m}-`;
    const [line, solid, body, at] = data[m];
    const [earLine, earSolid, innerLine, innerSolid, height, reach] = (races[race] ?? races[defaultRace])[m];
    const u = m / 24;
    const side = race === "elf"; // ears on the sides
    const [, , y, tilt, scale = 1] = at;
    const [cx, dx] = side && at.length > 4 ? [m / 2, 4.4 * u] : at;
    const q = side ? 0.9 : Math.min(scale, (y - 0.35 * u) / height, (Math.min(cx, m - cx) - dx - 0.1 * u) / reach); // shrink ears that would not fit
    const ears = (key, d, fill, mask) => d ? h("g", { key, mask: `url(#${id}${mask})` },
      [1, -1].map((s) => path(s, d, fill, {
        transform: `translate(${cx + s * dx} ${side ? y + 4.5 * u : y}) rotate(${side ? 0 : s * tilt}) scale(${s * q} ${q})`,
      }))) : null;
    // ears stay behind the body: a is the ear, b the inner ear with a small gap
    const mask = (key, stroke, width) => h("mask", { key, id: id + key, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: m, height: m },
      h("path", { d: `M0 0H${m}V${m}H0z`, fill: "#fff" }), h("path", { d: body, fill: "#000", stroke, strokeWidth: width * u }));
    return svg(ref, m, size, title, rest, [
      h("defs", { key: "d" }, mask("a", "#fff", 0.3), accent ? mask("b", "#000", 0.9) : null),
      ears("e", filled ? earSolid : earLine, color, "a"),
      accent && filled ? ears("u", innerSolid, color, "a") : null,
      accent ? ears("i", filled ? innerSolid : innerLine, accent, "b") : null,
      path("m", filled ? solid : line, color),
    ]);
  });
  Icon.displayName = name;
  return Icon;
}
