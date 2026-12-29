import Link from "next/link";
import Image from "next/image";

import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Building2,
  Lightbulb,
  Newspaper,
  MapPin,
  Handshake,
  CalendarDays,
  Globe2,
  Users,
  TrendingUp,
  HeartHandshake,
  Landmark,
} from "lucide-react";

import HeroSlider from "@/components/HeroSlider";
import SectorTreeDiagram from "@/components/SectorTreeDiagram";
import AdSlot from "@/components/AdSlot";

import { resolveAdvertisements } from "@/lib/advertising";

import {
  EventDots,
  EventCategoryLegend,
  getEventColour,
} from "@/components/events/EventCalendar";

export const dynamic = "force-dynamic";

// ======================================================
// HOMEPAGE CONFIGURATION
// ======================================================

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://mx2bdi.com"
).replace(/\/+$/, "");

const mandateImage =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1783920838/729b4485-708a-4014-b4f1-5aeb36ee77d7_rq7y8y.png";

const landscapeImage =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1783840785/file_skcq8t.jpg";

const calendarImage =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1786364796/ed0296b5-7a89-4ed7-bc64-5d1ad018de78.png";

const fallbackImage =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80";

// ======================================================
// QUICK ACCESS DIRECTORY
// ======================================================

const quickLinks = [
  {
    title: "Investment",
    description:
      "Explore sectors and economic opportunities.",
    href: "/investments",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Development Projects",
    description:
      "Discover initiatives shaping Bauchi's future.",
    href: "/projects",
    icon: Building2,
  },
  {
    title: "Innovation & Enterprise",
    description:
      "Explore innovation and enterprise development.",
    href: "/innovation",
    icon: Lightbulb,
  },
  {
    title: "News & Updates",
    description:
      "Stay informed about development activities.",
    href: "/media/news",
    icon: Newspaper,
  },
];

// ======================================================
// ENGAGEMENT
// ======================================================

const engagementLinks = [
  {
    title: "Invest in Bauchi",
    description:
      "Discover investment opportunities across strategic economic sectors.",
    href: "/investments",
    icon: ChartNoAxesCombined,
    action: "Explore investments",
    color: "bg-[#E3EBE1]",
  },
  {
    title: "Partner with BDI",
    description:
      "Collaborate with us to advance sustainable economic and institutional development.",
    href: "/contact",
    icon: Handshake,
    action: "Explore partnerships",
    color: "bg-[#F1E9D7]",
  },
  {
    title: "Discover Bauchi",
    description:
      "Explore the state's economic landscape, resources and investment locations.",
    href: "/investment-map",
    icon: MapPin,
    action: "View investment map",
    color: "bg-[#E2EBEF]",
  },
];

// ======================================================
// DEVELOPMENT PRIORITIES
// ======================================================

const developmentPriorities = [
  {
    title: "Economic Expansion",
    icon: TrendingUp,
    description:
      "Strengthening productive sectors, attracting investment and expanding the value of Bauchi's economy.",
  },
  {
    title: "Employment & Enterprise",
    icon: Building2,
    description:
      "Creating an environment where businesses, entrepreneurs and employment opportunities can grow.",
  },
  {
    title: "Human Capital",
    icon: Users,
    description:
      "Advancing education, skills, innovation and meaningful economic participation.",
  },
  {
    title: "Inclusive Development",
    icon: HeartHandshake,
    description:
      "Promoting social progress and opportunities accessible to women, young people and persons with disabilities.",
  },
];

// ======================================================
// EVENT TYPES
// ======================================================

interface HomeEvent {
  id: string;
  title: string;
  category?: string | null;
  location?: string | null;
  venue?: string | null;
  start_date: string;
  end_date?: string | null;
  promotion?: string | null;
  promotion_starts_on?: string | null;
  promotion_ends_on?: string | null;
}

// ======================================================
// DATE HELPERS
// ======================================================

function formatDate(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(date);
}

function todayInBauchi() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find(
    (part) => part.type === "year"
  )?.value;

  const month = parts.find(
    (part) => part.type === "month"
  )?.value;

  const day = parts.find(
    (part) => part.type === "day"
  )?.value;

  return `${year}-${month}-${day}`;
}

function dateValue(value: string) {
  return new Date(`${value}T00:00:00Z`);
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(value: string, days: number) {
  const date = dateValue(value);

  date.setUTCDate(date.getUTCDate() + days);

  return dateKey(date);
}

function shortMonth(value: string) {
  return dateValue(value).toLocaleDateString("en-GB", {
    month: "short",
    timeZone: "UTC",
  });
}

function getCalendarStart(today: string) {
  const date = dateValue(today);

  const weekday = date.getUTCDay();

  const offset = (weekday + 6) % 7;

  return addDays(today, -offset);
}

function eventPromotion(
  event: HomeEvent,
  today: string
) {
  if (
    event.promotion_starts_on &&
    event.promotion_starts_on > today
  ) {
    return null;
  }

  if (
    event.promotion_ends_on &&
    event.promotion_ends_on < today
  ) {
    return null;
  }

  if (
    event.promotion === "featured" ||
    event.promotion === "sponsored"
  ) {
    return event.promotion;
  }

  return null;
}

// ======================================================
// SECTION HEADING
// ======================================================

function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">

      <div className="max-w-3xl">

        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
        )}

        <h2 className="font-serif text-[28px] font-semibold leading-tight tracking-tight text-primary-dark sm:text-[34px] lg:text-[38px]">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {description}
          </p>
        )}

      </div>

      {href && action && (
        <Link
          href={href}
          className="editorial-link shrink-0 self-start lg:self-auto"
        >
          {action}

          <ArrowRight
            className="h-4 w-4"
            strokeWidth={1.8}
          />
        </Link>
      )}

    </div>
  );
}

