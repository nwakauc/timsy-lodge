import { property } from "@/data/property";

/**
 * Builds a wa.me link with a prefilled message. Pass a room/context name to
 * personalise the enquiry (e.g. from a room detail page).
 */
export function whatsappHref(context?: string) {
  const base = "Hi Timcy Lodge, I would like to enquire about availability.";
  const message = context ? `${base} I'm interested in: ${context}.` : base;
  return `https://wa.me/${property.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappMessageHref(message: string) {
  return `https://wa.me/${property.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
