import type { ReactNode } from "react";
import { CheckIcon, WhatsAppIcon } from "@/components/icons";

/** Shared building blocks for the site's enquiry forms (farm visit, contact, …). */

export const inputClass =
  "block w-full min-h-12 rounded-lg border border-gold/70 bg-white px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-navy aria-[invalid=true]:border-red-700";

/** Label + control + optional hint and error, wired up by id */
export function FormField({
  id,
  label,
  hint,
  optional,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  /** Translated "optional" – shown after the label */
  optional?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {optional && (
          <span className="ml-1 font-normal text-ink-muted">({optional})</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-caption text-ink-muted ta:text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria-describedby value for a field with an optional hint and error */
export function describedBy(id: string, { hint = false, error = false }) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

/** Spam trap: hidden from people and screen readers; bots tend to fill it in */
export const HONEYPOT_NAME = "company";

export function Honeypot({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={id}>Company</label>
      <input id={id} name={HONEYPOT_NAME} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function honeypotFilled(data: FormData): boolean {
  return String(data.get(HONEYPOT_NAME) ?? "").trim() !== "";
}

/** Shown after sending: link to reopen WhatsApp + "send another" */
export function FormSuccess({
  title,
  text,
  againLabel,
  anotherLabel,
  href,
  onAnother,
}: {
  title: string;
  text: string;
  againLabel: string;
  anotherLabel: string;
  /** WhatsApp link to reopen ("" for honeypot hits – then no link) */
  href: string;
  onAnother: () => void;
}) {
  const link =
    "inline-flex items-center justify-center gap-2 font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-700";
  return (
    <div
      role="status"
      className="rounded-lg border border-leaf/40 bg-sage-50 p-6 text-center sm:p-8"
    >
      <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-leaf-700 text-white">
        <CheckIcon size={26} />
      </span>
      <h3 className="text-subhead ta:text-xl">{title}</h3>
      <p className="mt-2 text-body text-ink-muted ta:text-base">{text}</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
            <WhatsAppIcon size={18} />
            {againLabel}
          </a>
        )}
        <button type="button" onClick={onAnother} className={link}>
          {anotherLabel}
        </button>
      </div>
    </div>
  );
}

/** "Please check the highlighted fields" banner */
export function FormErrorSummary({ children }: { children: string }) {
  return (
    <p
      role="alert"
      className="mb-5 rounded-lg border border-red-700/40 bg-red-50 px-4 py-2 text-sm font-semibold text-red-800"
    >
      {children}
    </p>
  );
}

/** Double gold frame used around forms */
export function FormFrame({ children }: { children: ReactNode }) {
  return <div className="rounded-md border border-gold-300 p-5 sm:p-8">{children}</div>;
}
