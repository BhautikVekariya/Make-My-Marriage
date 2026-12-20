import Link from "next/link";
import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  Globe2,
  MapPin,
  Pencil,
} from "lucide-react";
import {
  WeddingHeader,
  type WeddingMember,
} from "@/components/account/wedding-header";
import { weddingCountdown } from "@/modules/weddings/countdown";

type Wedding = {
  brideName: string;
  groomName: string;
  title?: string | null;
  description?: string | null;
  weddingDate: string;
  timeZone: string;
  city: string;
};

export function WeddingSummary({
  wedding,
  member,
  editHref = "/onboarding",
}: {
  wedding: Wedding;
  member: WeddingMember;
  editHref?: string;
}) {
  const {
    brideName,
    groomName,
    weddingDate,
    timeZone,
    title,
    description,
    city,
  } = wedding;
  const date = new Date(weddingDate);
  const displayDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
  const zoneName = new Intl.DateTimeFormat("en-IN", {
    timeZone,
    timeZoneName: "long",
  })
    .formatToParts(date)
    .find((part) => part.type === "timeZoneName")?.value;
  return (
    <div className="min-h-dvh bg-linear-to-b from-[#f1edf2] via-ivory to-sage/25">
      <WeddingHeader member={member} />
      <main className="mx-auto max-w-5xl px-5 pb-14 text-center wrap-anywhere">
        <section className="flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-center py-12 sm:py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-petrol/10 bg-sage/50 px-4 py-2 font-heading text-[11px] font-extrabold tracking-[.14em] text-petrol uppercase">
            <BadgeCheck size={16} aria-hidden="true" />
            Your wedding is ready
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 128 70"
            className="mt-7 mb-3 w-28 stroke-champagne"
            fill="none"
            strokeWidth="1.35"
            strokeLinecap="round"
          >
            <path d="M9 66Q19 31 64 15Q109 31 119 66M22 66Q31 40 64 26Q97 40 106 66M64 2L67 8L64 14L61 8Z" />
            <path d="M64 58Q51 47 64 36Q77 47 64 58ZM64 58Q48 58 45 43Q59 44 64 58Q69 44 83 43Q80 58 64 58Z" />
          </svg>
          <p className="max-w-2xl font-editorial text-xl text-[#74586a] italic">
            {title || "The wedding of"}
          </p>
          <h1 className="mt-3 max-w-full font-editorial text-[clamp(2.6rem,6vw,5.25rem)] leading-[1.12] tracking-tight text-[#512e46]">
            {brideName} <span className="italic">&amp;</span> {groomName}
          </h1>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-petrol">
            <time
              dateTime={weddingDate}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-2.5"
            >
              <CalendarDays size={17} aria-hidden="true" />
              {displayDate}
            </time>
            <span className="inline-flex items-center gap-2 rounded-full border border-petrol/10 bg-sage/40 px-4 py-2.5">
              <Clock3 size={17} aria-hidden="true" />
              {weddingCountdown(weddingDate, timeZone)}
            </span>
          </div>
          <dl className="mt-9 grid w-full max-w-3xl divide-y divide-border rounded-2xl border border-white bg-white/80 px-6 text-left shadow-panel sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-0 sm:py-6">
            {(
              [
                [MapPin, "Wedding location", city],
                [
                  Globe2,
                  "Time zone",
                  zoneName ? zoneName + " (" + timeZone + ")" : timeZone,
                ],
              ] as const
            ).map(([Icon, label, value]) => (
              <div
                key={label}
                className="relative min-w-0 py-5 pl-11 sm:py-1 sm:pr-6 sm:pl-20"
              >
                <dt className="font-heading text-[11px] font-extrabold tracking-[.15em] text-on-surface-variant uppercase">
                  <Icon
                    aria-hidden="true"
                    className="absolute top-5 left-0 size-8 rounded-full bg-sage/40 p-1.5 text-petrol sm:top-2 sm:left-8"
                  />
                  {label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium sm:text-base">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          {description && (
            <p className="mt-8 max-w-2xl font-editorial text-lg leading-relaxed whitespace-pre-wrap text-[#705568] italic">
              {description}
            </p>
          )}
          <Link
            href={editHref}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-petrol hover:underline"
          >
            <Pencil size={15} aria-hidden="true" />
            Edit wedding details
          </Link>
        </section>
        <section className="mx-auto max-w-3xl border-t border-petrol/15 pt-8">
          <h2 className="font-heading text-xl font-bold text-petrol">
            Upcoming events
          </h2>
          <p className="mt-2 text-sm text-on-surface-variant">
            No events scheduled yet.
          </p>
        </section>
      </main>
    </div>
  );
}
