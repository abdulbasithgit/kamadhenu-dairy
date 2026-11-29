import { DM_Sans, Fraunces, Noto_Sans_Tamil } from "next/font/google";

/**
 * Brand typography
 * - Fraunces: headings (variable; SOFT axis gives the rounded, friendly "organic" feel)
 * - DM Sans:  body, navigation, buttons, forms, product info, labels
 * - Noto Sans Tamil: all Tamil text (Fraunces / DM Sans have no Tamil letters)
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// Not preloaded: the browser only downloads it when Tamil text is on the page.
// display "optional": if it isn't ready almost immediately, the phone's own Tamil
// font is kept for this page view (Android's is Noto Sans Tamil too), so the text
// never jumps when the web font arrives. It is cached for the next page.
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-noto-tamil",
  display: "optional",
  preload: false,
});

/** Put on <html> so the CSS font variables are available everywhere. */
export const fontVariables = `${fraunces.variable} ${dmSans.variable} ${notoTamil.variable}`;
