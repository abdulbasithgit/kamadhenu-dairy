"use client";

import { useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { CheckIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { visitForm } from "@/data/farm";
import { format } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";
import {
  isFutureDate,
  normalizeIndianMobile,
  submitEnquiry,
  tomorrowIso,
} from "@/lib/forms";

type Field = "name" | "phone" | "date" | "people" | "message";
type Errors = Partial<Record<Field, string>>;

const subscribeNoop = () => () => {};

const inputClass =
  "block w-full min-h-12 rounded-lg border bg-white px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-navy aria-[invalid=true]:border-red-700";

/**
 * Farm visit request: validated on the client (10-digit mobile, future date),
 * with a hidden honeypot field for bots. Sends through WhatsApp via the shared
 * submitEnquiry() helper (order-sheet hook is disabled for now).
 */
export function FarmVisitForm() {
  const { locale, t } = useI18n();
  const copy = t.farm.visit;
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState<string | null>(null);
  // Earliest bookable date – known only in the browser (the page is pre-built)
  const minDate = useSyncExternalStore(
    subscribeNoop,
    () => tomorrowIso(),
    () => undefined,
  );

  const idFor = (field: Field) => `${uid}-${field}`;

  function validate(data: FormData) {
    const next: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = normalizeIndianMobile(String(data.get("phone") ?? ""));
    const date = String(data.get("date") ?? "");
    const people = Number(data.get("people"));
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) next.name = copy.errors.name;
    if (!phone) next.phone = copy.errors.phone;
    if (!date) next.date = copy.errors.dateRequired;
    else if (!isFutureDate(date)) next.date = copy.errors.dateFuture;
    if (!Number.isInteger(people) || people < 1 || people > visitForm.maxPeople) {
      next.people = format(copy.errors.people, { max: visitForm.maxPeople });
    }
    if (message.length > visitForm.maxMessageLength) next.message = copy.errors.message;
    return { errors: next, values: { name, phone, date, people, message } };
  }

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never see or fill this field
    if (String(data.get("company") ?? "").trim() !== "") {
      form.reset();
      setSentHref("");
      return;
    }

    const { errors: found, values } = validate(data);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const prettyDate = new Date(`${values.date}T00:00:00`).toLocaleDateString(
      locale === "ta" ? "ta-IN" : "en-IN",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" },
    );
    const prettyPhone = `+91 ${values.phone!.slice(0, 5)} ${values.phone!.slice(5)}`;

    const href = submitEnquiry({
      kind: "farm-visit",
      title: copy.whatsappTitle,
      fields: {
        [copy.fields.name]: values.name,
        [copy.fields.phone]: prettyPhone,
        [copy.fields.date]: prettyDate,
        [copy.fields.people]: values.people,
        [copy.fields.message]: values.message,
      },
      data: { ...values, phone: values.phone!, locale },
    });
    form.reset();
    setSentHref(href);
  }

  if (sentHref !== null) {
    return (
      <div
        role="status"
        className="rounded-lg border border-leaf/40 bg-sage-50 p-6 text-center sm:p-8"
      >
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-leaf-700 text-white">
          <CheckIcon size={26} />
        </span>
        <h3 className="text-subhead ta:text-xl">{copy.success.title}</h3>
        <p className="mt-2 text-body text-ink-muted ta:text-base">{copy.success.text}</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {sentHref && (
            <a
              href={sentHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-700"
            >
              <WhatsAppIcon size={18} />
              {copy.success.again}
            </a>
          )}
          <button
            type="button"
            onClick={() => setSentHref(null)}
            className="font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-700"
          >
            {copy.success.another}
          </button>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-describedby={`${uid}-note`}
      className="relative rounded-lg border border-gold bg-cream-50 p-1.5 shadow-soft"
    >
      <div className="rounded-md border border-gold-300 p-5 sm:p-8">
        {errorCount > 0 && (
          <p
            role="alert"
            className="mb-5 rounded-lg border border-red-700/40 bg-red-50 px-4 py-2 text-sm font-semibold text-red-800"
          >
            {copy.errors.summary}
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id={idFor("name")} label={copy.fields.name} error={errors.name}>
            <input
              id={idFor("name")}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? `${idFor("name")}-error` : undefined}
              className={cn(inputClass, "border-gold/70")}
            />
          </FormField>

          <FormField
            id={idFor("phone")}
            label={copy.fields.phone}
            hint={copy.hints.phone}
            error={errors.phone}
          >
            <input
              id={idFor("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              maxLength={16}
              placeholder="98765 43210"
              aria-invalid={!!errors.phone}
              aria-describedby={`${idFor("phone")}-hint${errors.phone ? ` ${idFor("phone")}-error` : ""}`}
              className={cn(inputClass, "border-gold/70 tracking-wide")}
            />
          </FormField>

          <FormField
            id={idFor("date")}
            label={copy.fields.date}
            hint={copy.hints.date}
            error={errors.date}
          >
            <input
              id={idFor("date")}
              name="date"
              type="date"
              required
              min={minDate}
              aria-invalid={!!errors.date}
              aria-describedby={`${idFor("date")}-hint${errors.date ? ` ${idFor("date")}-error` : ""}`}
              className={cn(inputClass, "border-gold/70")}
            />
          </FormField>

          <FormField
            id={idFor("people")}
            label={copy.fields.people}
            hint={format(copy.hints.people, { max: visitForm.maxPeople })}
            error={errors.people}
          >
            <input
              id={idFor("people")}
              name="people"
              type="number"
              inputMode="numeric"
              required
              min={1}
              max={visitForm.maxPeople}
              defaultValue={2}
              aria-invalid={!!errors.people}
              aria-describedby={`${idFor("people")}-hint${errors.people ? ` ${idFor("people")}-error` : ""}`}
              className={cn(inputClass, "border-gold/70")}
            />
          </FormField>

          <FormField
            id={idFor("message")}
            label={copy.fields.message}
            optional={copy.optional}
            error={errors.message}
            className="sm:col-span-2"
          >
            <textarea
              id={idFor("message")}
              name="message"
              rows={4}
              maxLength={visitForm.maxMessageLength}
              placeholder={copy.hints.message}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? `${idFor("message")}-error` : undefined}
              className={cn(inputClass, "resize-y border-gold/70")}
            />
          </FormField>
        </div>

        {/* Honeypot – hidden from people and screen readers; bots tend to fill it */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor={`${uid}-company`}>Company</label>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="mt-7 flex flex-col items-start gap-3">
          <Button
            type="submit"
            variant="whatsapp"
            size="lg"
            wrap
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon size={20} />
            {copy.submit}
          </Button>
          <p id={`${uid}-note`} className="text-caption text-ink-muted ta:text-sm">
            {copy.note}
          </p>
        </div>
      </div>
    </form>
  );
}

function FormField({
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