// ======================================================
// HOMEPAGE EVENTS CALENDAR
// ======================================================

function HomeEventsCalendar({
  events,
  today,
  calendarStart,
  unavailable,
}: {
  events: HomeEvent[];
  today: string;
  calendarStart: string;
  unavailable: boolean;
}) {
  const calendarDays = Array.from(
    { length: 28 },
    (_, index) => addDays(calendarStart, index)
  );

  const calendarEnd =
    calendarDays[calendarDays.length - 1];

  const upcomingEvents = [...events]
    .sort((a, b) =>
      a.start_date.localeCompare(b.start_date)
    )
    .slice(0, 4);

  return (
    <section
      aria-labelledby="home-events-heading"
      className="
        relative isolate overflow-hidden
        border-y border-line
        bg-[#F1E8D8]
        py-10 sm:py-14 lg:py-16
      "
    >

      {/* FULL SECTION BACKGROUND IMAGE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <Image
          src={calendarImage}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-[0.14]"
        />
      </div>

      {/* CARTON CREAM BACKGROUND OVERLAY */}

      <div className="
        pointer-events-none absolute inset-0 -z-10
        bg-gradient-to-r
        from-[#F1E8D8]/75
        via-[#F1E8D8]/50
        to-[#F1E8D8]/30
      " />

      <div className="site-container">

        <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">

          <div>

            <h2
              id="home-events-heading"
              className="font-serif text-3xl font-semibold text-primary-dark sm:text-4xl"
            >
              Events in Bauchi
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              Discover conferences, exhibitions,
              community activities, workshops and other
              events taking place across Bauchi State.
            </p>

          </div>

          <Link
            href="/events"
            className="editorial-link shrink-0"
          >
            Explore all events

            <ArrowRight className="h-4 w-4" />

          </Link>

        </div>

        {unavailable ? (

          <div className="border border-line bg-[#f7f0e5]/80 p-6">

            <p className="text-sm text-ink-secondary">
              The event calendar is temporarily unavailable.
              Please visit the events page for updates.
            </p>

            <Link
              href="/events"
              className="editorial-link mt-4"
            >
              Visit events page

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

        ) : (

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-10">

            {/* COMPACT CALENDAR */}

            <div className="
              border border-[#D7CBB7]
              bg-[#F7F0E5]/70
              p-3 sm:p-6
            ">

              <div className="mb-5 flex items-center justify-between gap-3">

                <div>

                  <h3 className="font-semibold text-primary-dark">
                    Event Calendar
                  </h3>

                  <p className="mt-1 text-xs text-ink-muted">
                    {formatDate(calendarStart)} –{" "}
                    {formatDate(calendarEnd)}
                  </p>

                </div>

                <CalendarDays
                  className="h-6 w-6 shrink-0 text-primary"
                  strokeWidth={1.5}
                />

              </div>

              {/* WEEKDAYS */}

              <div className="mb-2 grid grid-cols-7 gap-1">

                {[
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                  "Sun",
                ].map((day) => (

                  <div
                    key={day}
                    className="py-2 text-center text-[10px] font-semibold text-ink-muted sm:text-xs"
                  >
                    {day}
                  </div>

                ))}

              </div>

              {/* CALENDAR DAYS */}

              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">

                {calendarDays.map((day) => {
                  const date = dateValue(day);

                  const dayEvents =
                    day < today
                      ? []
                      : events.filter(
                          (event) =>
                            event.start_date <= day &&
                            (
                              event.end_date ||
                              event.start_date
                            ) >= day
                        );

                  const isToday = day === today;

                  const isPast = day < today;

                  const hasEvents =
                    dayEvents.length > 0;

                  const showMonth =
                    day === calendarStart ||
                    date.getUTCDate() === 1;

                  // Use the same category colours as
                  // the full public events calendar.

                  const uniqueColours = Array.from(
                    new Map(
                      dayEvents.map((event) => {
                        const colour =
                          getEventColour(
                            event.category
                          );

                        return [
                          colour.label,
                          colour,
                        ] as const;
                      })
                    ).values()
                  );

                  const singleColour =
                    uniqueColours.length === 1
                      ? uniqueColours[0]
                      : null;

                  const cellStyle = singleColour
                    ? {
                        backgroundColor:
                          singleColour.background,

                        color:
                          singleColour.foreground,

                        borderColor:
                          singleColour.border,
                      }
                    : undefined;

                  const content = (
                    <>

                      <span className={`
                        text-xs font-semibold
                        sm:text-sm
                        ${
                          isToday
                            ? "font-bold"
                            : ""
                        }
                      `}>
                        {date.getUTCDate()}
                      </span>

                      <span className="min-h-[12px] text-[8px] leading-none sm:text-[10px]">
                        {showMonth
                          ? shortMonth(day)
                          : ""}
                      </span>

                      {hasEvents && (

                        <span className="absolute bottom-1.5 flex items-center justify-center gap-1">

                          <EventDots
                            events={dayEvents}
                          />

                        </span>

                      )}

                    </>
                  );

                  const className = `
                    relative flex min-h-[48px]
                    flex-col items-center
                    justify-center
                    border px-0.5 pb-3 pt-1
                    text-center transition-all
                    sm:min-h-[60px]

                    ${
                      hasEvents
                        ? "border-primary/20 bg-[#F7F0E5] text-primary-dark hover:-translate-y-0.5 hover:shadow-sm"

                        : isPast
                        ? "border-[#E1D8C8] bg-[#EAE3D5]/50 text-gray-400"

                        : "border-[#D9CEBC] bg-[#F7F0E5]/60 text-primary-dark"
                    }

                    ${
                      isToday
                        ? "ring-1 ring-accent ring-offset-1 ring-offset-[#F1E8D8]"
                        : ""
                    }
                  `;

                  return hasEvents ? (

                    <Link
                      key={day}
                      href={`/events/date/${day}`}
                      className={className}
                      style={cellStyle}
                      aria-current={
                        isToday
                          ? "date"
                          : undefined
                      }
                      aria-label={`${formatDate(day)}, ${
                        dayEvents.length
                      } events: ${dayEvents
                        .map((event) => event.title)
                        .join(", ")}`}
                    >
                      {content}
                    </Link>

                  ) : (

                    <div
                      key={day}
                      className={className}
                      aria-current={
                        isToday
                          ? "date"
                          : undefined
                      }
                      aria-label={`${formatDate(
                        day
                      )}, no upcoming scheduled events`}
                    >
                      {content}
                    </div>

                  );

                })}

              </div>

              {/* DYNAMIC CATEGORY COLOUR LEGEND */}

              <EventCategoryLegend
                events={events}
              />

              <Link
                href="/events"
                className="editorial-link mt-5 text-sm"
              >
                View full calendar

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

            {/* UPCOMING EVENTS */}

            <div className="border border-[#D7CBB7] bg-[#F7F0E5]/65 p-4 sm:p-6">

              <div className="mb-4 flex items-center justify-between gap-3">

                <h3 className="font-serif text-xl font-semibold text-primary-dark">
                  Upcoming Events
                </h3>

                <Link
                  href="/events/submit"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Submit an event
                </Link>

              </div>

              {upcomingEvents.length > 0 ? (

                <div className="divide-y divide-[#D7CBB7] border-y border-[#D7CBB7]">

                  {upcomingEvents.map((event) => {
                    const promotion =
                      eventPromotion(event, today);

                    const colour =
                      getEventColour(
                        event.category
                      );

                    const displayDate =
                      event.start_date < today
                        ? today
                        : event.start_date;

                    return (

                      <Link
                        key={event.id}
                        href={`/events/${event.id}`}
                        className="group flex items-center gap-4 py-4 transition-colors hover:bg-white/30 sm:gap-5"
                      >

                        {/* COLOURED EVENT DATE */}

                        <div
                          className="flex h-[62px] w-[62px] shrink-0 flex-col items-center justify-center border sm:h-[65px] sm:w-[65px]"
                          style={{
                            backgroundColor:
                              colour.background,

                            color:
                              colour.foreground,

                            borderColor:
                              colour.border,
                          }}
                        >

                          <span className="font-serif text-2xl font-semibold leading-none">
                            {dateValue(
                              displayDate
                            ).getUTCDate()}
                          </span>

                          <span className="mt-1 text-[10px] font-semibold uppercase">
                            {shortMonth(
                              displayDate
                            )}
                          </span>

                        </div>

                        {/* EVENT INFORMATION */}

                        <div className="min-w-0 flex-1">

                          <div className="mb-1 flex flex-wrap items-center gap-2">

                            {event.category && (

                              <span
                                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide"
                                style={{
                                  color:
                                    colour.foreground,
                                }}
                              >

                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{
                                    backgroundColor:
                                      colour.foreground,
                                  }}
                                />

                                {event.category}

                              </span>

                            )}

                            {promotion && (

                              <span className="bg-[#EADBA8] px-2 py-0.5 text-[10px] font-semibold text-[#59420B]">

                                {promotion ===
                                "sponsored"
                                  ? "Sponsored"
                                  : "Featured"}

                              </span>

                            )}

                            {event.start_date <
                              today && (

                              <span className="text-[10px] font-medium text-primary">
                                Ongoing
                              </span>

                            )}

                          </div>

                          <h4 className="font-medium leading-snug text-primary-dark group-hover:underline">
                            {event.title}
                          </h4>

                          <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-secondary">

                            <MapPin className="h-3.5 w-3.5 shrink-0" />

                            <span className="truncate">

                              {event.venue ||
                                event.location ||
                                "Bauchi State"}

                            </span>

                          </p>

                        </div>

                        <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />

                      </Link>

                    );

                  })}

                </div>

              ) : (

                <div className="border-t border-[#D7CBB7] py-5">

                  <CalendarDays className="mb-3 h-7 w-7 text-primary" />

                  <h4 className="font-semibold text-primary-dark">
                    No events scheduled in this period
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    Explore the full calendar for future
                    events, or submit an upcoming event
                    for publication.
                  </p>

                  <Link
                    href="/events/submit"
                    className="editorial-link mt-4"
                  >
                    Submit an event

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              )}

              <Link
                href="/events"
                className="editorial-link mt-5"
              >
                Discover more events

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

// ======================================================
// HOMEPAGE
// ======================================================

export default async function Home() {
  const supabase = await createClient();

  const today = todayInBauchi();

  const calendarStart = getCalendarStart(today);

  const calendarEnd = addDays(
    calendarStart,
    27
  );

  const [
    slidesRes,
    statsRes,
    sectorsRes,
    impactRes,
    newsRes,
    projectsRes,
    eventsRes,
    advertisements,
  ] = await Promise.all([

    supabase
      .from("hero_slides")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),

    supabase
      .from("stats")
      .select("*")
      .order("sort_order"),

    supabase
      .from("investment_sectors")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),

    supabase
      .from("impact_stories")
      .select("*")
      .order("sort_order"),

    supabase
      .from("news")
      .select("*")
      .eq("is_published", true)
      .order("published_at", {
        ascending: false,
      })
      .limit(3),

    supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("created_at", {
        ascending: false,
      })
      .limit(3),

    supabase
      .from("events")
      .select(
        "id, title, category, location, venue, start_date, end_date, promotion, promotion_starts_on, promotion_ends_on"
      )
      .eq("review_status", "approved")
      .eq("event_status", "scheduled")
      .lte("start_date", calendarEnd)
      .or(
        `end_date.gte.${today},and(end_date.is.null,start_date.gte.${today})`
      )
      .order("start_date", {
        ascending: true,
      }),

    resolveAdvertisements([
      "home_leaderboard",
      "home_in_content",
    ]),

  ]);

  const slides = slidesRes.data || [];

  const stats = statsRes.data || [];

  const sectors = sectorsRes.data || [];

  const impacts = impactRes.data || [];

  const news = newsRes.data || [];

  const projects = projectsRes.data || [];

  const events: HomeEvent[] =
    eventsRes.data || [];

  if (eventsRes.error) {
    console.warn(
      "Homepage events:",
      eventsRes.error.message
    );
  }

  const featuredNews = news[0];

  const additionalNews = news.slice(1);

  // ======================================================
  // STRUCTURED DATA
  // ======================================================

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",

    "@id": `${siteUrl}/#webpage`,

    url: siteUrl,

    name: "Bauchi State Development Initiative",

    description:
      "Explore economic and social development, investment opportunities, enterprise, innovation, events, development projects and institutional updates across Bauchi State, Nigeria.",

    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },

    about: {
      "@id": `${siteUrl}/#organization`,
    },

    publisher: {
      "@id": `${siteUrl}/#organization`,
    },

    inLanguage: "en-NG",
  };

  return (
    <>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* =============================================
          HERO SLIDER
      ============================================= */}

      {slides.length > 0 ? (

        <HeroSlider slides={slides} />

      ) : (

        <section className="relative isolate overflow-hidden bg-primary-dark py-20 text-white md:py-28 lg:py-36">

          <div className="absolute inset-0 -z-10">

            <Image
              src={mandateImage}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover opacity-20"
            />

          </div>

          <div className="site-container">

            <div className="max-w-3xl">

              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-accent-light">
                Bauchi State Development Initiative
              </p>

              <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                Building a prosperous Bauchi.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                Advancing economic development,
                social progress, investment, enterprise,
                innovation and strategic partnerships
                across Bauchi State.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  href="/investments"
                  className="btn btn-accent"
                >
                  Explore investments

                  <ArrowRight className="h-4 w-4" />

                </Link>

                <Link
                  href="/about/bdi"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
                >
                  Discover BDI
                </Link>

              </div>

            </div>

          </div>

        </section>

      )}

      {/* =============================================
          QUICK ACCESS
      ============================================= */}

      <section
        aria-label="Explore BDI"
        className="border-b border-line bg-white"
      >

        <div className="site-container grid grid-cols-2 lg:grid-cols-4">

          {quickLinks.map((item, index) => {
            const Icon = item.icon;

            return (

              <Link
                key={item.href}
                href={item.href}
                className={`
                  group relative flex min-w-0
                  flex-col items-start gap-3
                  px-3 py-6 transition-colors
                  hover:bg-primary-soft
                  sm:px-5 sm:py-7 lg:px-6

                  ${
                    index % 2 === 0
                      ? "border-r border-line"
                      : ""
                  }

                  ${
                    index < 2
                      ? "border-b border-line lg:border-b-0"
                      : ""
                  }

                  ${
                    index === 1
                      ? "lg:border-r lg:border-line"
                      : ""
                  }
                `}
              >

                <div className="flex w-full items-center justify-between gap-2">

                  <Icon
                    className="h-6 w-6 text-primary sm:h-7 sm:w-7"
                    strokeWidth={1.6}
                  />

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-primary" />

                </div>

                <h2 className="text-[13px] font-semibold leading-snug text-ink group-hover:text-primary sm:text-[15px]">
                  {item.title}
                </h2>

                <p className="text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                  {item.description}
                </p>

              </Link>

            );

          })}

        </div>

      </section>

      {/* =============================================
          DEVELOPMENT IN FOCUS
      ============================================= */}

      <section
        aria-labelledby="latest-news-heading"
        className="section-space bg-white"
      >

        <div className="site-container">

          <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">

            <div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                News &amp; Insights
              </p>

              <h2
                id="latest-news-heading"
                className="font-serif text-[28px] font-semibold leading-tight tracking-tight text-primary-dark sm:text-[34px] lg:text-[38px]"
              >
                Development in focus
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
                Follow the latest developments,
                institutional engagements, social
                initiatives and economic updates
                from BDI.
              </p>

            </div>

            <Link
              href="/media/news"
              className="editorial-link shrink-0 self-start lg:self-auto"
            >
              View all news

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

          {featuredNews ? (

            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">

              {/* FEATURED NEWS */}

              <article className="group overflow-hidden border border-line bg-white">

                <Link
                  href={`/media/news/${featuredNews.slug}`}
                  className="block"
                >

                  <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">

                    <Image
                      src={
                        featuredNews.image_url ||
                        fallbackImage
                      }
                      alt={featuredNews.title}
                      fill
                      unoptimized
                      sizes="(max-width:1024px) 100vw,55vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    />

                    <span className="absolute bottom-0 left-0 bg-primary-dark px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Latest update
                    </span>

                  </div>

                  <div className="p-5 sm:p-7">

                    {formatDate(
                      featuredNews.published_at
                    ) && (

                      <div className="mb-3 flex items-center gap-2 text-[11px] text-ink-muted">

                        <CalendarDays className="h-3.5 w-3.5" />

                        <time
                          dateTime={
                            featuredNews.published_at
                          }
                        >
                          {formatDate(
                            featuredNews.published_at
                          )}
                        </time>

                      </div>

                    )}

                    <h3 className="font-serif text-2xl font-semibold leading-snug text-ink group-hover:text-primary sm:text-[28px]">
                      {featuredNews.title}
                    </h3>

                    {featuredNews.excerpt && (

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                        {featuredNews.excerpt}
                      </p>

                    )}

                    <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-primary">

                      Read full article

                      <ArrowRight className="h-4 w-4" />

                    </span>

                  </div>

                </Link>

              </article>

              {/* ADDITIONAL NEWS */}

              <div className="flex flex-col gap-5">

                {additionalNews.map((article) => (

                  <article
                    key={article.id}
                    className="group border border-line bg-white"
                  >

                    <Link
                      href={`/media/news/${article.slug}`}
                      className="grid grid-cols-[100px_minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5 sm:p-5"
                    >

                      <div className="relative min-h-[110px] overflow-hidden bg-surface-muted sm:min-h-[145px]">

                        <Image
                          src={
                            article.image_url ||
                            fallbackImage
                          }
                          alt={article.title}
                          fill
                          unoptimized
                          sizes="150px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                      </div>

                      <div className="min-w-0">

                        {formatDate(
                          article.published_at
                        ) && (

                          <time
                            dateTime={
                              article.published_at
                            }
                            className="text-[10px] text-ink-muted sm:text-[11px]"
                          >
                            {formatDate(
                              article.published_at
                            )}
                          </time>

                        )}

                        <h3 className="mt-2 font-serif text-base font-semibold leading-snug text-ink group-hover:text-primary sm:text-xl">
                          {article.title}
                        </h3>

                        {article.excerpt && (

                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                            {article.excerpt}
                          </p>

                        )}

                        <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary">

                          Read article

                          <ArrowRight className="h-3.5 w-3.5" />

                        </span>

                      </div>

                    </Link>

                  </article>

                ))}

                {/* NEWSLETTER */}

                <div className="mt-auto bg-primary-soft p-5 sm:p-6">

                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Stay informed
                  </p>

                  <h3 className="mt-2 font-serif text-xl font-semibold text-primary-dark">
                    The Bauchi Development Brief
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    Receive development news, economic
                    insights, upcoming events and
                    institutional updates.
                  </p>

                  <a
                    href="#bdi-newsletter"
                    className="editorial-link mt-4"
                  >
                    Subscribe to our newsletter

                    <ArrowRight className="h-4 w-4" />

                  </a>

                </div>

              </div>

            </div>

          ) : (

            <div className="border border-line bg-canvas p-8 text-center">

              <Newspaper className="mx-auto mb-4 h-8 w-8 text-primary" />

              <h3 className="font-serif text-xl font-semibold text-primary-dark">
                News and institutional updates
              </h3>

              <p className="mt-2 text-sm text-ink-muted">
                No published news articles are
                currently available.
              </p>

              <Link
                href="/media/news"
                className="editorial-link mt-5"
              >
                Visit our news centre

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          )}

        </div>

      </section>

      {/* =============================================
          HOMEPAGE LEADERBOARD ADVERTISEMENT
      ============================================= */}

      {advertisements.home_leaderboard?.enabled && (

        <div className="site-container">

          <AdSlot
            {...advertisements.home_leaderboard}
            className="my-6"
          />

        </div>

      )}

      {/* =============================================
          EVENTS IN BAUCHI
      ============================================= */}

      <HomeEventsCalendar
        events={events}
        today={today}
        calendarStart={calendarStart}
        unavailable={Boolean(eventsRes.error)}
      />

      {/* =============================================
          BDI DEVELOPMENT OUTLOOK
      ============================================= */}

      <section
        aria-labelledby="statistics-heading"
        className="relative isolate overflow-hidden bg-primary-dark py-14 text-white sm:py-20"
      >

        <Image
          src={landscapeImage}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-25"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092e22] via-[#092e22]/90 to-[#092e22]/65" />

        <div className="site-container">

          <div className="mb-9 grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-12">

            <div>

              <p className="text-xs font-semibold uppercase tracking-widest text-accent-light">
                BDI Development Outlook
              </p>

              <h2
                id="statistics-heading"
                className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
              >
                Development at a glance
              </h2>

            </div>

            <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Our long-term development framework
              explores what Bauchi can become through
              economic diversification, enterprise,
              human capital, investment and inclusive
              social progress.
            </p>

          </div>

          {/* DYNAMIC STATISTICS */}

          {stats.length > 0 && (

            <>

              <dl className="grid grid-cols-1 gap-px border border-white/20 bg-white/15 min-[380px]:grid-cols-2 lg:grid-cols-4">

                {stats.map((stat) => {
                  const rawValue = String(
                    stat.value ?? ""
                  );

                  return (

                    <div
                      key={stat.id}
                      className="flex min-w-0 flex-col bg-[#092e22]/75 p-5 sm:p-7 lg:p-8"
                    >

                      <dt className="order-last mt-3 text-sm font-medium leading-relaxed text-white/75">
                        {stat.label}
                      </dt>

                      <dd className="break-words text-[clamp(1.6rem,3vw,3rem)] font-semibold leading-tight tracking-tight text-accent-light tabular-nums">

                        {stat.prefix}
                        {rawValue}
                        {stat.suffix}

                      </dd>

                    </div>

                  );

                })}

              </dl>

              <p className="mt-4 max-w-3xl text-xs leading-relaxed text-white/70">
                These indicators represent BDI&apos;s
                development framework, illustrative
                economic scenarios and long-term planning
                ambitions. They are not independently
                verified forecasts, secured investments
                or completed employment outcomes.
              </p>

            </>

          )}

          {/* INTERNAL DEVELOPMENT OUTLOOK LINK */}

          <Link
            href="/about/bdi#development-outlook"
            className="
              mt-5 inline-flex items-center gap-2
              border-b border-accent/50 pb-2
              text-sm font-semibold
              text-accent-light
              transition-colors hover:text-white
            "
          >
            Explore our development outlook

            <ArrowRight className="h-4 w-4" />

          </Link>

          {/* LONG-TERM DEVELOPMENT PRIORITIES */}

          <div className="mt-10 border-t border-white/20 pt-8">

            <h3 className="mb-6 font-serif text-2xl text-white">
              Our long-term development priorities
            </h3>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

              {developmentPriorities.map((item) => {
                const Icon = item.icon;

                return (

                  <div key={item.title}>

                    <Icon
                      className="mb-4 h-7 w-7 text-accent-light"
                      strokeWidth={1.5}
                    />

                    <h4 className="font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-xs leading-relaxed text-white/70 sm:text-sm">
                      {item.description}
                    </p>

                  </div>

                );

              })}

            </div>

            <Link
              href="/investment-map"
              className="mt-8 inline-flex items-center gap-2 border border-accent/60 px-5 py-3 text-sm font-semibold text-accent-light hover:bg-white/10"
            >
              Explore proposed economic opportunities

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

        </div>

      </section>

      {/* =============================================
          BAUCHI'S ECONOMIC POTENTIAL
      ============================================= */}

      {sectors.length > 0 && (

        <SectorTreeDiagram
          sectors={sectors}
        />

      )}

      {/* =============================================
          PROJECTS AND INITIATIVES
      ============================================= */}

      {projects.length > 0 && (

        <section
          aria-labelledby="projects-heading"
          className="border-b border-line bg-white py-14 sm:py-20 lg:py-24"
        >

          <div className="site-container">

            <div className="mb-9 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">

              <div className="max-w-3xl">

                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Development in action
                </p>

                <h2
                  id="projects-heading"
                  className="mt-3 font-serif text-3xl font-semibold leading-tight text-primary-dark sm:text-4xl lg:text-5xl"
                >
                  Projects &amp; initiatives
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Explore initiatives and development
                  activities contributing to Bauchi
                  State&apos;s long-term economic,
                  social and institutional progress.
                </p>

              </div>

              <Link
                href="/projects"
                className="inline-flex shrink-0 self-start items-center gap-3 border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-white lg:self-end"
              >
                View all projects

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

            <div
              className={`grid gap-7 lg:gap-10 ${
                projects.length > 1
                  ? "lg:grid-cols-[1.15fr_1fr]"
                  : "max-w-4xl"
              }`}
            >

              {/* MAIN PROJECT */}

              {projects.slice(0, 1).map((project) => (

                <article
                  key={project.id}
                  className="group border border-line bg-[#F7F8F5]"
                >

                  <Link
                    href={`/projects/${project.id}`}
                    className="flex h-full flex-col"
                  >

                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">

                      <Image
                        src={
                          project.image_url ||
                          fallbackImage
                        }
                        alt={project.title}
                        fill
                        unoptimized
                        sizes="(max-width:1023px) 100vw,55vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />

                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">

                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                        Development project
                      </p>

                      <h3 className="font-serif text-2xl font-semibold leading-snug text-primary-dark sm:text-3xl">
                        {project.title}
                      </h3>

                      {project.description && (

                        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                          {project.description}
                        </p>

                      )}

                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary">

                        Explore project

                        <ArrowRight className="h-4 w-4" />

                      </span>

                    </div>

                  </Link>

                </article>

              ))}

              {/* ADDITIONAL PROJECTS */}

              {projects.length > 1 && (

                <div className="flex flex-col divide-y divide-line border-y border-line">

                  {projects.slice(1).map((project) => (

                    <article
                      key={project.id}
                      className="group flex flex-1 items-center py-6 first:pt-0 last:pb-0"
                    >

                      <Link
                        href={`/projects/${project.id}`}
                        className="grid w-full items-start gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]"
                      >

                        <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">

                          <Image
                            src={
                              project.image_url ||
                              fallbackImage
                            }
                            alt={project.title}
                            fill
                            unoptimized
                            sizes="(max-width:639px) 100vw,(max-width:1023px) 45vw,23vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                          />

                        </div>

                        <div className="min-w-0 py-1">

                          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-primary">
                            Development project
                          </p>

                          <h3 className="font-serif text-xl font-semibold leading-snug text-primary-dark sm:text-2xl">
                            {project.title}
                          </h3>

                          {project.description && (

                            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                              {project.description}
                            </p>

                          )}

                          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">

                            Explore project

                            <ArrowRight className="h-4 w-4" />

                          </span>

                        </div>

                      </Link>

                    </article>

                  ))}

                </div>

              )}

            </div>

          </div>

        </section>

      )}

      {/* =============================================
          INSTITUTIONAL MANDATE
      ============================================= */}

      <section className="section-space bg-white">

        <div className="site-container grid items-center gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">

          <div>

            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary">
              Our institutional mandate
            </p>

            <h2 className="font-serif text-[30px] font-semibold leading-tight tracking-tight text-primary-dark sm:text-[36px] lg:text-[42px]">
              Advancing Bauchi towards a prosperous future.
            </h2>

            <p className="mt-5 text-sm leading-[1.9] text-ink-secondary sm:text-[15px]">
              Bauchi State Development Initiative (BDI)
              is a long-term development initiative led
              by Extend Love Initiative Humanitarian
              Foundation (ELI7 Foundation), with
              strategic, entrepreneurial and
              technological support from MX2 Extension ENT.
            </p>

            <p className="mt-4 text-sm leading-[1.9] text-ink-secondary sm:text-[15px]">
              Our approach brings together research,
              innovation, humanitarian collaboration,
              strategic partnerships and practical
              development initiatives to support a more
              productive, resilient and economically
              inclusive society.
            </p>

            <p className="mt-4 text-sm leading-[1.9] text-ink-secondary sm:text-[15px]">
              We recognise the relationship between
              economic prosperity and human development,
              including education, employment,
              accessibility, enterprise participation
              and the empowerment of underserved
              communities.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">

              {[
                "Economic development",
                "Investment facilitation",
                "Enterprise & innovation",
                "Strategic partnerships",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-2 border-l-2 border-primary bg-primary-soft px-3 py-3"
                >

                  <span className="text-[11px] font-medium text-primary sm:text-xs">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            <Link
              href="/about/bdi"
              className="btn btn-primary mt-8"
            >
              Learn more about BDI

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

          <figure>

            <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted lg:aspect-[5/4]">

              <Image
                src={mandateImage}
                alt="Bauchi State Development Initiative team"
                fill
                unoptimized
                sizes="(max-width:1024px) 100vw,50vw"
                className="object-cover"
              />

            </div>

            <figcaption className="mt-3 text-[11px] leading-relaxed text-ink-muted">
              Bauchi State Development Initiative
            </figcaption>

          </figure>

        </div>

      </section>

      {/* =============================================
          CONNECTING PEOPLE, CAPITAL AND OPPORTUNITY
      ============================================= */}

      <section className="relative isolate overflow-hidden border-y border-line bg-primary-dark py-14 sm:py-20 lg:py-24">

        <Image
          src={mandateImage}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="-z-20 object-cover object-center opacity-30"
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/65" />

        <div className="site-container">

          <div className="mb-9 max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light">
              Engage with BDI
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Connecting people, capital and opportunity.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              Discover ways to participate in the
              economic, social and institutional
              development of Bauchi State.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">

            {engagementLinks.map((item) => {
              const Icon = item.icon;

              return (

                <Link
                  key={item.title}
                  href={item.href}
                  className={`group relative isolate flex flex-col overflow-hidden border border-white/20 p-6 transition-transform duration-300 hover:-translate-y-1 lg:p-7 ${item.color}`}
                >

                  <Icon
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-7 -right-5 -z-10 h-44 w-44 rotate-[-12deg] text-primary/[0.045]"
                    strokeWidth={0.8}
                  />

                  <Icon
                    className="mb-5 h-8 w-8 text-primary"
                    strokeWidth={1.5}
                  />

                  <h3 className="font-serif text-xl font-semibold text-primary-dark">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-6">

                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-primary">

                      {item.action}

                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                    </span>

                  </div>

                </Link>

              );

            })}

          </div>

        </div>

      </section>

      {/* =============================================
          IN-CONTENT ADVERTISEMENT
      ============================================= */}

      {advertisements.home_in_content?.enabled && (

        <div className="site-container">

          <AdSlot
            {...advertisements.home_in_content}
            className="my-6"
          />

        </div>

      )}

      {/* =============================================
          DEVELOPMENT AND IMPACT
      ============================================= */}

      {impacts.length > 0 && (

        <section className="section-space bg-white">

          <div className="site-container">

            <SectionHeading
              eyebrow="Our footprint"
              title="Development and measurable impact"
              description="Explore the work, experiences and development stories shaping our institutional journey."
              href="/impact"
              action="Explore our impact"
            />

            <div className="grid gap-5 md:grid-cols-3 lg:gap-6">

              {impacts.slice(0, 3).map((item, index) => {
                const Icon = [
                  HeartHandshake,
                  Users,
                  Landmark,
                ][index];

                const background = [
                  "bg-[#E8EEE4]",
                  "bg-[#F3EBDB]",
                  "bg-[#E7EEF1]",
                ][index];

                return (

                  <article
                    key={item.id}
                    className={`relative isolate overflow-hidden border border-line p-6 lg:p-7 ${background}`}
                  >

                    <Icon
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-6 -right-4 -z-10 h-36 w-36 text-primary/[0.05]"
                      strokeWidth={0.8}
                    />

                    <Icon
                      className="mb-5 h-7 w-7 text-primary"
                      strokeWidth={1.5}
                    />

                    <h3 className="font-serif text-xl font-semibold leading-snug text-primary-dark">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>

                  </article>

                );

              })}

            </div>

          </div>

        </section>

      )}

      {/* =============================================
          STRATEGIC PARTNERSHIPS
      ============================================= */}

      <section className="section-space bg-canvas">

        <div className="site-container">

          <div className="relative isolate grid items-center gap-8 overflow-hidden border border-line bg-[#e5ece4] p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:p-12">

            <Globe2
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 -z-10 h-[380px] w-[380px] text-primary/[0.055]"
              strokeWidth={0.7}
            />

            <div>

              <div className="mb-4 flex items-center gap-2">

                <Globe2
                  className="h-4 w-4 text-primary"
                  strokeWidth={1.6}
                />

                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Locally focused. Globally connected.
                </span>

              </div>

              <h2 className="font-serif text-[30px] font-semibold leading-tight tracking-tight text-primary-dark sm:text-[38px]">
                Let&apos;s build Bauchi together.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                We welcome collaboration with government
                institutions, investors, development
                organisations, businesses, researchers
                and professionals committed to the
                sustainable development of Bauchi State.
              </p>

            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

              <Link
                href="/contact"
                className="btn btn-primary"
              >
                Partner with BDI

                <ArrowUpRight className="h-4 w-4" />

              </Link>

              <Link
                href="/investments"
                className="btn btn-secondary"
              >
                Explore investments

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}