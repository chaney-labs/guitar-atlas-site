import type { Metadata } from "next";
import { cleanUtmSource, parseStatus } from "@/lib/waitlist";
import WaitlistForm from "./WaitlistForm";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Guitar Atlas is launching soon on iPhone, iPad, Mac, and the web. Join the waitlist for a TestFlight invite.",
};

export default async function Download({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const query = await searchParams;
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="font-body text-sm uppercase tracking-[0.25em] text-brand-secondary">
        Download
      </p>
      <h1 className="mt-3 text-5xl font-semibold leading-tight text-brand-cream sm:text-6xl">
        Coming soon.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-brand-cream/85">
        The full Guitar Atlas web app is live now at{" "}
        <a
          href="https://app.guitaratlas.app"
          className="text-brand-primary hover:underline"
        >
          app.guitaratlas.app
        </a>
        . The iPhone, iPad, and Mac apps are in pre-release — drop your email
        and we&apos;ll send a TestFlight invite as soon as it&apos;s ready.
      </p>

      <WaitlistForm
        initialStatus={parseStatus(query.waitlist)}
        utmSource={cleanUtmSource(query.utm_source)}
      />

      <p className="mt-4 text-xs text-brand-cream/45">
        We&apos;ll only email you about Guitar Atlas. No newsletters, no spam.
      </p>

      <div className="mt-20 grid gap-6 text-left sm:grid-cols-3">
        <PlatformCard
          name="iPhone & iPad"
          status="TestFlight invites coming soon"
        />
        <PlatformCard name="Mac" status="Available in TestFlight" />
        <PlatformCard name="Web" status="Live at app.guitaratlas.app" />
      </div>
    </section>
  );
}

function PlatformCard({ name, status }: { name: string; status: string }) {
  return (
    <div className="rounded-2xl border border-brand-cream/15 bg-brand-dark-2/40 p-6">
      <p className="font-display text-xl text-brand-cream">{name}</p>
      <p className="mt-2 text-sm text-brand-cream/70">{status}</p>
    </div>
  );
}
