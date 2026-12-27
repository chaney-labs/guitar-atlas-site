// The waiting list's pure parts, shared by the form, the page and the API
// route. No environment, network or React here, so `npm test` can run it.

export type WaitlistStatus = "ok" | "invalid" | "busy" | "error";

const STATUSES: readonly unknown[] = ["ok", "invalid", "busy", "error"];

/** One of our own statuses, or null for anything else (URLs can say anything). */
export function parseStatus(value: unknown): WaitlistStatus | null {
  return STATUSES.includes(value) ? (value as WaitlistStatus) : null;
}

// Plain ASCII with a dot in the domain: stricter than the browser's own check,
// which accepts "me@gmail". The first character is a letter, digit or
// underscore, so a spreadsheet never reads an exported address as a formula.
// The database function join_waitlist() makes the same check; change both.
const EMAIL =
  /^[a-z0-9_][a-z0-9.!#$%&'*+/=?^_`{|}~-]{0,63}@([a-z0-9-]+\.)+[a-z][a-z0-9-]*[a-z0-9]$/;

/** The address as it is stored (trimmed, lower case), or null if it isn't one. */
export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  return email.length <= 254 && EMAIL.test(email) ? email : null;
}

/** `utm_source` cut down to 40 safe characters; "" when there is none. */
export function cleanUtmSource(raw: string | string[] | null | undefined): string {
  const first = Array.isArray(raw) ? raw[0] : raw;
  return (first ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 40);
}

/**
 * True when a browser says the request came from a page on this same site.
 * Sec-Fetch-Site settles it when present (a page can't fake it); older
 * browsers only send Origin, which has to match the host being asked.
 */
export function isSameOrigin(headers: Headers): boolean {
  const site = headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const origin = headers.get("origin");
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  if (!origin || !host || !URL.canParse(origin)) return false;
  return new URL(origin).host === host;
}

/**
 * Allows `max` calls per key in each `windowMs`. Holds at most `maxKeys` keys,
 * dropping the oldest, so a flood of keys can't fill the memory.
 */
export function createLimiter(max: number, windowMs: number, maxKeys = 10_000) {
  const windows = new Map<string, { count: number; endsAt: number }>();
  return function allow(key: string, now = Date.now()): boolean {
    const current = windows.get(key);
    if (current && now < current.endsAt) {
      current.count += 1;
      return current.count <= max;
    }
    // Deleting first moves the key to the end, so the Map stays oldest-first.
    windows.delete(key);
    if (windows.size >= maxKeys) {
      windows.delete(windows.keys().next().value!);
    }
    windows.set(key, { count: 1, endsAt: now + windowMs });
    return true;
  };
}
