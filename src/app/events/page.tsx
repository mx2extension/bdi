import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Plus,
  Megaphone,
  MessageCircle,
  Radio,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import EventCalendar, {
  getEventColour,
  getEventPromotion,
} from "@/components/events/EventCalendar";

import EventsLayout from "@/components/events/EventsLayout";

import {
  type BDIEvent,
  EVENT_CATEGORIES,
  resolveEventCategory,
  normalizeEventCategory,
  todayInBauchi,
} from "@/lib/events";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events in Bauchi",
  description:
    "Discover upcoming conferences, workshops, exhibitions, festivals, sporting events and community activities across Bauchi State, Nigeria.",
};

type QueryParams = {
  month?: string | string[];
  monthNumber?: string | string[];
  year?: string | string[];
  category?: string | string[];
  q?: string | string[];
};

function readParam(
  value: string | string[] | undefined
) {
  return Array.isArray(value)
    ? value[0] || ""
    : value || "";
}

function validMonth(value: string) {
  return (
    /^\d{4}-(0[1-9]|1[0-2])$/.test(value) &&
    Number(value.slice(0, 4)) >= 1900 &&
    Number(value.slice(0, 4)) <= 9999
  );
}

function getSelectedMonth(
  params: QueryParams,
  today: string
) {
  const year = readParam(params.year);

  const monthNumber = readParam(
    params.monthNumber
  ).padStart(2, "0");

  const combined = `${year}-${monthNumber}`;

  if (validMonth(combined)) {
    return combined;
  }

  const directMonth = readParam(params.month);

  return validMonth(directMonth)
    ? directMonth
    : today.slice(0, 7);
}

function monthBounds(month: string) {
  const [year, number] = month
    .split("-")
    .map(Number);

  const lastDay = new Date(
    Date.UTC(year, number, 0)
  ).getUTCDate();

  return {
    first: `${month}-01`,

    last: `${month}-${String(lastDay).padStart(
      2,
      "0"
    )}`,
  };
}

