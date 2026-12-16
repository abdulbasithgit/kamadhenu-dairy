/**
 * Small inline SVG icon set (no icon library = smaller bundle).
 * All icons are decorative by default (aria-hidden). Give the parent
 * element an accessible label when the icon is the only content.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 20, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </Svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </Svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </Svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="M21 16l-5-5-9 9" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function WhatsAppIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.87 9.87 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
    </Svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z" />
    </Svg>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
    </Svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 5l7 7-7 7" />
    </Svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 6v12M15 6v12" />
    </Svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 7H6a2 2 0 0 0-2 2v3h5v5H4M20 7h-4a2 2 0 0 0-2 2v3h5v5h-5" />
    </Svg>
  );
}

/** Simple cow head – native breed with hump-friendly horns */
export function CowIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 5c1 2 2.5 3 4.5 3M20 5c-1 2-2.5 3-4.5 3" />
      <path d="M8 8h8l-.5 7a3.5 3.5 0 0 1-7 0z" />
      <path d="M8.5 8L6 10M15.5 8L18 10" />
      <circle cx="10.5" cy="11" r=".6" fill="currentColor" />
      <circle cx="13.5" cy="11" r=".6" fill="currentColor" />
      <path d="M10.5 15.5h3" />
    </Svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z" />
      <path d="M5 19l7-7" />
    </Svg>
  );
}

export function BottleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M10 2.5h4M10.5 2.5v3.5L8 9.5V20a1.5 1.5 0 0 0 1.5 1.5h5A1.5 1.5 0 0 0 16 20V9.5L13.5 6V2.5" />
      <path d="M8 13h8" />
    </Svg>
  );
}

export function DropIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </Svg>
  );
}

/** Kuthu vilakku / diya – tradition */
export function DiyaIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3c1.5 2 1.5 3.5 0 5-1.5-1.5-1.5-3 0-5z" />
      <path d="M4 12h16c-1 3.5-4 5.5-8 5.5S5 15.5 4 12z" />
      <path d="M9 21h6M12 17.5V21" />
    </Svg>
  );
}

export function MedalIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="14" r="5.5" />
      <path d="M8.5 9.5L6 3h4l2 4 2-4h4l-2.5 6.5" />
      <path d="M12 11.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 13.6l2-.3z" />
    </Svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </Svg>
  );
}

export function SunriseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 17a7 7 0 0 1 14 0M2.5 20.5h19M12 3v4M4.6 9.6l1.4 1.4M19.4 9.6L18 11" />
    </Svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3" />
      <rect x="4" y="8" width="16" height="11.5" rx="2" />
      <circle cx="16" cy="13.75" r="1" fill="currentColor" />
    </Svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />
      <path d="M8.75 12l2.25 2.25 4.25-4.5" />
    </Svg>
  );
}

export function GiftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="8" width="17" height="4" rx="1" />
      <path d="M5 12v8.5h14V12M12 8v12.5" />
      <path d="M12 8c-1.5-3.5-5.5-4-5.5-1.5S10 8 12 8zM12 8c1.5-3.5 5.5-4 5.5-1.5S14 8 12 8z" />
    </Svg>
  );
}

/** Cow shed / shelter */
export function ShedIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3,10.5 12,4 21,10.5" />
      <path d="M5,9v11.5h14V9" />
      <path d="M9.5,20.5v-6h5v6M9.5,14.5l5,6M14.5,14.5l-5,6" />
    </Svg>
  );
}

/** Vet care */
export function StethoscopeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6,3.5H5v5a4,4 0 0 0 8,0v-5h-1" />
      <path d="M9,12.5v2a5,5 0 0 0 10,0v-2" />
      <circle cx="19" cy="10.5" r="2" />
    </Svg>
  );
}

/** Chilling / cooling */
export function SnowflakeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12,2.5v19M3.8,7.25l16.4,9.5M3.8,16.75l16.4-9.5" />
      <path d="M9.5,4.5 12,7l2.5-2.5M9.5,19.5 12,17l2.5,2.5" />
    </Svg>
  );
}

/** Milk pail – milking */
export function PailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5,8.5h14l-1.5,11a1.5,1.5 0 0 1-1.5,1.3H8a1.5,1.5 0 0 1-1.5-1.3z" />
      <path d="M5,8.5a7,7 0 0 1 14,0" />
      <path d="M7.5,12.5h9" />
    </Svg>
  );
}

/** Shop – supply to tea shops, hotels and bakeries */
export function StoreIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4,10.5v10h16v-10" />
      <path d="M4.5,3.5h15L21,9H3z" />
      <path d="M3,9a3,3 0 0 0 6,0a3,3 0 0 0 6,0a3,3 0 0 0 6,0" />
      <path d="M9.5,20.5v-5h5v5" />
    </Svg>
  );
}

/** Open / close marker for the FAQ */
export function ChevronDownIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5,9l7,7l7-7" />
    </Svg>
  );
}
