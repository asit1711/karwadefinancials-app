import "server-only";
import nodemailer from "nodemailer";
import { enquiryEmail, type Enquiry } from "./enquiry";

/** Gmail needs only EMAIL_USER and EMAIL_PASS. The other settings are for a different provider or inbox. */
const mailSettings = () => {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_FROM, CONTACT_TO_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) return null;
  return {
    host: EMAIL_HOST || "smtp.gmail.com",
    port: Number(EMAIL_PORT) || 587,
    user: EMAIL_USER,
    pass: EMAIL_PASS,
    from: EMAIL_FROM || EMAIL_USER,
    to: CONTACT_TO_EMAIL || EMAIL_USER,
  };
};

export const isMailConfigured = () => mailSettings() !== null;

export async function sendEnquiry(enquiry: Enquiry) {
  const settings = mailSettings();
  if (!settings) throw new Error("Email is not set up. See the README.");

  const transport = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.port === 465,
    requireTLS: settings.port !== 465,
    auth: { user: settings.user, pass: settings.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  await transport.sendMail({
    from: { name: "Karwade Financial website", address: settings.from },
    to: settings.to,
    replyTo: enquiry.email || undefined,
    ...enquiryEmail(enquiry),
  });
}