function formatDate(date: string) {
  const value = new Date(
    `${date}T00:00:00Z`
  );

  if (!Number.isFinite(value.getTime())) {
    return date;
  }

  return value.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function EventListCard({
  event,
  today,
}: {
  event: BDIEvent;
  today: string;
}) {
  const colour = getEventColour(
    event.category
  );

  const promotion = getEventPromotion(
    event,
    today
  );

  const description = (event.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (

    <Link
      href={`/events/${event.id}`}
      className="group flex min-w-0 items-start gap-4 border border-[#D7CBB7] bg-[#FDFBF6] p-4 transition-shadow hover:shadow-sm sm:p-5"
    >

      <div
        className="flex h-[62px] w-[62px] shrink-0 flex-col items-center justify-center border"
        style={{
          backgroundColor: colour.background,

          borderColor: colour.border,

          color: colour.foreground,
        }}
      >

        <span className="font-serif text-2xl font-semibold">
          {Number(event.start_date.slice(-2))}
        </span>

        <span className="text-[10px] font-semibold uppercase">

          {new Date(
            `${event.start_date}T00:00:00Z`
          ).toLocaleDateString("en-GB", {
            month: "short",
            timeZone: "UTC",
          })}

        </span>

      </div>

      <div className="min-w-0 flex-1">

        <div className="mb-2 flex flex-wrap items-center gap-2">

          <span
            className="text-[10px] font-semibold uppercase tracking-wide"
            style={{
              color: colour.foreground,
            }}
          >
            {colour.label}
          </span>

          {promotion && (

            <span className="bg-[#EADBA8] px-2 py-0.5 text-[10px] font-semibold text-[#59420B]">
              {promotion === "sponsored"
                ? "Sponsored"
                : "Featured"}
            </span>

          )}

          {event.start_date < today &&
            event.end_date >= today && (

            <span className="text-[10px] font-semibold text-primary">
              Ongoing
            </span>

          )}

        </div>

        <h3 className="font-serif text-lg font-semibold leading-snug text-primary-dark group-hover:underline">
          {event.title}
        </h3>

        <p className="mt-2 flex items-start gap-1.5 text-xs text-gray-600">

          <CalendarDays className="h-3.5 w-3.5 shrink-0" />

          <span>

            {formatDate(event.start_date)}

            {event.end_date !==
              event.start_date && (
              <> – {formatDate(event.end_date)}</>
            )}

          </span>

        </p>

        <p className="mt-2 flex items-start gap-1.5 text-xs text-gray-600">

          <MapPin className="h-3.5 w-3.5 shrink-0" />

          <span>
            {event.venue ||
              event.location ||
              "Bauchi State"}
          </span>

        </p>

        {description && (

          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-gray-600">
            {description}
          </p>

        )}

        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary">

          View event

          <ArrowRight className="h-3.5 w-3.5" />

        </span>

      </div>

    </Link>

  );
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<QueryParams>;
}) {
  const params = await searchParams;

  const supabase = await createClient();

  const today = todayInBauchi();

  const month = getSelectedMonth(
    params,
    today
  );

  const selectedCategory =
    resolveEventCategory(readParam(params.category).slice(0, 100)) ??
    "all";

  const query = readParam(params.q)
    .trim()
    .slice(0, 100);

  const { first, last } = monthBounds(month);

  const upcomingStart =
    last >= today ? last : today;

  // Use one matching rule for the monthly calendar and future events.
  function matchesEventFilters(event: BDIEvent) {
    const matchesCategory =
      selectedCategory === "all" ||
      normalizeEventCategory(event.category) === selectedCategory;

    const searchableText = [
      event.title,
      event.description,
      event.organizer,
      event.category,
      normalizeEventCategory(event.category),
      event.venue,
      event.location,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (
      matchesCategory &&
      (!query || searchableText.includes(query.toLowerCase()))
    );
  }

  // Fetch the next six matching events, rather than filtering
  // only the first six database results.
  async function fetchUpcomingEvents() {
    const buildQuery = () =>
      supabase
        .from("events")
        .select("*")
        .eq("review_status", "approved")
        .eq("event_status", "scheduled")
        .gt("start_date", upcomingStart)
        .order("start_date", { ascending: true })
        .order("id", { ascending: true });

    if (selectedCategory === "all" && !query) {
      return await buildQuery().limit(6);
    }

    const matching: BDIEvent[] = [];
    const batchSize = 100;
    let offset = 0;

    while (matching.length < 6) {
      const result = await buildQuery().range(
        offset,
        offset + batchSize - 1
      );

      if (result.error) {
        return { data: null, error: result.error };
      }

      const rows = (result.data || []) as BDIEvent[];
      matching.push(...rows.filter(matchesEventFilters));

      if (rows.length < batchSize) break;
      offset += batchSize;
    }

    return { data: matching.slice(0, 6), error: null };
  }

  const [eventsRes, upcomingRes] = await Promise.all([
    // Events overlapping the selected month.
    supabase
      .from("events")
      .select("*")
      .eq("review_status", "approved")
      .eq("event_status", "scheduled")
      .lte("start_date", last)
      .gte("end_date", first)
      .order("start_date", {
        ascending: true,
      }),

    fetchUpcomingEvents(),
  ]);

  const allEvents = (eventsRes.data || []) as BDIEvent[];

  // Every filter uses the same categories as the public and admin forms.
  const categories = [...EVENT_CATEGORIES];

  const events = allEvents.filter(matchesEventFilters);

  const upcomingEvents = (upcomingRes.data || []) as BDIEvent[];

  return (

    <EventsLayout>

      <div className="space-y-10 pb-12">

        {/* PAGE HEADER */}

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <h1 className="font-serif text-3xl font-semibold text-primary-dark sm:text-5xl">
              Events in Bauchi
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Discover upcoming conferences,
              sporting activities, cultural festivals,
              exhibitions, workshops and community
              events across Bauchi State.
            </p>

          </div>

          <Link
            href="/events/submit"
            className="inline-flex shrink-0 self-start items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
          >

            <Plus className="h-4 w-4" />

            Submit an event

          </Link>

        </div>

        {/* DATABASE ERROR */}

        {eventsRes.error ? (

          <div
            role="alert"
            className="border border-red-200 bg-red-50 p-5 text-sm text-red-700"
          >
            The events calendar is temporarily
            unavailable. Please check back shortly.
          </div>

        ) : (

          <>

            <EventCalendar
              events={events}
              month={month}
              categories={categories}
              category={selectedCategory}
              query={query}
            />

            {/* EVENTS IN SELECTED MONTH */}

            <section aria-labelledby="monthly-events">

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <h2
                  id="monthly-events"
                  className="font-serif text-2xl font-semibold text-primary-dark sm:text-3xl"
                >
                  Events this month
                </h2>

                <p className="text-sm text-gray-500">
                  {events.length}{" "}
                  {events.length === 1
                    ? "event found"
                    : "events found"}
                </p>

              </div>

              {events.length > 0 ? (

                <div className="grid gap-4 lg:grid-cols-2">

                  {events.map((event) => (

                    <EventListCard
                      key={event.id}
                      event={event}
                      today={today}
                    />

                  ))}

                </div>

              ) : (

                <div className="border border-[#D7CBB7] bg-[#F7F0E5]/60 p-7 text-center">

                  <CalendarDays className="mx-auto mb-3 h-7 w-7 text-primary" />

                  <h3 className="font-semibold text-primary-dark">
                    No matching events
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    Try another month, category or
                    search term.
                  </p>

                  <Link
                    href={`/events?month=${month}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Clear filters

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              )}

            </section>

          </>

        )}

        {/* FUTURE EVENTS */}

        {!upcomingRes.error &&
          upcomingEvents.length > 0 && (

          <section>

            <h2 className="mb-5 font-serif text-2xl font-semibold text-primary-dark">
              Coming up next
            </h2>

            <div className="grid gap-4 lg:grid-cols-2">

              {upcomingEvents.map((event) => (

                <EventListCard
                  key={event.id}
                  event={event}
                  today={today}
                />

              ))}

            </div>

          </section>

        )}

        {/* WHATSAPP CONTACT AND CHANNEL */}

        <section className="grid gap-4 md:grid-cols-2">

          <div className="border border-[#D7CBB7] bg-[#E5ECE4] p-5 sm:p-6">

            <MessageCircle className="mb-3 h-7 w-7 text-primary" />

            <h2 className="font-serif text-xl font-semibold text-primary-dark">
              BDI Events Desk
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Need help publishing your event?
              Contact our team directly and we can
              assist with your event listing.
            </p>

            <a
              href="https://wa.me/2348149193063?text=Hello%20BDI%2C%20I%20would%20like%20to%20publish%20an%20event."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >

              Contact us on WhatsApp

              <ArrowRight className="h-4 w-4" />

            </a>

          </div>

          <div className="border border-[#D7CBB7] bg-[#E3EAF0] p-5 sm:p-6">

            <Radio className="mb-3 h-7 w-7 text-primary" />

            <h2 className="font-serif text-xl font-semibold text-primary-dark">
              Follow our WhatsApp channel
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Receive updates about upcoming events,
              development initiatives, employment and
              opportunities across Bauchi State.
            </p>

            <a
              href="https://whatsapp.com/channel/0029Vb8adqE3AzNK07hD0X3q"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >

              Follow BDI on WhatsApp

              <ArrowRight className="h-4 w-4" />

            </a>

          </div>

        </section>

        {/* ADVERTISING AND EVENT PROMOTION */}

        <section className="bg-primary-dark p-6 text-white sm:p-8">

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

            <div>

              <Megaphone className="mb-4 h-7 w-7 text-accent" />

              <h2 className="font-serif text-2xl font-semibold">
                Promote your event
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
                Reach a wider audience through
                featured event listings, sponsored
                placements and advertising opportunities.
              </p>

            </div>

            <a
              href="https://wa.me/2348149193063?text=Hello%20BDI%2C%20I%20would%20like%20to%20promote%20an%20event."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-primary-dark"
            >

              Enquire about promotion

              <ArrowRight className="h-4 w-4" />

            </a>

          </div>

        </section>

      </div>

    </EventsLayout>

  );
}