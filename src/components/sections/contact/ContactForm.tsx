"use client";

import { useId, useState } from "react";
import {
  describedBy,
  FormErrorSummary,
  FormField,
  FormFrame,
  FormSuccess,
  Honeypot,
  honeypotFilled,
  inputClass,
} from "@/components/forms/FormParts";
import { WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { contactForm, contactSubjects } from "@/data/contact";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";
import { normalizeIndianMobile, submitEnquiry } from "@/lib/forms";

type Field = "name" | "phone" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;
type Subject = (typeof contactSubjects)[number];

const isSubject = (v: string): v is Subject => (contactSubjects as string[]).includes(v);

/**
 * Contact form: name, mobile, subject, message. Validated in the browser,
 * honeypot against bots, sent through WhatsApp via submitEnquiry()
 * (the order-sheet hook in src/lib/forms.ts is disabled for now).
 */
export function ContactForm() {
  const { locale, t } = useI18n();
  const copy = t.contact.form;
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState<string | null>(null);
  const idFor = (field: Field) => `${uid}-${field}`;

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);

    if (honeypotFilled(data)) {
      form.reset();
      setSentHref("");
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const phone = normalizeIndianMobile(String(data.get("phone") ?? ""));
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const found: Errors = {};
    if (name.length < 2) found.name = copy.errors.name;
    if (!phone) found.phone = copy.errors.phone;
    if (!isSubject(subject)) found.subject = copy.errors.subject;
    if (message.length < contactForm.minMessageLength)
      found.message = copy.errors.message;
    else if (message.length > contactForm.maxMessageLength)
      found.message = copy.errors.tooLong;
    setErrors(found);

    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid || !phone || !isSubject(subject)) {
      if (firstInvalid)
        form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const href = submitEnquiry({
      kind: "contact",
      title: copy.whatsappTitle,
      fields: {
        [copy.fields.name]: name,
        [copy.fields.phone]: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
        [copy.fields.subject]: copy.subjects[subject],
        [copy.fields.message]: message,
      },
      data: { name, phone, subject, message, locale },
    });
    form.reset();
    setSentHref(href);
  }

  if (sentHref !== null) {
    return (
      <FormSuccess
        title={copy.success.title}
        text={copy.success.text}
        againLabel={copy.success.again}
        anotherLabel={copy.success.another}
        href={sentHref}
        onAnother={() => setSentHref(null)}
      />
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${uid}-title`}
      aria-describedby={`${uid}-note`}
      className="relative rounded-lg border border-gold bg-cream-50 p-1.5 shadow-soft"
    >
      <FormFrame>
        <h3 id={`${uid}-title`} className="mb-5 text-subhead ta:text-xl">
          {copy.title}
        </h3>
        {Object.keys(errors).length > 0 && (
          <FormErrorSummary>{copy.errors.summary}</FormErrorSummary>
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
              aria-describedby={describedBy(idFor("name"), { error: !!errors.name })}
              className={inputClass}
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
              aria-describedby={describedBy(idFor("phone"), {
                hint: true,
                error: !!errors.phone,
              })}
              className={cn(inputClass, "tracking-wide")}
            />
          </FormField>

          <FormField
            id={idFor("subject")}
            label={copy.fields.subject}
            error={errors.subject}
            className="sm:col-span-2"
          >
            <select
              id={idFor("subject")}
              name="subject"
              required
              defaultValue=""
              aria-invalid={!!errors.subject}
              aria-describedby={describedBy(idFor("subject"), {
                error: !!errors.subject,
              })}
              className={cn(inputClass, "appearance-auto")}
            >
              <option value="" disabled>
                {copy.choose}
              </option>
              {contactSubjects.map((s) => (
                <option key={s} value={s}>
                  {copy.subjects[s]}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id={idFor("message")}
            label={copy.fields.message}
            error={errors.message}
            className="sm:col-span-2"
          >
            <textarea
              id={idFor("message")}
              name="message"
              rows={5}
              required
              maxLength={contactForm.maxMessageLength}
              placeholder={copy.hints.message}
              aria-invalid={!!errors.message}
              aria-describedby={describedBy(idFor("message"), {
                error: !!errors.message,
              })}
              className={cn(inputClass, "resize-y")}
            />
          </FormField>
        </div>

        <Honeypot id={`${uid}-company`} />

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
      </FormFrame>
    </form>
  );
}
