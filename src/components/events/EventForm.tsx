"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  CalendarDays,
  Building2,
  Accessibility,
  BadgeCheck,
} from "lucide-react";

import {
  EVENT_CATEGORIES,
  EVENT_LOCATIONS,
  EVENT_ADMISSIONS,
  allowsAdmissionFee,
  type EventInput,
  type EventContact,
  emptyEvent,
  safeEventUrl,
  todayInBauchi,
} from "@/lib/events";

interface EventFormProps {
  initial?: EventInput;
  admin?: boolean;
  submitLabel?: string;

  onSave: (
    event: EventInput,
    contact: EventContact
  ) => Promise<void>;
}

const inputClass =
  "w-full rounded-md border border-gray-200 bg-[#fdfbf6] px-4 py-3 text-sm text-gray-800 outline-none transition-colors focus:border-primary";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </span>

      {children}

      {hint && (
        <span className="mt-2 block text-xs leading-relaxed text-gray-500">
          {hint}
        </span>
      )}
    </label>
  );
}

export default function EventForm({
  initial,
  admin = false,
  submitLabel = "Submit Event for Review",
  onSave,
}: EventFormProps) {
  const [form, setForm] = useState<EventInput>(
    initial || emptyEvent()
  );

  const [contact, setContact] = useState<EventContact>({
    contact_name: "",
    contact_email: "",
    contact_phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof EventInput>(
    key: K,
    value: EventInput[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    const endDate =
      form.end_date || form.start_date;

    if (endDate < form.start_date) {
      setError(
        "The ending date cannot be before the starting date."
      );
      return;
    }

    if (
      !admin &&
      !contact.contact_email.trim() &&
      !contact.contact_phone.trim()
    ) {
      setError(
        "Provide at least one contact method."
      );
      return;
    }

    const registrationUrl =
      form.registration_url?.trim() || null;

    if (
      registrationUrl &&
      !safeEventUrl(registrationUrl)
    ) {
      setError("Please enter a valid registration, ticket or event website URL.");
      return;
    }

    if (
      form.image_url &&
      !safeEventUrl(form.image_url)
    ) {
      setError("Invalid event image URL.");
      return;
    }

    if (
      form.promotion_starts_on &&
      form.promotion_ends_on &&
      form.promotion_ends_on <
        form.promotion_starts_on
    ) {
      setError("Invalid promotional period.");
      return;
    }

    setLoading(true);

    try {
      await onSave(
        {
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
          organizer: form.organizer.trim(),
          venue: form.venue.trim(),

          end_date: endDate,

          start_time: form.start_time || null,
          end_time: form.end_time || null,

          fee:
            allowsAdmissionFee(form.admission)
              ? form.fee?.trim() || null
              : null,

          image_url: form.image_url?.trim() || null,

          registration_url:
            safeEventUrl(registrationUrl),

          accessibility:
            form.accessibility?.trim() || null,

          promotion_starts_on:
            form.promotion === "standard"
              ? null
              : form.promotion_starts_on || null,

          promotion_ends_on:
            form.promotion === "standard"
              ? null
              : form.promotion_ends_on || null,
        },
        contact
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save event."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Event information */}

      <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
          <CalendarDays className="h-5 w-5" />
          Event Information
        </h2>

        <Field label="Event title *">
          <input
            required
            maxLength={180}
            minLength={3}
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g. Bauchi Entrepreneurship Summit"
            className={inputClass}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Event organiser *">
            <input
              required
              value={form.organizer}
              onChange={(e) =>
                update("organizer", e.target.value)
              }
              placeholder="Organisation or institution"
              className={inputClass}
            />
          </Field>

          <Field label="Event category *">
            <select
              required
              value={form.category}
              onChange={(e) =>
                update("category", e.target.value)
              }
              className={inputClass}
            >
              <option value="">Select category</option>

              {EVENT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Event description *">
          <textarea
            required
            rows={7}
            minLength={10}
            maxLength={20000}
            value={form.description}
            onChange={(e) =>
              update("description", e.target.value)
            }
            placeholder="Describe the event, its purpose, activities and intended participants."
            className={inputClass}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Location / LGA *">
            <select
              required
              value={form.location}
              onChange={(e) =>
                update("location", e.target.value)
              }
              className={inputClass}
            >
              {EVENT_LOCATIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Event venue *">
            <input
              required
              value={form.venue}
              onChange={(e) =>
                update("venue", e.target.value)
              }
              placeholder="Venue or online platform"
              className={inputClass}
            />
          </Field>
        </div>
      </section>

      {/* Date and time */}

      <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-primary-dark">
          Date & Time
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Starting date *">
            <input
              type="date"
              required
              min={admin ? undefined : todayInBauchi()}
              value={form.start_date}
              onChange={(e) =>
                update("start_date", e.target.value)
              }
              className={inputClass}
            />
          </Field>

          <Field
            label="Ending date (if applicable)"
            hint="Leave empty for a one-day event."
          >
            <input
              type="date"
              min={form.start_date || undefined}
              value={form.end_date}
              onChange={(e) =>
                update("end_date", e.target.value)
              }
              className={inputClass}
            />
          </Field>

          <Field label="Starting time">
            <input
              type="time"
              value={form.start_time?.slice(0, 5) || ""}
              onChange={(e) =>
                update("start_time", e.target.value || null)
              }
              className={inputClass}
            />
          </Field>

          <Field label="Ending time">
            <input
              type="time"
              value={form.end_time?.slice(0, 5) || ""}
              onChange={(e) =>
                update("end_time", e.target.value || null)
              }
              className={inputClass}
            />
          </Field>
        </div>

        <p className="text-xs text-gray-500">
          All event times are in West Africa Time (WAT).
        </p>
      </section>

      {/* Admission and registration */}

      <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-primary-dark">
          Admission & Registration
        </h2>

        <Field label="Admission type">
          <select
            value={form.admission}
            onChange={(e) =>
              update("admission", e.target.value)
            }
            className={inputClass}
          >
            {EVENT_ADMISSIONS.map((admission) => (
              <option key={admission} value={admission}>
                {admission}
              </option>
            ))}
          </select>
        </Field>

        {allowsAdmissionFee(form.admission) && (
          <Field
            label="Ticket price or attendance fee (if applicable)"
            hint="Leave empty if the price has not been announced."
          >
            <input
              value={form.fee || ""}
              onChange={(e) =>
                update("fee", e.target.value)
              }
              placeholder="e.g. ₦5,000 per person"
              className={inputClass}
            />
          </Field>
        )}

        {form.admission === "Admission to be announced" && (
          <p className="text-sm leading-relaxed text-gray-600">
            Admission arrangements have not yet been confirmed.
          </p>
        )}

        {form.admission === "By invitation only" && (
          <p className="text-sm leading-relaxed text-gray-600">
            Attendance is restricted to invited guests.
          </p>
        )}

        <Field
          label="Registration, ticket or event website (optional)"
          hint="Provide the official link where visitors can register, apply, buy tickets or find more information. Leave empty if no link is available."
        >
          <input
            type="url"
            value={form.registration_url || ""}
            onChange={(e) =>
              update("registration_url", e.target.value)
            }
            placeholder="https://example.com/event-registration"
            className={inputClass}
          />
        </Field>

        <Field
          label="Event flyer or image URL (optional)"
          hint="Provide a direct link to your event flyer or image."
        >
          <input
            type="url"
            value={form.image_url || ""}
            onChange={(e) =>
              update("image_url", e.target.value)
            }
            placeholder="https://..."
            className={inputClass}
          />
        </Field>
      </section>

      {/* Inclusion */}

      <section className="space-y-4 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
          <Accessibility className="h-5 w-5" />
          Accessibility — If Applicable
        </h2>

        <Field
          label="Available accessibility arrangements (optional)"
          hint="Include only arrangements that are actually available."
        >
          <textarea
            rows={3}
            value={form.accessibility || ""}
            onChange={(e) =>
              update("accessibility", e.target.value)
            }
            placeholder="e.g. Wheelchair access, sign language interpretation, accessible seating."
            className={inputClass}
          />
        </Field>
      </section>

      {/* Public organiser contact */}

      {!admin && (
        <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
            <Building2 className="h-5 w-5" />
            Organiser Contact Information
          </h2>

          <p className="text-sm text-gray-600">
            These details are for BDI to verify and
            communicate with you regarding your submission.
            They will not appear publicly.
          </p>

          <Field label="Contact person *">
            <input
              required
              value={contact.contact_name}
              onChange={(e) =>
                setContact({
                  ...contact,
                  contact_name: e.target.value,
                })
              }
              className={inputClass}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email address">
              <input
                type="email"
                value={contact.contact_email}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    contact_email: e.target.value,
                  })
                }
                className={inputClass}
              />
            </Field>

            <Field label="Phone / WhatsApp number">
              <input
                type="tel"
                value={contact.contact_phone}
                onChange={(e) =>
                  setContact({
                    ...contact,
                    contact_phone: e.target.value,
                  })
                }
                className={inputClass}
              />
            </Field>
          </div>
        </section>
      )}

      {/* Admin controls */}

      {admin && (
        <section className="space-y-5 rounded-lg border border-primary/20 bg-[#e8efe7] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-primary-dark">
            <BadgeCheck className="h-5 w-5" />
            Publication & Promotion
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Review status">
              <select
                value={form.review_status}
                onChange={(e) =>
                  update(
                    "review_status",
                    e.target.value as EventInput["review_status"]
                  )
                }
                className={inputClass}
              >
                <option value="pending">Pending review</option>
                <option value="approved">Approved / Published</option>
                <option value="rejected">Rejected / Unpublished</option>
              </select>
            </Field>

            <Field label="Event status">
              <select
                value={form.event_status}
                onChange={(e) =>
                  update(
                    "event_status",
                    e.target.value as EventInput["event_status"]
                  )
                }
                className={inputClass}
              >
                <option value="scheduled">Scheduled</option>
                <option value="postponed">Postponed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </Field>
          </div>

          <Field
            label="Promotion type"
            hint="Sponsored and featured listings receive higher visibility during their promotional period."
          >
            <select
              value={form.promotion}
              onChange={(e) =>
                update(
                  "promotion",
                  e.target.value as EventInput["promotion"]
                )
              }
              className={inputClass}
            >
              <option value="standard">Standard event</option>
              <option value="featured">Featured event</option>
              <option value="sponsored">Sponsored event</option>
            </select>
          </Field>

          {form.promotion !== "standard" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Promotion starting date">
                <input
                  type="date"
                  value={form.promotion_starts_on || ""}
                  onChange={(e) =>
                    update(
                      "promotion_starts_on",
                      e.target.value || null
                    )
                  }
                  className={inputClass}
                />
              </Field>

              <Field label="Promotion ending date">
                <input
                  type="date"
                  min={
                    form.promotion_starts_on ||
                    undefined
                  }
                  value={form.promotion_ends_on || ""}
                  onChange={(e) =>
                    update(
                      "promotion_ends_on",
                      e.target.value || null
                    )
                  }
                  className={inputClass}
                />
              </Field>
            </div>
          )}
        </section>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
      >
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}