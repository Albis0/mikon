import { createElement, forwardRef } from "react";

// the drawing that fits the size best: 16, 24, and 48 in sumi
export function pickMaster(data, size) {
  const px = Number.parseFloat(size) || 24;
  const all = Object.keys(data).map(Number).sort((a, b) => a - b);
  let m = all[0];
  for (const x of all) if (px >= x * 0.84) m = x;
  return m;
}
export const path = (key, d, fill, extra) =>
  d ? createElement("path", { key, d, fill, fillRule: "evenodd", ...extra }) : null;
export function svg(ref, m, size, title, rest, children) {
  return createElement("svg", {
    ref, xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: `0 0 ${m} ${m}`, fill: "none",
    role: title ? "img" : undefined, "aria-hidden": title ? undefined : true, ...rest,
  }, title ? createElement("title", { key: "t" }, title) : null, ...children);
}
// data: { [size]: [outline, filled, accent] }
export function createIcon(name, data) {
  const Icon = forwardRef(function Icon(
    { size = 24, color = "currentColor", accent, filled = false, title, ...rest }, ref
  ) {
    const m = pickMaster(data, size);
    const [line, solid, mark] = data[m];
    return svg(ref, m, size, title, rest, [path("m", filled ? solid : line, color), path("a", mark, accent ?? color)]);
  });
  Icon.displayName = name;
  return Icon;
}
