import { z } from "zod";

export const enquiryServices = ["Life", "Health", "Motor", "Mutual Funds", "Loans", "Something else"] as const;
export const contactMethods = ["Phone", "WhatsApp", "Email"] as const;

/**
 * Indian numbers may be typed with or without +91 or a leading 0. A number from
 * abroad is accepted when it starts with + and the country code.
 * Returns the number with its country code, or null if it does not look right.
 */
export function normalisePhone(input: string): string | null {
  const text = input.trim();
  if (/[^\d\s()+.-]/.test(text)) return null;
  const digits = text.replace(/\D/g, "");
  const local = digits.replace(/^(?:91|0)(?=\d{10}$)/, "");
  if (local.length === 10 && (!text.startsWith("+") || digits.startsWith("91"))) return `+91 ${local}`;
  if (text.startsWith("+") && !digits.startsWith("91") && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

const emailMessage = "Please enter a valid email, or choose phone or WhatsApp.";

export const enquirySchema = z
  .object({
    name: z.string().trim().min(1, "Please enter your name.").max(100, "Please use a shorter name."),
    phone: z
      .string()
      .max(30, "Please enter a 10-digit phone number.")
      .refine((value) => normalisePhone(value) !== null, "Please enter a 10-digit phone number."),
    email: z.union([z.literal(""), z.email(emailMessage).max(200, emailMessage)], emailMessage),
    service: z.enum(enquiryServices, "Please choose one."),
    method: z.enum(contactMethods, "Please choose one."),
    message: z.string().trim().max(2000, "Please keep your message under 2,000 characters."),
    consent: z.literal(true, "Please tick the box so we can contact you."),
    /** Hidden from people. Only automated senders fill it in. */
    leaveBlank: z.string().max(200),
  })
  .refine((data) => data.method !== "Email" || data.email !== "", {
    path: ["email"],
    message: emailMessage,
    when: () => true,
  });

export type Enquiry = z.infer<typeof enquirySchema>;

/** The plain-text email the office receives. */
export function enquiryEmail(enquiry: Enquiry) {
  return {
    subject: `Website enquiry: ${enquiry.service}`,
    text: [
      // Kept to one line, so a name cannot imitate the lines below it.
      `Name: ${enquiry.name.replace(/\s+/g, " ")}`,
      `Phone: ${normalisePhone(enquiry.phone)}`,
      `Email: ${enquiry.email || "Not given"}`,
      `Asking about: ${enquiry.service}`,
      `Contact by: ${enquiry.method}`,
      "",
      "Message:",
      enquiry.message || "No message",
      "",
      "They agreed to be contacted about this enquiry.",
    ].join("\n"),
  };
}
