import { forwardRef } from "react";
import { path, pickMaster, svg } from "./createIcon.js";

// data: { [size]: [outline, filled, accent, then the same for the left cut, (accent when filled, right and left)] }
export function createCutIcon(name, defaultCut, data) {
  const Icon = forwardRef(function Icon(
    { size = 24, color = "currentColor", accent, filled = false, cut = defaultCut, title, ...rest }, ref
  ) {
    const m = pickMaster(data, size);
    const o = cut === "left" ? 3 : 0;
    return svg(ref, m, size, title, rest, [path("m", data[m][o + (filled ? 1 : 0)], color), path("a", (filled && data[m][6 + o / 3]) || data[m][o + 2], accent ?? color)]);
  });
  Icon.displayName = name;
  return Icon;
}
