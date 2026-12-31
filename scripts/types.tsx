import { SaveIcon } from "mikon-icons/kiri";
import { SaveIcon as Ink } from "mikon-icons/sumi";
import { SaveIcon as Ears } from "mikon-icons/kemono";
export const ok = [<SaveIcon key={1} cut="left" size={16} filled accent="red" />, <Ink key={2} title="Save" />, <Ears key={3} race="kitsune" />];
// @ts-expect-error sumi has no cut
export const bad1 = <Ink cut="left" />;
// @ts-expect-error unknown race
export const bad2 = <Ears race="dog" />;
