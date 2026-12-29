import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Clock3,
} from "lucide-react";

import {
  type BDIEvent,
  activePromotion,
  eventDateRange,
  formatEventTime,
  todayInBauchi,
} from "@/lib/events";

export function EventBadges({
  event,
}: {
  event: BDIEvent;
}) {
  const promotion = activePromotion(event);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {promotion === "sponsored" && (
        <span className="rounded bg-[#f4e6b4] px-2.5 py-1 text-xs font-semibold text-[#735817]">
          Sponsored
        </span>
      )}

      {promotion === "featured" && (
        <span className="rounded bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
          Featured
        </span>
      )}

      {event.event_status === "cancelled" && (
        <span className="rounded bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
          Cancelled
        </span>
      )}

      {event.event_status === "postponed" && (
        <span className="rounded bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
          Postponed
        </span>
      )}

      {event.end_date < todayInBauchi() &&
        event.event_status === "scheduled" && (
          <span className="rounded bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
            Past event
          </span>
        )}
    </div>
  );
}

export default function EventCard({
  event,
}: {
  event: BDIEvent;
}) {
  const date = new Date(
    `${event.start_date}T12:00:00Z`
  );

  const promotion = activePromotion(event);

  return (
    <Link
      href={`/events/${event.id}`}
      className={`group flex gap-4 rounded-lg border p-4 transition-colors sm:p-5 ${
        promotion === "sponsored"
          ? "border-[#d4af37]/60 bg-[#faf5e5]"
          : "border-gray-200 bg-[#fdfbf6] hover:border-primary/60"
      }`}
    >
      <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded bg-primary-dark text-white">
        <span className="text-2xl font-semibold leading-none">
          {date.getUTCDate()}
        </span>

        <span className="mt-1 text-[10px] uppercase tracking-wider text-accent-light">
          {date.toLocaleDateString("en-GB", {
            month: "short",
            timeZone: "UTC",
          })}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <EventBadges event={event} />

        <p className="mt-1 text-xs font-medium text-gray-500">
          {event.category}
        </p>

        <h3 className="mt-1 text-lg font-semibold leading-snug text-primary-dark group-hover:text-primary">
          {event.title}
        </h3>

        <p className="mt-1 text-sm text-gray-600">
          {event.organizer}
        </p>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            {eventDateRange(event)}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {event.location}
          </span>

          {event.start_time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" />
              {formatEventTime(event.start_time)}
            </span>
          )}

          <span className="font-medium text-primary">
            {event.admission}
          </span>
        </div>
      </div>

      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-primary" />
    </Link>
  );
}