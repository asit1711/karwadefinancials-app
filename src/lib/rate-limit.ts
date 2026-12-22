const windowMs = 10 * 60 * 1000;
const limit = 5;
const attempts = new Map<string, number[]>();

/**
 * Allows five tries every ten minutes from one address. The count lives in this
 * server's memory, so on serverless hosting it slows abuse down rather than
 * stopping it completely.
 */
export function isRateLimited(key: string, now = Date.now()) {
  for (const [other, times] of attempts) {
    if (times.every((time) => now - time >= windowMs)) attempts.delete(other);
  }
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) return true;
  attempts.set(key, [...recent, now]);
  return false;
}
