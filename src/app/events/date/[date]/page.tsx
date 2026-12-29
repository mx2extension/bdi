import type { Metadata } from "next";
import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowLeft,
  CalendarDays,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import EventCard from "@/components/events/EventCard";
import EventsLayout from "@/components/events/EventsLayout";

import {
  type BDIEvent,
  isValidDate,
  formatEventDate,
  sortEvents,
  dateKey,
} from "@/lib/events";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{
    date: string;
  }>;
}

function shiftDate(value: string, amount: number) {
  const date = new Date(`${value}T00:00:00Z`);

  date.setUTCDate(date.getUTCDate() + amount);

  return dateKey(date);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { date } = await params;

  return {
    title: isValidDate(date)
      ? `Events in Bauchi — ${formatEventDate(date)}`
      : "Events in Bauchi",
  };
}

export default async function EventsByDatePage({
  params,
}: PageProps) {
  const { date } = await params;

  if (!isValidDate(date)) {
    notFound();
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("review_status", "approved")
    .lte("start_date", date)
    .gte("end_date", date)
    .order("start_time", {
      ascending: true,
    });

  const events = sortEvents(
    (data || []) as BDIEvent[]
  );

  return (
    <EventsLayout>
      <Link
        href={`/events?month=${date.slice(0, 7)}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Events Calendar
      </Link>

      <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays className="h-4 w-4" />
            Events in Bauchi
          </div>

          <h1 className="text-2xl font-semibold text-primary-dark sm:text-4xl">
            {formatEventDate(date)}
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            {error
              ? "Event information temporarily unavailable."
              : `${events.length} ${
                  events.length === 1
                    ? "event"
                    : "events"
                } scheduled for this date.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/events/date/${shiftDate(date, -1)}`}
            className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-3 py-2 text-xs font-medium text-primary"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Link>

          <Link
            href={`/events/date/${shiftDate(date, 1)}`}
            className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-3 py-2 text-xs font-medium text-primary"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {error ? (
        <div className="rounded border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          Unable to retrieve events.
        </div>
      ) : events.length > 0 ? (
        <div className="space-y-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-12 text-center">
          <CalendarDays className="mx-auto mb-4 h-10 w-10 text-primary/40" />

          <h2 className="text-lg font-medium text-primary-dark">
            No events scheduled
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Know of an event taking place on this date?
          </p>

          <Link
            href={`/events/submit?date=${date}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Plus className="h-4 w-4" />
            Submit an Event
          </Link>
        </div>
      )}
    </EventsLayout>
  );
}