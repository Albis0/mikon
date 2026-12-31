import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** px, default 24. The closest native drawing (16, 24, 48) is picked. */
  size?: number | string;
  /** default currentColor */
  color?: string;
  /** second color; omit for a single-color icon */
  accent?: string;
  filled?: boolean;
  title?: string;
}
export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
export type Race = "neko" | "kitsune" | "inu" | "ookami" | "usagi" | "nezumi" | "kuma" | "tanuki" | "tora" | "uma" | "ushi" | "hitsuji" | "shika" | "oni" | "akuma" | "ryu" | "elf" | "koumori";
export interface RaceIconProps extends IconProps {
  /** ears or horns; defaults to the race of the icon */
  race?: Race;
}
export type RaceIcon = ForwardRefExoticComponent<RaceIconProps & RefAttributes<SVGSVGElement>>;
export interface CutIconProps extends IconProps {
  /** which bottom corner is cut off; default right (left for RedoIcon and LightningIcon) */
  cut?: "left" | "right";
}
export type CutIcon = ForwardRefExoticComponent<CutIconProps & RefAttributes<SVGSVGElement>>;
