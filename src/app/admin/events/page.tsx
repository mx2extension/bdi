"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import { createClient } from "@/lib/supabase/client";
import {
  EVENT_ADMISSIONS,
  EVENT_CATEGORIES,
  resolveEventCategory,
  allowsAdmissionFee,
  type EventAdmission,
} from "@/lib/events";

import {
  Plus,
  CalendarDays,
  Search,
  Pencil,
  Trash2,
  ArrowUpRight,
  X,
  CheckCircle2,
  Clock,
  ImageIcon,
  MapPin,
  Mail,
  Phone,
  Loader2,
  AlertCircle,
  ChevronRight,
  Eye,
} from "lucide-react";

// ======================================================
// TYPES
// ======================================================

type ReviewStatus = "pending" | "approved" | "rejected";

type EventStatus = "scheduled" | "postponed" | "cancelled";

type Promotion = "standard" | "featured" | "sponsored";

type Admission = EventAdmission;

interface EventRecord {
  id: string;
  title: string;
  description: string;
  organizer: string | null;
  category: string | null;
  location: string | null;
  venue: string | null;
  start_date: string;
  end_date: string | null;
  start_time: string | null;
  end_time: string | null;
  admission: Admission;
  fee: string | null;
  registration_url: string | null;
  image_url: string | null;
  accessibility: string | null;
  review_status: ReviewStatus;
  event_status: EventStatus;
  promotion: Promotion;
  promotion_starts_on: string | null;
  promotion_ends_on: string | null;
  created_at: string;
}

interface EventContact {
  event_id: string;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
}

interface EventForm {
  title: string;
  description: string;
  organizer: string;
  category: string;
  location: string;
  venue: string;
  start_date: string;
  end_date: string;
  start_time: string;
  end_time: string;
  admission: Admission;
  fee: string;
  registration_url: string;
  image_url: string;
  accessibility: string;
  review_status: ReviewStatus;
  event_status: EventStatus;
  promotion: Promotion;
  promotion_starts_on: string;
  promotion_ends_on: string;
}

// ======================================================
// DEFAULT FORM
// ======================================================

const emptyForm: EventForm = {
  title: "",
  description: "",
  organizer: "",
  category: "",
  location: "Bauchi State, Nigeria",
  venue: "",
  start_date: "",
  end_date: "",
  start_time: "",
  end_time: "",
  admission: "Free",
  fee: "",
  registration_url: "",
  image_url: "",
  accessibility: "",
  review_status: "pending",
  event_status: "scheduled",
  promotion: "standard",
  promotion_starts_on: "",
  promotion_ends_on: "",
};

const inputClass = `
  w-full rounded-md border border-gray-300/70
  bg-transparent px-4 py-3 text-sm text-gray-800
  outline-none transition-colors
  focus:border-primary
`;

const labelClass =
  "mb-2 block text-sm font-semibold text-gray-700";

// ======================================================
// HELPERS
// ======================================================

function formatDate(value?: string | null) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "Not specified";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

