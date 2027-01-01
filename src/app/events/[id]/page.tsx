import type { Metadata } from "next";
import { createHash } from "node:crypto";
import { cache, type ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Clock,
  Building2,
  Ticket,
  Accessibility,
  AlertCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import EventsLayout from "@/components/events/EventsLayout";
import EventShareActions from "@/components/events/EventShareActions";
import {
  getEventColour,
  getEventPromotion,
} from "@/components/events/EventCalendar";
import { type BDIEvent, todayInBauchi } from "@/lib/events";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

function getSiteUrl() {
  const configuredUrl = safeHttpUrl(process.env.NEXT_PUBLIC_SITE_URL);
  return configuredUrl ? new URL(configuredUrl).origin : "https://mx2bdi.com";
}

function safeHttpUrl(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

// A stable version changes when the event preview changes, not on every visit.
function getShareUrl(eventUrl: string, event: BDIEvent) {
  const previewVersion = createHash("sha256")
    .update(JSON.stringify([
      event.title,
      event.description,
      event.image_url,
      event.start_date,
      event.end_date,
      event.venue,
      event.location,
      event.event_status,
    ]))
    .digest("hex")
    .slice(0, 12);

  const url = new URL(eventUrl);
  url.searchParams.set("v", previewVersion);
  return url.toString();
}

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);

  if (!Number.isFinite(date.getTime())) return value;

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatDateRange(start: string, end?: string | null) {
  if (!end || start === end) return formatDate(start);
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function formatTime(value?: string | null) {
  if (!value) return "";
  const match = /^(\d{2}):(\d{2})/.exec(value);
  if (!match) return "";

  const hour = Number(match[1]);
  const minute = Number(match[2]);

  if (hour > 23 || minute > 59) return "";

  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${
    hour >= 12 ? "PM" : "AM"
  }`;
}

function plainText(value?: string | null) {
  return (value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function formatFee(value: string | number | null | undefined) {
  if (value == null) return null;

  const raw = String(value).trim();
  if (!raw) return null;

  if (/^\d+(?:\.\d{1,2})?$/.test(raw)) {
    const amount = Number(raw);

    if (Number.isFinite(amount)) {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount);
    }
  }

  return raw;
}

// registration_url may be an official information page rather than a
// direct booking or payment page. Labels deliberately reflect this.
function getAdmissionDetails(admission: string, hasLink: boolean) {
  switch (admission.toLowerCase()) {
    case "registration required":
      return {
        label: "Registration / event details",
        message: hasLink
          ? "See the linked website for registration instructions."
          : "Registration is required, but a registration link has not yet been provided. Please confirm arrangements with the organiser.",
      };

    case "paid":
      return {
        label: "Tickets / event details",
        message: hasLink
          ? "See the linked website for ticketing and payment instructions."
          : "Online ticketing details have not been provided. Confirm how to pay and attend with the organiser.",
      };

    case "free":
      return {
        label: "Visit event website",
        message: "Admission is free. Please check with the organiser whether advance booking or attendance restrictions apply.",
      };

    case "by invitation only":
      return {
        label: "View event details",
        message: "Attendance is by invitation only. Please contact the organiser regarding eligibility.",
      };

    default:
      return {
        label: "Visit event website",
        message: "Admission arrangements have not yet been announced. Check with the organiser for updates.",
      };
  }
}

const getEvent = cache(async (id: string): Promise<BDIEvent | null> => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .eq("review_status", "approved")
    .maybeSingle();

  if (error || !data) return null;

  return data as BDIEvent;
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event) {
    return {
      title: "Event not found",
      robots: { index: false, follow: false },
    };
  }

  const eventUrl = `${getSiteUrl()}/events/${event.id}`;
  const dates = formatDateRange(event.start_date, event.end_date);
  const venue = event.venue || event.location || "Bauchi State, Nigeria";
  const statusPrefix =
    event.event_status === "cancelled" ? "Cancelled. " :
    event.event_status === "postponed" ? "Postponed. " : "";

  const summary = `${statusPrefix}${dates} | ${venue}. ${plainText(event.description)}`;
  const description = summary.length > 200 ? `${summary.slice(0, 197)}...` : summary;
  const image = safeHttpUrl(event.image_url);

  return {
    title: `${event.title} | Events in Bauchi`,
    description,
    alternates: { canonical: eventUrl },
    openGraph: {
      type: "website",
      locale: "en_NG",
      url: eventUrl,
      siteName: "Bauchi State Development Initiative",
      title: event.title,
      description,
      images: image ? [{ url: image, alt: `${event.title} promotional flyer` }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: event.title,
      description,
      images: image ? [image] : [],
    },
  };
}

function DetailRow({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <dt className="mb-1 flex items-center gap-2 text-xs font-semibold text-gray-500">
        {icon}
        {label}
      </dt>
      <dd className="break-words text-primary-dark">{children}</dd>
    </div>
  );
}

export default async function EventDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event) notFound();

  const today = todayInBauchi();
  const colour = getEventColour(event.category);
  const promotion = getEventPromotion(event, today);
  const image = safeHttpUrl(event.image_url);
  const registrationUrl = safeHttpUrl(event.registration_url);
  const eventUrl = `${getSiteUrl()}/events/${event.id}`;
  const shareUrl = getShareUrl(eventUrl, event);
  const dateRange = formatDateRange(event.start_date, event.end_date);
  const venue = event.venue || "Venue to be announced";
  const startTime = formatTime(event.start_time);
  const endTime = formatTime(event.end_time);
  const activeEvent = event.event_status === "scheduled";
  const hasEnded = (event.end_date || event.start_date) < today;
  const ongoing = activeEvent && event.start_date <= today && !hasEnded;
  const canAttend = activeEvent && !hasEnded;

  const admission = event.admission?.trim() || "Admission to be announced";
  const admissionKey = admission.toLowerCase();
  const fee = formatFee(event.fee);
  const admissionDetails = getAdmissionDetails(admission, Boolean(registrationUrl));

  const structuredEvent = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: plainText(event.description),
    url: eventUrl,
    startDate: startTime && event.start_time
      ? `${event.start_date}T${event.start_time.slice(0, 5)}:00+01:00`
      : event.start_date,
    endDate: endTime && event.end_time
      ? `${event.end_date || event.start_date}T${event.end_time.slice(0, 5)}:00+01:00`
      : event.end_date || event.start_date,
    eventStatus:
      event.event_status === "cancelled" ? "https://schema.org/EventCancelled" :
      event.event_status === "postponed" ? "https://schema.org/EventPostponed" :
      "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.location || "Bauchi",
        addressRegion: "Bauchi State",
        addressCountry: "NG",
      },
    },
    organizer: {
      "@type": "Organization",
      name: event.organizer,
    },
    ...(image ? { image: [image] } : {}),
  };

  const isOnline = /online|virtual/i.test(venue) ||
    event.location?.toLowerCase() === "online";

  return (
    <EventsLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            isOnline
              ? {
                  ...structuredEvent,
                  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
                  location: {
                    "@type": "VirtualLocation",
                    url: registrationUrl || eventUrl,
                  },
                }
              : structuredEvent
          ).replace(/</g, "\\u003c"),
        }}
      />

      <div className="pb-12">
        <Link
          href={`/events/date/${event.start_date}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to events
        </Link>

        {!activeEvent && (
          <div
            role="status"
            className="mb-5 flex items-start gap-3 border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">
                {event.event_status === "cancelled"
                  ? "This event has been cancelled."
                  : "This event has been postponed."}
              </p>
              <p className="mt-1">Please contact the organiser for further information.</p>
            </div>
          </div>
        )}

        <header className="mb-7 max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span
              className="border px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: colour.background,
                color: colour.foreground,
                borderColor: colour.border,
              }}
            >
              {event.category || "Event"}
            </span>

            {(promotion === "sponsored" || promotion === "featured") && (
              <span className="bg-[#EADBA8] px-3 py-1 text-xs font-semibold text-[#59420B]">
                {promotion === "sponsored" ? "Sponsored event" : "Featured event"}
              </span>
            )}

            {ongoing && (
              <span className="bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                Ongoing
              </span>
            )}

            {hasEnded && activeEvent && (
              <span className="bg-gray-100 px-3 py-1 text-xs text-gray-600">
                Past event
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl font-semibold leading-tight text-primary-dark sm:text-4xl lg:text-5xl">
            {event.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-600">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
              {dateRange}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              {venue}
            </span>
          </div>

          <div className="mt-6">
            <EventShareActions
              title={event.title}
              url={shareUrl}
              date={dateRange}
              venue={venue}
            />
          </div>
        </header>

        <div className={`grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] ${image ? "lg:grid-rows-[auto_1fr]" : ""}`}>
          {/* Display the flyer prominently before the information on mobile. */}
          {image && (
            <figure className="min-w-0 border border-[#D7CBB7] bg-[#F7F0E5] p-3 sm:p-5 lg:col-start-1 lg:row-start-1">
              <a
                href={image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View full event flyer"
                className="block"
              >
                <img
                  src={image}
                  alt={`${event.title} event flyer`}
                  loading="eager"
                  decoding="async"
                  className="mx-auto block h-auto max-h-[550px] w-auto max-w-full object-contain"
                />
              </a>
              <figcaption className="mt-3 text-center text-xs text-gray-500">
                <a
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  View full event flyer
                </a>
              </figcaption>
            </figure>
          )}

          <aside className={`min-w-0 border border-[#D7CBB7] bg-[#F7F0E5] p-5 sm:p-6 lg:col-start-2 lg:row-start-1 ${image ? "lg:row-span-2" : ""}`}>
            <h2 className="mb-5 font-serif text-xl font-semibold text-primary-dark">
              Event information
            </h2>

            <dl className="space-y-5 text-sm">
              <DetailRow label="Date" icon={<CalendarDays className="h-4 w-4 text-primary" />}>
                {dateRange}
              </DetailRow>

              <DetailRow label="Time" icon={<Clock className="h-4 w-4 text-primary" />}>
                {startTime
                  ? `${startTime}${endTime ? ` – ${endTime}` : ""} WAT`
                  : endTime ? `Ends at ${endTime} WAT; start time not specified`
                  : "Not specified"}
              </DetailRow>

              <DetailRow label="Venue" icon={<MapPin className="h-4 w-4 text-primary" />}>
                {venue}
                {event.location && event.location !== venue && (
                  <span className="mt-1 block text-xs text-gray-500">{event.location}</span>
                )}
              </DetailRow>

              <DetailRow label="Organiser" icon={<Building2 className="h-4 w-4 text-primary" />}>
                {event.organizer || "Not specified"}
              </DetailRow>

              <DetailRow label="Admission" icon={<Ticket className="h-4 w-4 text-primary" />}>
                <span className="font-semibold">{admission}</span>
                {admissionKey !== "free" && fee && (
                  <span className="mt-1 block text-xl font-semibold">{fee}</span>
                )}
                {admissionKey === "paid" && !fee && (
                  <span className="mt-1 block text-xs text-gray-600">Fee to be announced</span>
                )}
              </DetailRow>
            </dl>

            <div className="mt-6 border-t border-[#D7CBB7] pt-5">
              <h3 className="text-sm font-semibold text-primary-dark">How to attend</h3>

              {canAttend ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {admissionDetails.message}
                  </p>

                  {registrationUrl && (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex min-h-11 items-center justify-center gap-2 bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                    >
                      {admissionDetails.label}
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  )}
                </>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {event.event_status === "cancelled"
                    ? "This event has been cancelled."
                    : event.event_status === "postponed"
                    ? "Attendance is on hold until new arrangements are announced."
                    : "This event has ended."}
                </p>
              )}
            </div>

            <p className="mt-5 border-t border-[#D7CBB7] pt-4 text-xs leading-relaxed text-gray-500">
              Event information is published for public awareness. Please confirm arrangements with the organiser before making travel or payment commitments.
            </p>
          </aside>

          <article className={`min-w-0 lg:col-start-1 ${image ? "lg:row-start-2" : "lg:row-start-1"}`}>
            <section>
              <h2 className="mb-4 border-b border-gray-200 pb-3 font-serif text-2xl font-semibold text-primary-dark">
                About this event
              </h2>
              <div className="whitespace-pre-line break-words text-sm leading-[1.9] text-gray-700 sm:text-base">
                {event.description}
              </div>
            </section>

            {event.accessibility && (
              <section className="mt-7 border border-[#BDD7C7] bg-[#E8EFE7] p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Accessibility className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold text-primary-dark">Accessibility and inclusion</h2>
                </div>
                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
                  {event.accessibility}
                </p>
              </section>
            )}
          </article>
        </div>

        <section className="mt-10 border border-[#D7CBB7] bg-[#E5ECE4] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-xl font-semibold text-primary-dark">
                Stay informed about events in Bauchi
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Follow the BDI WhatsApp channel for upcoming events and opportunities.
              </p>
            </div>
            <a
              href="https://whatsapp.com/channel/0029Vb8adqE3AzNK07hD0X3q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Follow channel
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </EventsLayout>
  );
}
