import Link from "next/link";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  Star,
  SlidersHorizontal,
} from "lucide-react";

import {
  type BDIEvent,
  getMonthRange,
  shiftMonth,
  occursOn,
  todayInBauchi,
} from "@/lib/events";

// ==========================================
// EVENT COLOURS
// ==========================================

const eventColours = {
  education: {
    label: "Education & Training",
    background: "#E3EAF5",
    foreground: "#23436B",
    border: "#C4D2E6",
  },

  sports: {
    label: "Sports & Recreation",
    background: "#E0EDE4",
    foreground: "#17603D",
    border: "#BED7C6",
  },

  politics: {
    label: "Politics & Governance",
    background: "#F3E1E5",
    foreground: "#842E3C",
    border: "#DFC1CA",
  },

  culture: {
    label: "Culture & Tourism",
    background: "#F2E7D5",
    foreground: "#865421",
    border: "#DFCCAA",
  },

  technology: {
    label: "Technology & Innovation",
    background: "#EAE4F4",
    foreground: "#60458A",
    border: "#D3C6E7",
  },

  business: {
    label: "Business & Investment",
    background: "#DDEDEE",
    foreground: "#216B70",
    border: "#BDD8DA",
  },

  community: {
    label: "Humanitarian & Community",
    background: "#F6E4D8",
    foreground: "#A34924",
    border: "#E6C9B6",
  },

  health: {
    label: "Health & Wellness",
    background: "#F5DFDF",
    foreground: "#A13737",
    border: "#E6BFBF",
  },

  environment: {
    label: "Environment & Agriculture",
    background: "#E8EBDD",
    foreground: "#596C32",
    border: "#CDD5B5",
  },

  entertainment: {
    label: "Entertainment & Social Events",
    background: "#F1E3EF",
    foreground: "#874775",
    border: "#DEC8DA",
  },

  other: {
    label: "Other Events",
    background: "#E8E8E5",
    foreground: "#565C60",
    border: "#CFD2D3",
  },
};

// ==========================================
// CATEGORY COLOUR HELPER
// ==========================================

export function getEventColour(
  category?: string | null
) {
  const value = (category || "").toLowerCase();

  if (
    /education|training|academic|workshop|school|seminar/.test(
      value
    )
  ) {
    return eventColours.education;
  }

  if (/sport|football|recreation|fitness/.test(value)) {
    return eventColours.sports;
  }

  if (
    /politic|government|governance|civic/.test(value)
  ) {
    return eventColours.politics;
  }

  if (
    /culture|tourism|heritage|festival|arts/.test(value)
  ) {
    return eventColours.culture;
  }

  if (
    /technology|innovation|digital|science/.test(value)
  ) {
    return eventColours.technology;
  }

  if (
    /business|investment|economic|commerce|enterprise|trade/.test(
      value
    )
  ) {
    return eventColours.business;
  }

  if (
    /humanitarian|community|charity|inclusion|disability|women|volunteer/.test(
      value
    )
  ) {
    return eventColours.community;
  }

  if (/health|medical|wellness/.test(value)) {
    return eventColours.health;
  }

  if (
    /environment|agriculture|climate|farming/.test(value)
  ) {
    return eventColours.environment;
  }

  if (
    /entertainment|music|social|concert/.test(value)
  ) {
    return eventColours.entertainment;
  }

  return eventColours.other;
}

// ==========================================
// EVENT PROMOTION
// ==========================================

