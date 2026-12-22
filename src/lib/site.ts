import { facts } from "@/data/facts";

export const isLive = process.env.NEXT_PUBLIC_SITE_STATUS === "live";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://karwadefinancials.in").replace(/\/$/, "");

const digits = (text: string) => text.replace(/\D/g, "");

export const telHref = `tel:+${digits(facts.phone.text)}`;

export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(facts.address.text)}`;

/** A WhatsApp chat with a polite opening line already typed in. */
export function whatsappHref(message = "Hello, I would like to enquire about your financial services.") {
  return `https://wa.me/${digits(facts.whatsapp.text)}?text=${encodeURIComponent(message)}`;
}
