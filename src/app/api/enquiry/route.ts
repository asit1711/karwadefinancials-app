import { enquirySchema } from "@/lib/enquiry";
import { isMailConfigured, sendEnquiry } from "@/lib/mailer";
import { isRateLimited } from "@/lib/rate-limit";

export const maxDuration = 30;

const maxBytes = 20_000;

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

/** Browsers send an Origin header with every POST, so another website can't use this form. */
function isSameSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameSite(request)) return reply(403, "not-allowed");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, "not-json");

  const body = await request.text();
  if (body.length > maxBytes) return reply(413, "too-long");

  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return reply(400, "not-json");
  }

  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success) return reply(400, "check-fields");
  // Pretend all is well, so automated senders learn nothing.
  if (parsed.data.leaveBlank) return reply(200);

  if (!isMailConfigured()) return reply(503, "not-connected");

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(address)) return reply(429, "too-many");

  try {
    await sendEnquiry(parsed.data);
  } catch (error) {
    // Never log the enquiry itself: it holds personal details.
    console.error("An enquiry could not be emailed:", error instanceof Error ? error.name : "unknown error");
    return reply(502, "not-sent");
  }
  return reply(200);
}
