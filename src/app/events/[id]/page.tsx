import type { Metadata } from "next";

import { cache } from "react";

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

import {
  type BDIEvent,
  todayInBauchi,
} from "@/lib/events";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

// ==========================================
// WEBSITE URL
// ==========================================

function getSiteUrl() {
  try {

    return new URL(
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://mx2bdi.com"
    ).origin;

  } catch {

    return "https://mx2bdi.com";

  }
}

// ==========================================
// SAFE EXTERNAL URL
// ==========================================

function safeHttpUrl(
  value?: string | null
) {
  if (!value) return null;

  try {

    const url = new URL(value);

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    return url.toString();

  } catch {

    return null;

  }
}

// ==========================================
// FORMAT EVENT DETAILS
// ==========================================

function formatDate(value: string) {
  const date = new Date(
    `${value}T00:00:00Z`
  );

  if (!Number.isFinite(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatDateRange(
  start: string,
  end?: string | null
) {
  if (!end || start === end) {
    return formatDate(start);
  }

  return `${formatDate(start)} – ${formatDate(end)}`;
}

function formatTime(
  value?: string | null
) {
  if (!value) return "";

  const match = /^(\d{2}):(\d{2})/.exec(value);

  if (!match) return "";

  const hour = Number(match[1]);

  const minute = Number(match[2]);

  if (
    hour > 23 ||
    minute > 59
  ) {
    return "";
  }

  return `${hour % 12 || 12}:${String(
    minute
  ).padStart(2, "0")} ${
    hour >= 12 ? "PM" : "AM"
  }`;
}

function plainText(
  value?: string | null
) {
  return (value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ==========================================
// FETCH APPROVED EVENT ONLY
// ==========================================

const getEvent = cache(async (
  id: string
): Promise<BDIEvent | null> => {

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      id
    )
  ) {
    return null;
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .eq("review_status", "approved")
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data as BDIEvent;

});

// ==========================================
// DYNAMIC SOCIAL MEDIA METADATA
// ==========================================

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;

  const event = await getEvent(id);

  if (!event) {

    return {
      title: "Event not found",

      robots: {
        index: false,
        follow: false,
      },
    };

  }

  const siteUrl = getSiteUrl();

  const eventUrl =
    `${siteUrl}/events/${event.id}`;

  const dates = formatDateRange(
    event.start_date,
    event.end_date
  );

  const venue =
    event.venue ||
    event.location ||
    "Bauchi State, Nigeria";

  const statusPrefix =
    event.event_status === "cancelled"
      ? "Cancelled. "
      : event.event_status === "postponed"
      ? "Postponed. "
      : "";

  const summary = `${statusPrefix}${dates} | ${venue}. ${plainText(
    event.description
  )}`;

  const description =
    summary.length > 200
      ? `${summary.slice(0, 197)}...`
      : summary;

  const image = safeHttpUrl(
    event.image_url
  );

  return {

    title: `${event.title} | Events in Bauchi`,

    description,

    alternates: {
      canonical: eventUrl,
    },

    openGraph: {

      type: "website",

      locale: "en_NG",

      url: eventUrl,

      siteName:
        "Bauchi State Development Initiative",

      title: event.title,

      description,

      images: image
        ? [
            {
              url: image,

              alt: `${event.title} promotional flyer`,
            },
          ]
        : [],

    },

    twitter: {

      card: image
        ? "summary_large_image"
        : "summary",

      title: event.title,

      description,

      images: image ? [image] : [],

    },

  };

}

// ==========================================
// INDIVIDUAL EVENT PAGE
// ==========================================

export default async function EventDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  const event = await getEvent(id);

  if (!event) {
    notFound();
  }

  const today = todayInBauchi();

  const colour = getEventColour(
    event.category
  );

  const promotion = getEventPromotion(
    event,
    today
  );

  const image = safeHttpUrl(
    event.image_url
  );

  const registrationUrl = safeHttpUrl(
    event.registration_url
  );

  const siteUrl = getSiteUrl();

  const eventUrl =
    `${siteUrl}/events/${event.id}`;

  const dateRange = formatDateRange(
    event.start_date,
    event.end_date
  );

  const venue =
    event.venue ||
    event.location ||
    "Bauchi State, Nigeria";

  const startTime = formatTime(
    event.start_time
  );

  const endTime = formatTime(
    event.end_time
  );

  const activeEvent =
    event.event_status === "scheduled";

  const hasEnded =
    (event.end_date ||
      event.start_date) < today;

  const ongoing =
    activeEvent &&
    event.start_date <= today &&
    !hasEnded;

  // Structured data for search engines.

  const structuredEvent = {

    "@context": "https://schema.org",

    "@type": "Event",

    name: event.title,

    description: plainText(
      event.description
    ),

    url: eventUrl,

    startDate: event.start_time
      ? `${event.start_date}T${event.start_time.slice(0, 5)}:00+01:00`
      : event.start_date,

    endDate: event.end_time
      ? `${event.end_date}T${event.end_time.slice(0, 5)}:00+01:00`
      : event.end_date,

    eventStatus:
      event.event_status === "cancelled"
        ? "https://schema.org/EventCancelled"

        : event.event_status === "postponed"
        ? "https://schema.org/EventPostponed"

        : "https://schema.org/EventScheduled",

    location: {
      "@type": "Place",

      name: venue,

      address: {
        "@type": "PostalAddress",

        addressLocality:
          event.location || "Bauchi",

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

  const isOnline =
    /online|virtual/i.test(venue);

  return (

    <EventsLayout>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            isOnline
              ? {
                  ...structuredEvent,

                  eventAttendanceMode:
                    "https://schema.org/OnlineEventAttendanceMode",

                  location: {
                    "@type": "VirtualLocation",

                    url:
                      registrationUrl ||
                      eventUrl,
                  },
                }
              : structuredEvent
          ).replace(/</g, "\\u003c"),
        }}
      />

      <div className="pb-12">

        {/* BACK NAVIGATION */}

        <Link
          href={`/events/date/${event.start_date}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >

          <ArrowLeft className="h-4 w-4" />

          Back to events

        </Link>

        {/* EVENT STATUS */}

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

              <p className="mt-1">

                Please contact the organiser for
                further information.

              </p>

            </div>

          </div>

        )}

        {/* EVENT HEADING */}

        <header className="mb-7 max-w-4xl">

          <div className="mb-4 flex flex-wrap items-center gap-2">

            <span
              className="border px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor:
                  colour.background,

                color:
                  colour.foreground,

                borderColor:
                  colour.border,
              }}
            >
              {event.category || "Event"}
            </span>

            {promotion && (

              <span className="bg-[#EADBA8] px-3 py-1 text-xs font-semibold text-[#59420B]">

                {promotion === "sponsored"
                  ? "Sponsored event"
                  : "Featured event"}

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

              <CalendarDays className="h-4 w-4 text-primary" />

              {dateRange}

            </span>

            <span className="inline-flex items-center gap-2">

              <MapPin className="h-4 w-4 text-primary" />

              {venue}

            </span>

          </div>

          <div className="mt-6">

            <EventShareActions
              title={event.title}
              url={eventUrl}
              date={dateRange}
              venue={venue}
            />

          </div>

        </header>

        {/* MAIN EVENT CONTENT */}

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">

          <article className="min-w-0">

            {/* EVENT FLYER */}

            {image && (

              <figure className="mb-8 border border-[#D7CBB7] bg-[#F7F0E5] p-3 sm:p-5">

                <a
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View full event flyer"
                >

                  <img
                    src={image}
                    alt={`${event.title} event flyer`}
                    className="mx-auto max-h-[550px] w-full object-contain"
                  />

                </a>

                <figcaption className="mt-3 text-center text-xs text-gray-500">
                  Event promotional image
                </figcaption>

              </figure>

            )}

            {/* EVENT DESCRIPTION */}

            <section>

              <h2 className="mb-4 border-b border-gray-200 pb-3 font-serif text-2xl font-semibold text-primary-dark">
                About this event
              </h2>

              <div className="whitespace-pre-line break-words text-sm leading-[1.9] text-gray-700 sm:text-base">
                {event.description}
              </div>

            </section>

            {/* ACCESSIBILITY */}

            {event.accessibility && (

              <section className="mt-7 border border-[#BDD7C7] bg-[#E8EFE7] p-5">

                <div className="mb-3 flex items-center gap-2">

                  <Accessibility className="h-5 w-5 text-primary" />

                  <h2 className="font-semibold text-primary-dark">
                    Accessibility and inclusion
                  </h2>

                </div>

                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
                  {event.accessibility}
                </p>

              </section>

            )}

          </article>

          {/* EVENT INFORMATION SIDEBAR */}

          <aside className="border border-[#D7CBB7] bg-[#F7F0E5] p-5 sm:p-6">

            <h2 className="mb-5 font-serif text-xl font-semibold text-primary-dark">
              Event information
            </h2>

            <dl className="space-y-5 text-sm">

              <div>

                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold text-gray-500">

                  <CalendarDays className="h-4 w-4 text-primary" />

                  Date

                </dt>

                <dd className="text-primary-dark">
                  {dateRange}
                </dd>

              </div>

              <div>

                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold text-gray-500">

                  <Clock className="h-4 w-4 text-primary" />

                  Time

                </dt>

                <dd className="text-primary-dark">

                  {startTime
                    ? `${startTime}${
                        endTime
                          ? ` – ${endTime}`
                          : ""
                      } WAT`
                    : "Not specified"}

                </dd>

              </div>

              <div>

                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold text-gray-500">

                  <MapPin className="h-4 w-4 text-primary" />

                  Venue

                </dt>

                <dd className="text-primary-dark">
                  {venue}
                </dd>

                {event.location &&
                  event.location !== venue && (

                  <dd className="mt-1 text-xs text-gray-500">
                    {event.location}
                  </dd>

                )}

              </div>

              <div>

                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold text-gray-500">

                  <Building2 className="h-4 w-4 text-primary" />

                  Organiser

                </dt>

                <dd className="text-primary-dark">
                  {event.organizer ||
                    "Not specified"}
                </dd>

              </div>

              <div>

                <dt className="mb-1 flex items-center gap-2 text-xs font-semibold text-gray-500">

                  <Ticket className="h-4 w-4 text-primary" />

                  Admission

                </dt>

                <dd className="text-primary-dark">
                  {event.admission ||
                    "Not specified"}
                </dd>

                {event.fee && (

                  <dd className="mt-1 font-semibold text-primary-dark">
                    {event.fee}
                  </dd>

                )}

              </div>

            </dl>

            {/* REGISTRATION */}

            {registrationUrl &&
              activeEvent &&
              !hasEnded && (

              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
              >

                Visit event website

                <ArrowUpRight className="h-4 w-4" />

              </a>

            )}

            <p className="mt-5 border-t border-[#D7CBB7] pt-4 text-xs leading-relaxed text-gray-500">

              Event information is published for
              public awareness. Please confirm
              arrangements with the organiser before
              making travel or payment commitments.

            </p>

          </aside>

        </div>

        {/* BDI WHATSAPP CHANNEL */}

        <section className="mt-10 border border-[#D7CBB7] bg-[#E5ECE4] p-6">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>

              <h2 className="font-serif text-xl font-semibold text-primary-dark">
                Stay informed about events in Bauchi
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Follow the BDI WhatsApp channel for
                upcoming events and opportunities.
              </p>

            </div>

            <a
              href="https://whatsapp.com/channel/0029Vb8adqE3AzNK07hD0X3q"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white"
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