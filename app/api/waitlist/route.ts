import {
  cleanUtmSource,
  createLimiter,
  isSameOrigin,
  normalizeEmail,
  parseStatus,
  type WaitlistStatus,
} from "@/lib/waitlist";

// POST /api/waitlist: adds an address to the waiting list on the Download page.
//
// The form's own script asks for JSON and gets {status}. A plain form post (no
// JavaScript) gets a redirect back to the page, which shows the same status.
//
// Never log the address, the request body or the database's error text (that
// can quote the row it refused).

const MAX_BODY_BYTES = 4096;
const DATABASE_TIMEOUT_MS = 8000;

// Slows one visitor hammering the form. It lives in this server instance's
// memory, so it resets with the instance and isn't shared between instances:
// the hourly cap inside join_waitlist() is the real limit. Generous, because a
// school or a venue can share one IP address.
const allowVisitor = createLimiter(10, 10 * 60 * 1000);

const HTTP_CODE: Record<WaitlistStatus, number> = {
  ok: 200,
  invalid: 400,
  busy: 429,
  error: 502,
};

export async function POST(request: Request) {
  if (!isSameOrigin(request.headers)) return answer(request, "error", 403);

  const body = await readUpTo(request, MAX_BODY_BYTES);
  if (body === null) return answer(request, "error", 413);

  const form = new URLSearchParams(body);
  const utmSource = cleanUtmSource(form.get("utm_source"));
  const status = await join(form, utmSource, request.headers);
  return answer(request, status, HTTP_CODE[status], utmSource);
}

function answer(
  request: Request,
  status: WaitlistStatus,
  code: number,
  utmSource = "",
) {
  if (request.headers.get("accept")?.includes("application/json")) {
    return Response.json({ status }, { status: code });
  }
  const query = new URLSearchParams({ waitlist: status });
  if (utmSource) query.set("utm_source", utmSource); // kept for another try
  return new Response(null, {
    status: 303,
    // The fragment scrolls to the answer, which is below the fold on a phone.
    headers: { Location: `/download?${query}#waitlist` },
  });
}

async function join(
  form: URLSearchParams,
  utmSource: string,
  headers: Headers,
): Promise<WaitlistStatus> {
  // The honeypot: people never see this field, so only a script fills it in.
  // It is told it worked, and nothing is stored.
  if (form.get("comments")) return "ok";

  const email = normalizeEmail(form.get("email") ?? "");
  if (!email) return "invalid";

  // The host sets this header; its first entry is the visitor.
  const ip = headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (ip && !allowVisitor(ip)) return "busy";

  return store(email, utmSource ? `site-download:${utmSource}` : "site-download");
}

async function store(email: string, source: string): Promise<WaitlistStatus> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    const missing = [!url && "SUPABASE_URL", !key && "SUPABASE_ANON_KEY"];
    console.error(`waitlist: not set: ${missing.filter(Boolean).join(", ")}`);
    return "error";
  }

  try {
    const response = await fetch(
      `${url.replace(/\/+$/, "")}/rest/v1/rpc/join_waitlist`,
      {
        method: "POST",
        // Only `apikey`: the newer sb_publishable_ keys aren't tokens, so
        // Supabase says not to send them as `Authorization: Bearer`.
        headers: { apikey: key, "Content-Type": "application/json" },
        body: JSON.stringify({
          p_email: email,
          p_list: "guitar_atlas",
          p_source: source,
        }),
        signal: AbortSignal.timeout(DATABASE_TIMEOUT_MS),
      },
    );
    if (!response.ok) {
      console.error(`waitlist: the database answered HTTP ${response.status}`);
      return "error";
    }
    const status = parseStatus((await response.json())?.status);
    if (!status) console.error("waitlist: the database's answer made no sense");
    if (status === "busy") {
      console.error("waitlist: join_waitlist() is at its hourly cap");
    }
    return status ?? "error";
  } catch (error) {
    const kind = error instanceof Error ? error.name : "unknown error";
    console.error(`waitlist: couldn't reach the database (${kind})`);
    return "error";
  }
}

/** The body as text, or null as soon as it passes `max` bytes. */
async function readUpTo(request: Request, max: number): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > max) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}
