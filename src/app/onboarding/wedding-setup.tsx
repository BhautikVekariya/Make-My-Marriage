import Link from "next/link";
import { FlowForm, type WeddingSettings } from "@/components/account/flow-form";
import { Mandap } from "./mandap";

export function WeddingSetup({ settings }: { settings?: WeddingSettings }) {
  const zones = Intl.supportedValuesOf("timeZone").filter(
    (zone) => !["Asia/Kolkata", "Asia/Calcutta", "UTC"].includes(zone),
  );
  if (
    settings &&
    !["Asia/Kolkata", "UTC", ...zones].includes(settings.timeZone)
  )
    zones.unshift(settings.timeZone);
  return (
    <div className="min-h-dvh bg-linear-to-br from-sage/55 via-ivory to-champagne/15">
      <header className="border-b border-border bg-white px-4 sm:px-8">
        <div className="mx-auto flex min-h-18 max-w-5xl items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-sm font-extrabold text-petrol sm:text-base"
          >
            <svg
              aria-hidden="true"
              width="42"
              height="36"
              viewBox="0 0 42 36"
              fill="none"
              strokeWidth="2.4"
            >
              <circle cx="15" cy="19" r="12" stroke="currentColor" />
              <circle cx="27" cy="19" r="12" className="stroke-champagne" />
              <path d="M23 10a12 12 0 0 1 4 9" stroke="currentColor" />
            </svg>
            Make My Marriage
          </Link>
          <div className="text-right [&_form]:mt-0 [&_button]:bg-transparent [&_button]:px-2 [&_button]:text-sm [&_button]:text-petrol [&_button:hover]:underline">
            <FlowForm flow="logout" />
          </div>
        </div>
      </header>
      <main className="mx-auto grid max-w-[68rem] gap-6 px-4 py-6 sm:px-8 sm:py-12 lg:grid-cols-[3fr_2fr] lg:gap-8 lg:py-16">
        <section className="min-w-0 rounded-3xl border border-border bg-white p-6 shadow-panel sm:p-10">
          <p className="font-heading text-xs font-extrabold tracking-[.18em] text-petrol uppercase">
            Wedding setup
          </p>
          <h1 className="mt-4 font-editorial text-[2rem] leading-tight tracking-tight text-petrol sm:text-[2.35rem]">
            Let’s bring your wedding to life
          </h1>
          <p className="mt-3 text-sm leading-6 text-on-surface-variant">
            Fields marked with <span className="text-danger">*</span> are
            required.
          </p>
          <FlowForm flow="wedding" settings={settings} timeZones={zones} />
        </section>
        <div
          aria-hidden="true"
          className="flex items-center justify-center overflow-hidden rounded-3xl border border-petrol/10 bg-linear-to-b from-[#e4efe9] to-[#f6ebda] p-5 shadow-panel"
        >
          <Mandap />
        </div>
      </main>
    </div>
  );
}
