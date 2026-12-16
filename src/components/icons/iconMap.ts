import type { ComponentType, SVGProps } from "react";
import {
  BottleIcon,
  CalendarIcon,
  ClockIcon,
  CowIcon,
  DiyaIcon,
  DropIcon,
  LeafIcon,
  MedalIcon,
  PailIcon,
  ShedIcon,
  ShieldCheckIcon,
  SnowflakeIcon,
  StethoscopeIcon,
  StoreIcon,
  SunriseIcon,
  WalletIcon,
} from "./index";

/** Lets data files refer to icons by name. */
export const iconMap = {
  bottle: BottleIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  cow: CowIcon,
  diya: DiyaIcon,
  drop: DropIcon,
  leaf: LeafIcon,
  medal: MedalIcon,
  pail: PailIcon,
  shed: ShedIcon,
  shield: ShieldCheckIcon,
  snowflake: SnowflakeIcon,
  stethoscope: StethoscopeIcon,
  store: StoreIcon,
  sunrise: SunriseIcon,
  wallet: WalletIcon,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement> & { size?: number }>>;

export type IconName = keyof typeof iconMap;
