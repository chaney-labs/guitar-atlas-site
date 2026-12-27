"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { parseStatus, type WaitlistStatus } from "@/lib/waitlist";

const PROBLEMS = {
  invalid: "That email address doesn’t look right. Check it and try again,",
  busy: "We’re getting a lot of requests right now. Try again in a little while,",
  error: "Sorry, that didn’t go through. Try again,",
};

// Without JavaScript this is an ordinary form: the API route sends the visitor
// back to the page with ?waitlist=<status>, which arrives as initialStatus.
export default function WaitlistForm({
  initialStatus,
  utmSource,
}: {
  initialStatus: WaitlistStatus | null;
  utmSource: string;
}) {
  const [status, setStatus] = useState<WaitlistStatus | "idle" | "sending">(
    initialStatus ?? "idle",
  );
  const [joinedAs, setJoinedAs] = useState("");
  const used = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const problemText = useRef<HTMLParagraphElement>(null);

  // Each answer changes or removes what had the focus, so put it somewhere
  // useful. Not when the page has only just loaded.
  useEffect(() => {
    if (!used.current || status === "sending") return;
    if (status === "ok") confirmation.current?.focus();
    else if (status === "idle" || status === "invalid") input.current?.focus();
    else if (document.activeElement !== input.current) button.current?.focus();
    // The message is under the button: on a small screen, bring it into view.
    problemText.current?.scrollIntoView({ block: "nearest" });
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = [...new FormData(event.currentTarget)].map(
      ([name, value]) => [name, String(value)],
    );
    used.current = true;
    setStatus("sending");
    let answer: WaitlistStatus = "error";
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams(fields),
        signal: AbortSignal.timeout(20_000),
      });
      answer = parseStatus((await response.json()).status) ?? "error";
    } catch {
      // Offline, timed out or not our answer: all "error", which says so.
    }
    setJoinedAs(Object.fromEntries(fields).email);
    setStatus(answer);
  }

  const sending = status === "sending";
  const problem =
    status === "invalid" || status === "busy" || status === "error"
      ? PROBLEMS[status]
      : null;

  return (
    // The API route's redirect ends in #waitlist; the margin clears the header.
    <div id="waitlist" className="scroll-mt-32">
      {status !== "ok" && (
        <form
          action="/api/waitlist"
          method="post"
          onSubmit={submit}
          className="mx-auto mt-12 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            ref={input}
            id="waitlist-email"
            type="email"
            name="email"
            placeholder="you@email.com"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            required
            readOnly={sending}
            aria-invalid={status === "invalid" || undefined}
            aria-describedby={problem ? "waitlist-problem" : undefined}
            // 16px on phones, sideways too (that is wider than `sm`): iOS
            // zooms the page into any smaller field.
            className="flex-1 rounded-full border border-brand-cream/30 bg-brand-dark-2/60 px-5 py-3 font-body text-base text-brand-cream placeholder:text-brand-cream/40 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 sm:text-sm sm:pointer-coarse:text-base"
          />
          {/* A trap for scripts. The name is one no browser or password
              manager autofills, so a real person can't trip it. */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="waitlist-comments">Leave this empty</label>
            <input
              id="waitlist-comments"
              type="text"
              name="comments"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          {utmSource && (
            <input type="hidden" name="utm_source" value={utmSource} />
          )}
          <button
            ref={button}
            type="submit"
            disabled={sending}
            className="grid place-content-center rounded-full bg-brand-primary px-6 py-3 font-body text-sm font-semibold tracking-wide text-brand-cream shadow-lg shadow-brand-primary/30 transition hover:bg-brand-primary/90 disabled:opacity-70"
          >
            {/* Both labels share one cell, so the button keeps its width. */}
            <span className={`[grid-area:1/1] ${sending ? "invisible" : ""}`}>
              Join waitlist
            </span>
            {sending && <span className="[grid-area:1/1]">Joining…</span>}
          </button>
        </form>
      )}

      {/* Always on the page, so a screen reader announces what appears in it.
          `underline!` below: globals.css takes the underline off every link. */}
      <div role="status">
        {status === "ok" && (
          <div
            ref={confirmation}
            tabIndex={-1}
            className="mx-auto mt-12 max-w-md rounded-2xl border border-brand-success/40 bg-brand-success/15 px-6 py-5 outline-none"
          >
            <p className="font-display text-xl text-brand-cream">
              You&rsquo;re on the list.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-cream/85 wrap-anywhere">
              We&rsquo;ll email {joinedAs || "you"} as soon as your TestFlight
              invite is ready.
            </p>
            <Link
              href="/download"
              onClick={(event) => {
                event.preventDefault();
                used.current = true;
                setStatus("idle");
              }}
              className="mt-1 inline-block py-3 text-sm text-brand-cream underline! underline-offset-4"
            >
              Add another address
            </Link>
          </div>
        )}
        {problem && (
          <p
            ref={problemText}
            id="waitlist-problem"
            className="mx-auto mt-4 scroll-mb-4 max-w-md rounded-2xl border border-brand-primary/40 bg-brand-primary/15 px-5 py-3 text-sm leading-relaxed text-brand-cream"
          >
            {problem} or email{" "}
            <a
              href="mailto:hello@guitaratlas.app"
              className="underline! underline-offset-4"
            >
              hello@guitaratlas.app
            </a>{" "}
            and we&rsquo;ll add you.
          </p>
        )}
      </div>
    </div>
  );
}