export function getEventPromotion(
  event: BDIEvent,
  today: string = todayInBauchi()
): "featured" | "sponsored" | null {

  if (
    event.review_status !== "approved" ||
    event.event_status !== "scheduled"
  ) {
    return null;
  }

  if (
    (event.end_date || event.start_date) < today
  ) {
    return null;
  }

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

// ==========================================
// SHARED EVENT DOTS
// ==========================================

export function EventDots({
  events,
}: {
  events: {
    category?: string | null;
    title?: string | null;
  }[];
}) {
  return (

    <span
      className="inline-flex flex-wrap items-center justify-center gap-1"
      aria-hidden="true"
    >

      {events.slice(0, 3).map((event, index) => {
        const colour = getEventColour(
          event.category
        );

        return (

          <span
            key={index}
            title={event.title || colour.label}
            className="h-2 w-2 shrink-0 rounded-full"
            style={{
              backgroundColor: colour.foreground,
            }}
          />

        );

      })}

      {events.length > 3 && (

        <span className="text-[9px] font-semibold text-primary-dark">
          +{events.length - 3}
        </span>

      )}

    </span>

  );
}

// ==========================================
// SHARED EVENT COLOUR LEGEND
// ==========================================

export function EventCategoryLegend({
  events,
}: {
  events: {
    category?: string | null;
  }[];
}) {
  const categories = Array.from(
    new Map(
      events.map((event) => {
        const colour = getEventColour(
          event.category
        );

        return [colour.label, colour] as const;
      })
    ).values()
  );

  return (

    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-600">

      {categories.map((colour) => (

        <span
          key={colour.label}
          className="inline-flex items-center gap-2"
        >

          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{
              backgroundColor: colour.foreground,
            }}
          />

          {colour.label}

        </span>

      ))}

      <span className="inline-flex items-center gap-2">

        <span className="h-3 w-3 rounded-full border-2 border-accent" />

        Today

      </span>

      <span className="inline-flex items-center gap-2">

        <Star className="h-3.5 w-3.5 fill-accent text-accent" />

        Featured or sponsored

      </span>

    </div>

  );
}

// ==========================================
// MONTH NAVIGATION
// ==========================================

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function calendarHref(
  month: string,
  category: string,
  query: string
) {
  const params = new URLSearchParams();

  params.set("month", month);

  if (category !== "all") {
    params.set("category", category);
  }

  if (query.trim()) {
    params.set("q", query.trim());
  }

  return `/events?${params.toString()}`;
}

// ==========================================
// REUSABLE FILTER FORM
// ==========================================

interface EventFilterFormProps {
  month: string;
  selectedMonth: string;
  selectedYear: number;
  yearOptions: number[];
  categoryOptions: string[];
  category: string;
  query: string;
  idPrefix: string;
}

function EventFilterForm({
  month,
  selectedMonth,
  selectedYear,
  yearOptions,
  categoryOptions,
  category,
  query,
  idPrefix,
}: EventFilterFormProps) {

  return (

    <form
      action="/events"
      method="get"
      className="p-3 sm:p-4"
    >

      <div className="grid grid-cols-2 items-end gap-3 md:grid-cols-[1fr_0.7fr_1.5fr] xl:grid-cols-[1fr_0.7fr_1.5fr_2fr_auto]">

        {/* MONTH */}

        <div>

          <label
            htmlFor={`${idPrefix}-month`}
            className="mb-1.5 block text-xs font-medium text-gray-600"
          >
            Month
          </label>

          <select
            id={`${idPrefix}-month`}
            name="monthNumber"
            defaultValue={selectedMonth}
            className="h-11 w-full border border-[#D7CBB7] bg-[#FBF7EF] px-3 text-sm text-primary-dark focus:border-primary focus:outline-none"
          >

            {monthNames.map((name, index) => (

              <option
                key={name}
                value={String(index + 1).padStart(
                  2,
                  "0"
                )}
              >
                {name}
              </option>

            ))}

          </select>

        </div>

        {/* YEAR */}

        <div>

          <label
            htmlFor={`${idPrefix}-year`}
            className="mb-1.5 block text-xs font-medium text-gray-600"
          >
            Year
          </label>

          <select
            id={`${idPrefix}-year`}
            name="year"
            defaultValue={selectedYear}
            className="h-11 w-full border border-[#D7CBB7] bg-[#FBF7EF] px-3 text-sm text-primary-dark focus:border-primary focus:outline-none"
          >

            {yearOptions.map((year) => (

              <option key={year} value={year}>
                {year}
              </option>

            ))}

          </select>

        </div>

        {/* EVENT CATEGORY */}

        <div className="col-span-2 md:col-span-1">

          <label
            htmlFor={`${idPrefix}-category`}
            className="mb-1.5 block text-xs font-medium text-gray-600"
          >
            Event category
          </label>

          <select
            id={`${idPrefix}-category`}
            name="category"
            defaultValue={category}
            className="h-11 w-full border border-[#D7CBB7] bg-[#FBF7EF] px-3 text-sm text-primary-dark focus:border-primary focus:outline-none"
          >

            <option value="all">
              All categories
            </option>

            {categoryOptions.map((item) => (

              <option
                key={item}
                value={item}
              >
                {item}
              </option>

            ))}

          </select>

        </div>

        {/* KEYWORD SEARCH */}

        <div className="col-span-2 xl:col-span-1">

          <label
            htmlFor={`${idPrefix}-search`}
            className="mb-1.5 block text-xs font-medium text-gray-600"
          >
            Search
          </label>

          <div className="relative">

            <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-gray-500" />

            <input
              id={`${idPrefix}-search`}
              type="search"
              name="q"
              defaultValue={query}
              maxLength={100}
              placeholder="Event, organiser or venue"
              className="h-11 w-full border border-[#D7CBB7] bg-[#FBF7EF] pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            />

          </div>

        </div>

        {/* APPLY FILTERS */}

        <button
          type="submit"
          className="col-span-2 h-11 bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark md:col-span-1"
        >
          Apply filters
        </button>

      </div>

      {(category !== "all" || query) && (

        <Link
          href={`/events?month=${month}`}
          className="mt-3 inline-block text-xs font-semibold text-primary underline"
        >
          Clear filters
        </Link>

      )}

    </form>

  );
}

