import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { site } from "@/data/site";
import { format, formatOpeningHours, formatTimeRange } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import {
  addressLines,
  directionsHref,
  isSet,
  mailtoHref,
  telHref,
  whatsappHref,
} from "@/lib/contact";

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

/** "919876543210" → "+91 98765 43210" (falls back to "+<digits>") */
function displayWhatsapp(digits: string): string {
  const d = digits.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("91")
    ? `+91 ${d.slice(2, 7)} ${d.slice(7)}`
    : `+${d}`;
}

const actionClass =
  "mt-3 inline-flex items-center gap-1.5 font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-700";

/**
 * One card per contact method, built from src/data/site.ts.
 * A card is shown only when its value is filled in; if none are, a short
 * friendly line points to the form instead.
 */
export async function ContactCards() {
  const { locale, t } = await getI18n();
  const copy = t.contact.cards;
  const { contact, hours } = site;
  const address = addressLines();
  const directions = directionsHref();
  const businessHours = hours.business.map((h) => formatOpeningHours(locale, h, t.days));
  const deliveryTime = formatTimeRange(locale, hours.delivery.from, hours.delivery.to);

  const cards: { id: string; icon: Icon; title: string; body: ReactNode }[] = [];

  if (isSet(contact.phone)) {
    cards.push({
      id: "phone",
      icon: PhoneIcon,
      title: copy.phone,
      body: (
        <>
          <p className="text-lg font-semibold text-ink tabular-nums">{contact.phone}</p>
          <a href={telHref()} className={actionClass}>
            {copy.call}
          </a>
        </>
      ),
    });
  }
  if (isSet(contact.whatsapp)) {
    cards.push({
      id: "whatsapp",
      icon: WhatsAppIcon,
      title: copy.whatsapp,
      body: (
        <>
          <p className="text-lg font-semibold text-ink tabular-nums">
            {displayWhatsapp(contact.whatsapp)}
          </p>
          <a
            href={whatsappHref(t.whatsapp.greeting)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.chatLabel}
            className={actionClass}
          >
            {copy.chat}
          </a>
        </>
      ),
    });
  }
  if (isSet(contact.email)) {
    cards.push({
      id: "email",
      icon: MailIcon,
      title: copy.email,
      body: (
        <a href={mailtoHref()} className={`${actionClass} mt-0 break-all`}>
          {contact.email}
        </a>
      ),
    });
  }
  if (address.length > 0) {
    cards.push({
      id: "address",
      icon: MapPinIcon,
      title: copy.address,
      body: (
        <>
          <address className="text-ink not-italic">
            {address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {directions && (
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className={actionClass}
            >
              {copy.directions}
            </a>
          )}
        </>
      ),
    });
  }
  if (businessHours.length > 0 || deliveryTime) {
    cards.push({
      id: "hours",
      icon: ClockIcon,
      title: copy.hours,
      body: (
        <dl className="space-y-3">
          {businessHours.length > 0 && (
            <div>
              <dt className="text-caption font-semibold tracking-wide text-gold-700 uppercase ta:text-sm ta:normal-case">
                {copy.businessHours}
              </dt>
              {businessHours.map((line) => (
                <dd key={line} className="text-ink">
                  {line}
                </dd>
              ))}
            </div>
          )}
          {deliveryTime && (
            <div>
              <dt className="text-caption font-semibold tracking-wide text-gold-700 uppercase ta:text-sm ta:normal-case">
                {copy.deliveryHours}
              </dt>
              <dd className="text-ink">
                {format(copy.deliveryDaily, { time: deliveryTime })}
              </dd>
            </div>
          )}
        </dl>
      ),
    });
  }

  if (cards.length === 0) {
    return (
      <p className="rounded-lg border-l-2 border-gold bg-cream-50 px-5 py-4 text-body text-ink-muted ta:text-base">
        {copy.empty}
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      {cards.map(({ id, icon: Icon, title, body }) => (
        <li
          key={id}
          className="flex gap-4 rounded-lg border border-gold/50 bg-cream-50 p-5 shadow-softer"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-gold-300 rich:bg-forest-800">
            <Icon size={22} />
          </span>
          <div className="min-w-0">
            <h3 className="text-card ta:text-lg">{title}</h3>
            <div className="mt-1 text-body ta:text-base">{body}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
