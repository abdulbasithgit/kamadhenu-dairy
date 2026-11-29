import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "gold" | "whatsapp" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-[0.01em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white shadow-softer hover:bg-navy-900",
  outline: "border border-navy text-navy hover:bg-navy hover:text-white",
  gold: "border border-gold bg-gold-100 text-navy hover:bg-gold hover:text-navy-900",
  whatsapp: "bg-whatsapp text-white shadow-softer hover:bg-whatsapp-dark",
  ghost: "text-navy hover:bg-navy-100",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3 text-base",
};

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
  /** Allow the label to wrap onto two lines (long Tamil labels on small phones) */
  wrap = false,
): string {
  return cn(
    base,
    wrap ? "text-center" : "whitespace-nowrap",
    variants[variant],
    sizes[size],
    className,
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Let a long label wrap instead of staying on one line */
  wrap?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonLinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & {
    /** Opens in a new tab with safe rel attributes (use for wa.me, maps, etc.) */
    external?: boolean;
  };

/** A link styled as a button. Uses next/link for internal routes. */
export function ButtonLink({
  variant,
  size,
  wrap,
  className,
  external,
  href,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className, wrap);
  if (external) {
    return (
      <a
        href={typeof href === "string" ? href : href.toString()}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...(props as ComponentPropsWithoutRef<"a">)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "className">;

export function Button({
  variant,
  size,
  wrap,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className, wrap)}
      {...props}
    >
      {children}
    </button>
  );
}
