"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  ArrowUpRight,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import EventForm from "@/components/events/EventForm";

import {
  type EventInput,
  type EventContact,
} from "@/lib/events";

export default function SubmitEventPage() {
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);

  async function submitEvent(
    event: EventInput,
    contact: EventContact
  ) {
    const supabase = createClient();

    const { data, error } = await supabase.rpc(
      "submit_bdi_event",
      {
        p_event: event,
        p_contact: contact,
      }
    );

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error(
        "No submission reference was returned."
      );
    }

    setReference(String(data));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] pb-16 pt-6 sm:pt-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <Link
          href="/events"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Events in Bauchi
        </Link>

        {reference ? (
          <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-6 sm:p-10">
            <CheckCircle2 className="mb-6 h-12 w-12 text-primary" />

            <h1 className="text-2xl font-semibold text-primary-dark sm:text-3xl">
              Event submitted successfully
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Your event has been sent to the BDI team
              for review. Once approved, it will appear
              automatically on the events calendar.
            </p>

            <div className="mt-6 rounded-md bg-[#e8efe7] p-4">
              <p className="text-xs font-medium text-gray-600">
                Your submission reference
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <code className="break-all text-xs font-semibold text-primary-dark sm:text-sm">
                  {reference}
                </code>

                <button
                  type="button"
                  onClick={copyReference}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-primary"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-gray-600">
              Keep this reference for future enquiries,
              corrections or cancellations.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white"
              >
                Return to Events
              </Link>

              <Link
                href="/contact"
                className="rounded-md border border-gray-300 px-5 py-3 text-sm font-semibold text-primary"
              >
                Contact BDI
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-7">
              <h1 className="text-3xl font-semibold text-primary-dark sm:text-4xl">
                Submit an Event
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                Share your upcoming event with residents,
                businesses and communities across Bauchi
                State.
              </p>
            </div>

            <div className="mb-6 rounded-lg border border-primary/15 bg-[#e8efe7] p-5 text-sm leading-relaxed text-gray-600">
              All events are reviewed before publication.
              Standard event submissions are free.

              <Link
                href="/advertise"
                className="mt-3 flex items-center gap-2 font-semibold text-primary"
              >
                Interested in a featured or sponsored event?
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>

            <EventForm onSave={submitEvent} />
          </>
        )}
      </div>
    </main>
  );
}