// ==========================================
// CALENDAR PROPERTIES
// ==========================================

interface EventCalendarProps {
  events: BDIEvent[];
  month: string;
  categories?: string[];
  category?: string;
  query?: string;
}

// ==========================================
// MAIN CALENDAR
// ==========================================

export default function EventCalendar({
  events,
  month,
  categories = [],
  category = "all",
  query = "",
}: EventCalendarProps) {

  const today = todayInBauchi();

  const currentYear = Number(
    today.slice(0, 4)
  );

  const selectedYear = Number(
    month.slice(0, 4)
  );

  const selectedMonth = month.slice(5, 7);

  const {
    days,
    firstDay,
    label,
  } = getMonthRange(month);

  const yearOptions = Array.from(
    new Set([
      ...Array.from(
        { length: 21 },
        (_, index) =>
          currentYear - 5 + index
      ),
      selectedYear,
    ])
  ).sort((a, b) => a - b);

  const categoryOptions = Array.from(
    new Set([
      ...categories,

      ...(category !== "all"
        ? [category]
        : []),
    ])
  )
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));

  const visibleEvents = events.filter(
    (event) =>
      event.review_status === "approved" &&
      event.event_status === "scheduled"
  );

  const hasActiveFilters =
    category !== "all" ||
    Boolean(query.trim());

  const filterProps = {
    month,
    selectedMonth,
    selectedYear,
    yearOptions,
    categoryOptions,
    category,
    query,
  };

  const cells = [

    ...Array.from(
      { length: firstDay },
      () => null
    ),

    ...Array.from(
      { length: days },
      (_, index) =>
        `${month}-${String(index + 1).padStart(
          2,
          "0"
        )}`
    ),

    ...Array.from(
      {
        length:
          (7 - ((firstDay + days) % 7)) % 7,
      },
      () => null
    ),

  ];

  return (

    <section
      aria-label="Monthly event calendar"
      className="relative isolate overflow-hidden border border-[#D7CBB7] bg-[#F1E8D8] p-2.5 sm:p-5 lg:p-7"
    >

      {/* CALENDAR BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center opacity-[0.10]"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/drnrbfltr/image/upload/v1786364796/ed0296b5-7a89-4ed7-bc64-5d1ad018de78.png')",
        }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#F1E8D8]/45" />

      {/* =====================================
          MOBILE COLLAPSIBLE FILTERS
          Closed automatically by default
      ===================================== */}

      <details className="group mb-4 border border-[#D7CBB7] bg-[#F7F0E5]/90 lg:hidden">

        <summary className="
          flex min-h-12 cursor-pointer
          list-none items-center
          justify-between gap-3 px-3 py-3
          text-primary-dark
          transition-colors
          hover:bg-[#EDE3D2]
          focus-visible:outline-2
          focus-visible:outline-primary
          [&::-webkit-details-marker]:hidden
        ">

          <div className="flex items-center gap-2.5">

            <SlidersHorizontal className="h-4 w-4 shrink-0" />

            <span className="text-sm font-semibold">
              Find events
            </span>

            {hasActiveFilters && (

              <span className="h-2 w-2 rounded-full bg-accent" />

            )}

          </div>

          <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />

        </summary>

        <div className="border-t border-[#D7CBB7]">

          <EventFilterForm
            {...filterProps}
            idPrefix="mobile-event"
          />

        </div>

      </details>

      {/* =====================================
          DESKTOP FILTERS
          Always visible on large screens
      ===================================== */}

      <div className="mb-5 hidden border border-[#D7CBB7] bg-[#F7F0E5]/80 lg:block">

        <div className="flex items-center gap-2 px-4 pt-4 text-sm font-semibold text-primary-dark">

          <SlidersHorizontal className="h-4 w-4" />

          Find events

        </div>

        <EventFilterForm
          {...filterProps}
          idPrefix="desktop-event"
        />

      </div>

      {/* ACTIVE FILTER SUMMARY ON MOBILE */}

      {hasActiveFilters && (

        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs lg:hidden">

          {category !== "all" && (

            <span className="border border-primary/20 bg-primary/5 px-2 py-1 font-medium text-primary">
              {category}
            </span>

          )}

          {query && (

            <span className="max-w-full truncate border border-primary/20 bg-primary/5 px-2 py-1 text-primary">

              Search: {query}

            </span>

          )}

          <Link
            href={`/events?month=${month}`}
            className="font-semibold text-primary underline"
          >
            Clear
          </Link>

        </div>

      )}

      {/* =====================================
          MONTH HEADING AND CONTROLS
      ===================================== */}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

        <div>

          <div className="flex items-center gap-2">

            <CalendarDays className="h-4 w-4 shrink-0 text-primary sm:h-5 sm:w-5" />

            <h2 className="font-serif text-lg font-semibold text-primary-dark sm:text-3xl">
              {label}
            </h2>

          </div>

          <p className="mt-1 text-xs text-gray-600">

            {visibleEvents.length}{" "}

            {visibleEvents.length === 1
              ? "event"
              : "events"}{" "}

            in this month

          </p>

        </div>

        <div className="flex items-center gap-1.5">

          <Link
            href={calendarHref(
              shiftMonth(month, -1),
              category,
              query
            )}
            aria-label="Previous month"
            className="flex h-9 w-9 items-center justify-center border border-[#CDBFA7] text-primary transition-colors hover:bg-primary hover:text-white"
          >

            <ChevronLeft className="h-4 w-4" />

          </Link>

          <Link
            href={calendarHref(
              today.slice(0, 7),
              category,
              query
            )}
            className="inline-flex h-9 items-center justify-center border border-[#CDBFA7] px-3 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Today
          </Link>

          <Link
            href={calendarHref(
              shiftMonth(month, 1),
              category,
              query
            )}
            aria-label="Next month"
            className="flex h-9 w-9 items-center justify-center border border-[#CDBFA7] text-primary transition-colors hover:bg-primary hover:text-white"
          >

            <ChevronRight className="h-4 w-4" />

          </Link>

        </div>

      </div>

      {/* WEEKDAY HEADINGS */}

      <div className="grid grid-cols-7 bg-primary-dark">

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
            className="py-2.5 text-center text-[10px] font-medium text-white sm:text-xs"
          >
            {day}
          </div>

        ))}

      </div>

      {/* =====================================
          CALENDAR GRID
      ===================================== */}

      <div className="grid grid-cols-7 border-l border-t border-[#D7CBB7]">

        {cells.map((date, index) => {

          if (!date) {

            return (

              <div
                key={`empty-${index}`}
                aria-hidden="true"
                className="min-h-[60px] border-b border-r border-[#D7CBB7] bg-[#E5DCCB]/60 lg:min-h-[90px]"
              />

            );

          }

          const dayEvents = visibleEvents
            .filter((event) =>
              occursOn(event, date)
            )
            .sort((a, b) => {

              const rank = (
                event: BDIEvent
              ) => {

                const promotion =
                  getEventPromotion(
                    event,
                    today
                  );

                if (promotion === "sponsored")
                  return 0;

                if (promotion === "featured")
                  return 1;

                return 2;

              };

              return (
                rank(a) -
                  rank(b) ||

                (a.start_time || "").localeCompare(
                  b.start_time || ""
                ) ||

                a.title.localeCompare(b.title)
              );

            });

          const isToday = date === today;

          const hasEvents =
            dayEvents.length > 0;

          const remainingEvents = Math.max(
            0,
            dayEvents.length - 2
          );

          const hasPromotion = dayEvents.some(
            (event) =>
              Boolean(
                getEventPromotion(
                  event,
                  today
                )
              )
          );

          const className = `
            relative flex min-w-0 min-h-[60px]
            flex-col border-b border-r
            border-[#D7CBB7]
            p-1.5 transition-colors
            sm:min-h-[75px] sm:p-2
            lg:min-h-[90px] lg:p-3

            ${
              hasEvents
                ? "bg-[#FBF7EF]/90 hover:bg-[#EDE3D2]"
                : "bg-[#F7F0E5]/65"
            }
          `;

          const content = (

            <>

              <div className="mb-1.5 flex items-center justify-between">

                <span
                  className={`
                    flex h-6 w-6
                    items-center justify-center
                    rounded-full text-xs
                    font-semibold sm:text-sm

                    ${
                      isToday
                        ? "bg-primary text-white ring-2 ring-accent ring-offset-1"
                        : "text-primary-dark"
                    }
                  `}
                >
                  {Number(date.slice(-2))}
                </span>

                {hasPromotion && (

                  <Star className="h-3 w-3 shrink-0 fill-accent text-accent" />

                )}

              </div>

              {hasEvents && (

                <>

                  {/* MOBILE EVENT INDICATORS */}

                  <div className="flex flex-col items-center justify-center gap-1 lg:hidden">

                    <EventDots
                      events={dayEvents.slice(0, 2)}
                    />

                    {remainingEvents > 0 ? (

                      <span className="text-[10px] font-semibold text-primary">
                        +{remainingEvents}
                      </span>

                    ) : (

                      <span className="text-[9px] text-gray-600">
                        {dayEvents.length}
                      </span>

                    )}

                  </div>

                  {/* DESKTOP EVENT LABELS */}

                  <div className="hidden min-w-0 space-y-1 lg:block">

                    {dayEvents
                      .slice(0, 2)
                      .map((event) => {

                        const colour =
                          getEventColour(
                            event.category
                          );

                        const promotion =
                          getEventPromotion(
                            event,
                            today
                          );

                        return (

                          <div
                            key={event.id}
                            title={event.title}
                            className="flex min-w-0 items-center gap-1 border-l-[3px] px-1.5 py-1.5"
                            style={{
                              backgroundColor:
                                colour.background,

                              color:
                                colour.foreground,

                              borderLeftColor:
                                colour.foreground,
                            }}
                          >

                            {promotion && (

                              <Star className="h-3 w-3 shrink-0 fill-accent text-accent" />

                            )}

                            <span className="truncate text-[11px] font-medium leading-tight">
                              {event.title}
                            </span>

                          </div>

                        );

                      })}

                    {remainingEvents > 0 && (

                      <p className="px-1 text-[10px] font-semibold text-primary">

                        +{remainingEvents} more{" "}

                        {remainingEvents === 1
                          ? "event"
                          : "events"}

                      </p>

                    )}

                  </div>

                </>

              )}

            </>

          );

          return hasEvents ? (

            <Link
              key={date}
              href={`/events/date/${date}`}
              className={className}
              aria-current={
                isToday ? "date" : undefined
              }
              aria-label={`${date}: ${dayEvents.length} events. ${dayEvents
                .map((event) => event.title)
                .join(", ")}`}
            >

              {content}

            </Link>

          ) : (

            <div
              key={date}
              className={className}
              aria-current={
                isToday ? "date" : undefined
              }
            >

              {content}

            </div>

          );

        })}

      </div>

      {/* CATEGORY LEGEND */}

      <EventCategoryLegend
        events={visibleEvents}
      />

      <p className="mt-3 text-xs text-gray-500">
        West Africa Time (WAT)
      </p>

    </section>

  );
}