function safeUrl(value?: string | null) {
  if (!value?.trim()) return null;

  try {
    const url = new URL(value.trim());

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function nullable(value: string) {
  return value.trim() || null;
}

function statusClass(status: ReviewStatus) {
  switch (status) {
    case "approved":
      return "bg-green-100 text-green-800";

    case "rejected":
      return "bg-red-100 text-red-700";

    default:
      return "bg-amber-100 text-amber-800";
  }
}

// ======================================================
// ADMIN EVENTS PAGE
// ======================================================

export default function AdminEventsPage() {
  const [supabase] = useState(() => createClient());

  const [events, setEvents] = useState<EventRecord[]>([]);
  const [contacts, setContacts] = useState<EventContact[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [error, setError] = useState("");
  const [contactError, setContactError] = useState("");
  const [success, setSuccess] = useState("");

  const [editorOpen, setEditorOpen] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(
    null
  );

  const [form, setForm] = useState<EventForm>({
    ...emptyForm,
  });

  // ====================================================
  // LOAD EVENTS AND PRIVATE CONTACT INFORMATION
  // ====================================================

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setContactError("");

    const [eventsResult, contactsResult] =
      await Promise.all([
        supabase
          .from("events")
          .select("*")
          .order("created_at", {
            ascending: false,
          }),

        supabase
          .from("event_contacts")
          .select(
            "event_id, contact_name, contact_email, contact_phone"
          ),
      ]);

    if (eventsResult.error) {
      setError(eventsResult.error.message);
    } else {
      setEvents(
        (eventsResult.data || []) as EventRecord[]
      );
    }

    if (contactsResult.error) {
      setContactError(
        `Unable to load organiser contacts: ${contactsResult.error.message}`
      );
      setContacts([]);
    } else {
      setContacts(
        (contactsResult.data || []) as EventContact[]
      );
    }

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  // ====================================================
  // CREATE EVENT
  // ====================================================

  function openNewEvent() {
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setSuccess("");
    setEditorOpen(true);
  }

  // ====================================================
  // EDIT EXISTING SUBMISSION
  // ====================================================

  function openEvent(event: EventRecord) {
    setEditingId(event.id);

    setForm({
      title: event.title || "",
      description: event.description || "",
      organizer: event.organizer || "",
      category: resolveEventCategory(event.category) || event.category || "",
      location: event.location || "",
      venue: event.venue || "",
      start_date: event.start_date || "",
      end_date: event.end_date || "",
      start_time: event.start_time || "",
      end_time: event.end_time || "",
      admission: event.admission || "Admission to be announced",
      fee: String(event.fee ?? ""),
      registration_url: event.registration_url || "",
      image_url: event.image_url || "",
      accessibility: event.accessibility || "",
      review_status: event.review_status,
      event_status: event.event_status,
      promotion: event.promotion || "standard",
      promotion_starts_on:
        event.promotion_starts_on || "",
      promotion_ends_on:
        event.promotion_ends_on || "",
    });

    setError("");
    setSuccess("");
    setEditorOpen(true);
  }

  function closeEditor() {
    if (saving) return;

    setEditorOpen(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
  }

  function updateField<K extends keyof EventForm>(
    key: K,
    value: EventForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  // ====================================================
  // VALIDATION
  // ====================================================

  function validateForm() {
    if (
      form.title.trim().length < 3 ||
      form.title.trim().length > 180
    ) {
      return "Event title must contain between 3 and 180 characters.";
    }

    if (
      form.description.trim().length < 10 ||
      form.description.trim().length > 20000
    ) {
      return "Event description must contain between 10 and 20,000 characters.";
    }

    if (!resolveEventCategory(form.category)) {
      return "Please select a standard event category.";
    }

    if (!form.start_date) {
      return "Please provide a starting date.";
    }

    if (
      form.end_date &&
      form.end_date < form.start_date
    ) {
      return "The ending date cannot be before the starting date.";
    }

    const sameDay =
      !form.end_date ||
      form.end_date === form.start_date;

    if (
      sameDay &&
      form.start_time &&
      form.end_time &&
      form.end_time < form.start_time
    ) {
      return "The ending time cannot be before the starting time.";
    }

    if (
      form.image_url.trim() &&
      !safeUrl(form.image_url)
    ) {
      return "Please provide a valid flyer image URL.";
    }

    if (
      form.registration_url.trim() &&
      !safeUrl(form.registration_url)
    ) {
      return "Please provide a valid registration URL.";
    }

    if (
      form.promotion_starts_on &&
      form.promotion_ends_on &&
      form.promotion_ends_on < form.promotion_starts_on
    ) {
      return "The promotion expiry date cannot be before its starting date.";
    }

    return null;
  }

  // ====================================================
  // SAVE EVENT / APPROVE EVENT
  // ====================================================

  async function saveEvent(
    requestedStatus?: ReviewStatus
  ) {
    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);

    const finalReviewStatus =
      requestedStatus || form.review_status;

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      organizer: nullable(form.organizer),
      category: resolveEventCategory(form.category),
      location: nullable(form.location),
      venue: nullable(form.venue) || "Venue to be confirmed",

      start_date: form.start_date,
      end_date: form.end_date || form.start_date,

      start_time: form.start_time || null,
      end_time: form.end_time || null,

      admission: form.admission,

      fee:
        allowsAdmissionFee(form.admission)
          ? nullable(form.fee)
          : null,

      registration_url:
        safeUrl(form.registration_url),

      image_url: safeUrl(form.image_url),

      accessibility: nullable(form.accessibility),

      review_status: finalReviewStatus,
      event_status: form.event_status,

      promotion: form.promotion,

      promotion_starts_on:
        form.promotion === "standard"
          ? null
          : form.promotion_starts_on || null,

      promotion_ends_on:
        form.promotion === "standard"
          ? null
          : form.promotion_ends_on || null,
    };

    try {
      const result = editingId
        ? await supabase
            .from("events")
            .update(payload)
            .eq("id", editingId)
            .select("id")
            .single()
        : await supabase
            .from("events")
            .insert(payload)
            .select("id")
            .single();

      if (result.error) {
        throw new Error(result.error.message);
      }

      setSuccess(
        finalReviewStatus === "approved"
          ? "Event approved and saved successfully."
          : finalReviewStatus === "rejected"
          ? "Event rejected successfully."
          : "Event saved successfully."
      );

      setEditorOpen(false);
      setEditingId(null);
      setForm({ ...emptyForm });

      await loadEvents();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save the event."
      );
    } finally {
      setSaving(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void saveEvent();
  }

  // ====================================================
  // QUICK STATUS MANAGEMENT
  // ====================================================

  async function changeReviewStatus(
    id: string,
    status: ReviewStatus
  ) {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const { error } = await supabase
        .from("events")
        .update({ review_status: status })
        .eq("id", id)
        .select("id")
        .single();

      if (error) {
        throw new Error(error.message);
      }

      setSuccess(
        status === "pending"
          ? "Event unpublished successfully."
          : status === "rejected"
          ? "Event rejected successfully."
          : "Event approved successfully."
      );

      await loadEvents();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update event."
      );
    } finally {
      setSaving(false);
    }
  }

  // ====================================================
  // DELETE EVENT
  // ====================================================

  async function deleteEvent(event: EventRecord) {
    const confirmed = window.confirm(
      `Permanently delete "${event.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const { error } = await supabase
        .from("events")
        .delete()
        .eq("id", event.id)
        .select("id")
        .single();

      if (error) {
        throw new Error(error.message);
      }

      if (editingId === event.id) {
        setEditorOpen(false);
        setEditingId(null);
      }

      setSuccess("Event deleted successfully.");

      await loadEvents();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete event."
      );
    } finally {
      setSaving(false);
    }
  }

  // ====================================================
  // FILTERS AND STATISTICS
  // ====================================================

  const filteredEvents = events.filter((event) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      !query ||
      [
        event.title,
        event.organizer,
        event.location,
        event.venue,
        event.category,
      ].some((value) =>
        value?.toLowerCase().includes(query)
      );

    const matchesFilter =
      filter === "all" ||
      event.review_status === filter ||
      event.event_status === filter ||
      event.promotion === filter;

    return matchesSearch && matchesFilter;
  });

  const statistics = [
    {
      label: "Total Events",
      value: events.length,
      icon: CalendarDays,
    },
    {
      label: "Pending Review",
      value: events.filter(
        (event) => event.review_status === "pending"
      ).length,
      icon: Clock,
    },
    {
      label: "Approved",
      value: events.filter(
        (event) => event.review_status === "approved"
      ).length,
      icon: CheckCircle2,
    },
    {
      label: "Featured & Sponsored",
      value: events.filter(
        (event) =>
          event.promotion !== "standard" &&
          event.review_status === "approved"
      ).length,
      icon: Eye,
    },
  ];

  const editingContact = contacts.find(
    (contact) => contact.event_id === editingId
  );

  const imagePreview = safeUrl(form.image_url);

  // ====================================================
  // PAGE
  // ====================================================

  return (
    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

        <div>
          <h1 className="font-serif text-3xl text-primary-dark sm:text-4xl">
            Events Management
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
            Create, review and manage events taking place
            across Bauchi State.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <Link
            href="/events"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 px-5 py-3 text-sm font-semibold text-primary"
          >
            View Events
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={openNewEvent}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            Add Event
          </button>

        </div>

      </div>

      {/* STATUS MESSAGES */}

      {error && !editorOpen && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          <CheckCircle2 className="h-5 w-5" />
          {success}
        </div>
      )}

      {contactError && (
        <div className="border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {contactError}
        </div>
      )}

      {/* STATISTICS */}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-md border border-gray-200 bg-[#fdfbf6] p-5"
            >
              <Icon className="mb-4 h-6 w-6 text-primary" />

              <p className="text-3xl font-semibold text-primary-dark">
                {item.value}
              </p>

              <p className="mt-2 text-xs text-gray-600 sm:text-sm">
                {item.label}
              </p>

            </div>
          );
        })}

      </div>

      {/* SEARCH AND FILTERS */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <h2 className="font-serif text-2xl text-primary-dark">
          All Events
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row">

          <div className="relative">

            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              aria-label="Search events"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
              className="w-full rounded-md border border-gray-200 bg-[#fdfbf6] py-3 pl-10 pr-4 text-sm outline-none focus:border-primary sm:w-64"
            />

          </div>

          <select
            aria-label="Filter events"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-md border border-gray-200 bg-[#fdfbf6] px-4 py-3 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Events</option>
            <option value="pending">Pending Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="scheduled">Scheduled</option>
            <option value="postponed">Postponed</option>
            <option value="cancelled">Cancelled</option>
            <option value="featured">Featured</option>
            <option value="sponsored">Sponsored</option>
          </select>

        </div>

      </div>

      {/* COMPACT EVENTS LIST */}

      {loading ? (
        <div className="flex items-center justify-center gap-3 border border-gray-200 p-12 text-sm text-gray-500">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading events...
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="border border-gray-200 bg-[#fdfbf6] p-12 text-center">

          <CalendarDays className="mx-auto mb-4 h-9 w-9 text-gray-400" />

          <h3 className="font-semibold text-primary-dark">
            No events found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Add an event or change your search filters.
          </p>

        </div>
      ) : (
        <div className="divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-[#fdfbf6]">

          {filteredEvents.map((event) => {
            const flyer = safeUrl(event.image_url);

            return (
              <article
                key={event.id}
                className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap sm:p-5"
              >

                {/* SMALL FLYER THUMBNAIL */}

                <button
                  type="button"
                  onClick={() => openEvent(event)}
                  aria-label={`Review ${event.title}`}
                  className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-[#ebece5] sm:h-20 sm:w-20"
                >
                  {flyer ? (
                    <img
                      src={flyer}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <CalendarDays className="h-6 w-6 text-primary/50" />
                  )}
                </button>

                {/* COMPACT INFORMATION */}

                <button
                  type="button"
                  onClick={() => openEvent(event)}
                  className="min-w-0 flex-1 text-left"
                >

                  <div className="flex flex-wrap items-center gap-2">

                    <span
                      className={`rounded px-2 py-1 text-[10px] font-semibold capitalize ${statusClass(
                        event.review_status
                      )}`}
                    >
                      {event.review_status}
                    </span>

                    {event.promotion !== "standard" && (
                      <span className="rounded bg-[#EADBA8] px-2 py-1 text-[10px] font-semibold capitalize text-[#59420B]">
                        {event.promotion}
                      </span>
                    )}

                    {event.event_status !== "scheduled" && (
                      <span className="rounded bg-gray-200 px-2 py-1 text-[10px] font-medium capitalize text-gray-700">
                        {event.event_status}
                      </span>
                    )}

                  </div>

                  <h3 className="mt-2 font-semibold text-primary-dark hover:underline">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {event.organizer || "Organiser not specified"}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600">

                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDate(event.start_date)}
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {event.location || "Bauchi State"}
                    </span>

                  </div>

                </button>

                {/* QUICK ACTIONS */}

                <div className="flex w-full shrink-0 flex-wrap items-center justify-end gap-2 sm:w-auto">

                  {event.review_status === "approved" && (
                    <Link
                      href={`/events/${event.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-gray-200 p-2.5 text-primary hover:bg-gray-100"
                      aria-label="View published event"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => openEvent(event)}
                    className="inline-flex items-center gap-2 border border-gray-300 px-3 py-2.5 text-xs font-semibold text-primary hover:bg-gray-100"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {event.review_status === "pending"
                      ? "Review"
                      : "Edit"}
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => deleteEvent(event)}
                    aria-label={`Delete ${event.title}`}
                    className="border border-red-200 p-2.5 text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <ChevronRight className="hidden h-4 w-4 text-gray-400 lg:block" />

                </div>

              </article>
            );
          })}

        </div>
      )}

      {/* ================================================
          EVENT REVIEW AND EDITOR
      ================================================ */}

      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-3 sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeEditor();
            }
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-editor-heading"
            className="w-full max-w-5xl overflow-y-auto rounded-lg bg-[#f7f5ef] shadow-2xl sm:max-h-[92dvh]"
          >

            {/* EDITOR HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gray-200 bg-[#f7f5ef] p-5 sm:p-6">

              <div>
                <h2
                  id="event-editor-heading"
                  className="font-serif text-2xl text-primary-dark"
                >
                  {editingId
                    ? "Review & Edit Event"
                    : "Create Event"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Review the event information before publishing.
                </p>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={closeEditor}
                aria-label="Close event editor"
                className="border border-gray-300 p-2 text-gray-600 hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-8 p-5 sm:p-7"
            >

              {/* CONTACT INFORMATION */}

              {editingId && (
                <section className="rounded-md border border-gray-200 bg-[#ebece5] p-5">

                  <h3 className="font-semibold text-primary-dark">
                    Organiser Contact Information
                  </h3>

                  <p className="mt-1 text-xs text-gray-600">
                    Private contact information for administrative use.
                  </p>

                  {editingContact ? (
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">

                      <div>
                        <p className="text-xs text-gray-500">
                          Contact person
                        </p>

                        <p className="mt-1 break-words text-sm font-medium">
                          {editingContact.contact_name ||
                            "Not provided"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          Email address
                        </p>

                        {editingContact.contact_email ? (
                          <a
                            href={`mailto:${editingContact.contact_email}`}
                            className="mt-1 inline-flex items-center gap-2 break-all text-sm text-primary hover:underline"
                          >
                            <Mail className="h-4 w-4 shrink-0" />
                            {editingContact.contact_email}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-gray-600">
                            Not provided
                          </p>
                        )}
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          Phone number
                        </p>

                        {editingContact.contact_phone ? (
                          <a
                            href={`tel:${editingContact.contact_phone}`}
                            className="mt-1 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                          >
                            <Phone className="h-4 w-4 shrink-0" />
                            {editingContact.contact_phone}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-gray-600">
                            Not provided
                          </p>
                        )}
                      </div>

                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-gray-500">
                      {contactError
                        ? "Contact information could not be loaded."
                        : "No private contact record is available for this event."}
                    </p>
                  )}

                </section>
              )}

              {/* GENERAL EVENT INFORMATION */}

              <section className="space-y-5">

                <h3 className="border-b border-gray-200 pb-3 font-serif text-xl text-primary-dark">
                  Event Information
                </h3>

                <div>
                  <label className={labelClass}>
                    Event title *
                  </label>

                  <input
                    required
                    minLength={3}
                    maxLength={180}
                    value={form.title}
                    onChange={(e) =>
                      updateField("title", e.target.value)
                    }
                    className={inputClass}
                    placeholder="Enter event title"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Organiser
                    </label>

                    <input
                      value={form.organizer}
                      onChange={(e) =>
                        updateField("organizer", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Organisation or event host"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Category *
                    </label>

                    <select
                      required
                      value={form.category}
                      onChange={(e) =>
                        updateField("category", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="">Select category</option>

                      {form.category &&
                        !resolveEventCategory(form.category) && (
                          <option value={form.category} disabled>
                            {form.category} (choose a standard category)
                          </option>
                        )}

                      {EVENT_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>

                  </div>

                </div>

                <div>
                  <label className={labelClass}>
                    Event description *
                  </label>

                  <textarea
                    required
                    rows={7}
                    minLength={10}
                    maxLength={20000}
                    value={form.description}
                    onChange={(e) =>
                      updateField("description", e.target.value)
                    }
                    className={`${inputClass} resize-y`}
                    placeholder="Explain what the event is about."
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Location
                    </label>

                    <input
                      value={form.location}
                      onChange={(e) =>
                        updateField("location", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Venue
                    </label>

                    <input
                      value={form.venue}
                      onChange={(e) =>
                        updateField("venue", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Event centre or venue to be confirmed"
                    />
                  </div>

                </div>

              </section>

              {/* DATE AND TIME */}

              <section className="space-y-5">

                <h3 className="border-b border-gray-200 pb-3 font-serif text-xl text-primary-dark">
                  Date & Time
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Starting date *
                    </label>

                    <input
                      required
                      type="date"
                      value={form.start_date}
                      onChange={(e) =>
                        updateField("start_date", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Ending date
                    </label>

                    <input
                      type="date"
                      min={form.start_date || undefined}
                      value={form.end_date}
                      onChange={(e) =>
                        updateField("end_date", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Starting time
                    </label>

                    <input
                      type="time"
                      step={1}
                      value={form.start_time}
                      onChange={(e) =>
                        updateField("start_time", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Ending time
                    </label>

                    <input
                      type="time"
                      step={1}
                      value={form.end_time}
                      onChange={(e) =>
                        updateField("end_time", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                </div>

              </section>

              {/* ADMISSION AND ACCESSIBILITY */}

              <section className="space-y-5">

                <h3 className="border-b border-gray-200 pb-3 font-serif text-xl text-primary-dark">
                  Admission & Accessibility
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Admission
                    </label>

                    <select
                      value={form.admission}
                      onChange={(e) =>
                        updateField(
                          "admission",
                          e.target.value as Admission
                        )
                      }
                      className={inputClass}
                    >
                      {EVENT_ADMISSIONS.map((admission) => (
                        <option key={admission} value={admission}>
                          {admission}
                        </option>
                      ))}
                    </select>
                  </div>

                  {allowsAdmissionFee(form.admission) && (
                    <div>
                      <label className={labelClass}>
                        Admission fee (if applicable)
                      </label>

                      <input
                        value={form.fee}
                        onChange={(e) =>
                          updateField("fee", e.target.value)
                        }
                        className={inputClass}
                        placeholder="e.g. ₦5,000 per person"
                      />
                    </div>
                  )}

                </div>

                {form.admission === "Admission to be announced" && (
                  <p className="text-sm leading-relaxed text-gray-600">
                    Admission details have not been confirmed. You can update
                    the admission type and fee when the organiser announces them.
                  </p>
                )}

                {form.admission === "By invitation only" && (
                  <p className="text-sm leading-relaxed text-gray-600">
                    Attendance is restricted to invited guests.
                  </p>
                )}

                <div>
                  <label className={labelClass}>
                    Registration or ticket URL (optional)
                  </label>

                  <input
                    type="url"
                    value={form.registration_url}
                    onChange={(e) =>
                      updateField(
                        "registration_url",
                        e.target.value
                      )
                    }
                    className={inputClass}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Accessibility information (if applicable)
                  </label>

                  <textarea
                    rows={3}
                    value={form.accessibility}
                    onChange={(e) =>
                      updateField(
                        "accessibility",
                        e.target.value
                      )
                    }
                    className={`${inputClass} resize-y`}
                    placeholder="Wheelchair access, sign language interpretation or other accessibility arrangements."
                  />
                </div>

              </section>

              {/* ========================================
                  EVENT FLYER AND PROMOTIONAL IMAGE
              ======================================== */}

              <section className="space-y-5">

                <h3 className="border-b border-gray-200 pb-3 font-serif text-xl text-primary-dark">
                  Event Flyer
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                  Review the submitted flyer, replace it if
                  necessary, or provide an image when the
                  organiser has not submitted one.
                </p>

                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">

                  {/* FLYER PREVIEW */}

                  <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-[#eae8df]">

                    {imagePreview ? (
                      <img
                        key={imagePreview}
                        src={imagePreview}
                        alt="Event flyer preview"
                        referrerPolicy="no-referrer"
                        className="max-h-[360px] w-full object-contain"
                      />
                    ) : (
                      <div className="p-8 text-center">

                        <ImageIcon
                          className="mx-auto mb-3 h-10 w-10 text-gray-400"
                          strokeWidth={1.3}
                        />

                        <p className="text-sm font-medium text-gray-600">
                          No flyer available
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                          A flyer is optional.
                        </p>

                      </div>
                    )}

                  </div>

                  {/* EDITABLE IMAGE URL */}

                  <div>

                    <label className={labelClass}>
                      Flyer image URL (optional)
                    </label>

                    <input
                      type="url"
                      value={form.image_url}
                      onChange={(e) =>
                        updateField("image_url", e.target.value)
                      }
                      className={inputClass}
                      placeholder="https://res.cloudinary.com/..."
                    />

                    <p className="mt-3 text-xs leading-relaxed text-gray-500">
                      Upload the flyer to Cloudinary or another
                      supported image hosting service and paste
                      the direct image URL here.
                    </p>

                    {imagePreview && (
                      <div className="mt-5 flex flex-wrap gap-3">

                        <a
                          href={imagePreview}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2.5 text-xs font-semibold text-primary"
                        >
                          Open Original Image
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            updateField("image_url", "")
                          }
                          className="inline-flex items-center gap-2 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove Flyer
                        </button>

                      </div>
                    )}

                    <p className="mt-5 rounded-md bg-[#ebece5] p-4 text-xs leading-relaxed text-gray-600">
                      The image displayed here will be used on
                      the public event page after the event is
                      approved and saved.
                    </p>

                  </div>

                </div>

              </section>

              {/* PROMOTION */}

              <section className="space-y-5">

                <h3 className="border-b border-gray-200 pb-3 font-serif text-xl text-primary-dark">
                  Event Promotion
                </h3>

                <div>
                  <label className={labelClass}>
                    Promotion type
                  </label>

                  <select
                    value={form.promotion}
                    onChange={(e) =>
                      updateField(
                        "promotion",
                        e.target.value as Promotion
                      )
                    }
                    className={inputClass}
                  >
                    <option value="standard">
                      Standard Event
                    </option>

                    <option value="featured">
                      Featured Event
                    </option>

                    <option value="sponsored">
                      Sponsored Event
                    </option>
                  </select>
                </div>

                {form.promotion !== "standard" && (
                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label className={labelClass}>
                        Promotion starting date
                      </label>

                      <input
                        type="date"
                        value={form.promotion_starts_on}
                        onChange={(e) =>
                          updateField(
                            "promotion_starts_on",
                            e.target.value
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Promotion expiry date
                      </label>

                      <input
                        type="date"
                        min={
                          form.promotion_starts_on ||
                          undefined
                        }
                        value={form.promotion_ends_on}
                        onChange={(e) =>
                          updateField(
                            "promotion_ends_on",
                            e.target.value
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                  </div>
                )}

              </section>

              {/* PUBLICATION AND EVENT STATUS */}

              <section className="space-y-5">

                <h3 className="border-b border-gray-200 pb-3 font-serif text-xl text-primary-dark">
                  Publication & Status
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Review status
                    </label>

                    <select
                      value={form.review_status}
                      onChange={(e) =>
                        updateField(
                          "review_status",
                          e.target.value as ReviewStatus
                        )
                      }
                      className={inputClass}
                    >
                      <option value="pending">
                        Pending Review / Unpublished
                      </option>

                      <option value="approved">
                        Approved
                      </option>

                      <option value="rejected">
                        Rejected
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Event status
                    </label>

                    <select
                      value={form.event_status}
                      onChange={(e) =>
                        updateField(
                          "event_status",
                          e.target.value as EventStatus
                        )
                      }
                      className={inputClass}
                    >
                      <option value="scheduled">
                        Scheduled
                      </option>

                      <option value="postponed">
                        Postponed
                      </option>

                      <option value="cancelled">
                        Cancelled
                      </option>
                    </select>
                  </div>

                </div>

              </section>

              {/* ERROR MESSAGE */}

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  {error}
                </div>
              )}

              {/* ADMIN ACTIONS */}

              <div className="flex flex-wrap items-center gap-3 border-t border-gray-200 pt-6">

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary/5 disabled:opacity-50"
                >
                  {saving && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}

                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Save Changes"
                    : "Save Event"}
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void saveEvent("approved")}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
                >
                  <CheckCircle2 className="h-4 w-4" />

                  {form.review_status === "approved"
                    ? "Save & Keep Published"
                    : "Approve & Publish"}
                </button>

                {editingId && (
                  <>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void saveEvent("rejected")}
                      className="rounded-md border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      Reject Event
                    </button>

                    {form.review_status === "approved" && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={async () => {
                          await changeReviewStatus(
                            editingId,
                            "pending"
                          );

                          setForm((previous) => ({
                            ...previous,
                            review_status: "pending",
                          }));
                        }}
                        className="rounded-md border border-amber-300 px-5 py-3 text-sm font-semibold text-amber-800 hover:bg-amber-50 disabled:opacity-50"
                      >
                        Unpublish
                      </button>
                    )}

                  </>
                )}

                <button
                  type="button"
                  disabled={saving}
                  onClick={closeEditor}
                  className="px-5 py-3 text-sm font-medium text-gray-600 hover:text-primary"
                >
                  Close
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}