export const EVENT_CATEGORIES = [
  "Business & Entrepreneurship",
  "Investment & Trade",
  "Government & Public Affairs",
  "Education & Training",
  "Technology & Innovation",
  "Humanitarian & Community",
  "Women & Girls Empowerment",
  "Disability & Inclusion",
  "Health & Wellness",
  "Culture & Tourism",
  "Agriculture",
  "Sports",
  "Entertainment",
  "Religious",
  "Conferences & Exhibitions",
  "Other",
] as const;

export const EVENT_LOCATIONS = [
  "Alkaleri",
  "Bauchi",
  "Bogoro",
  "Damban",
  "Darazo",
  "Dass",
  "Gamawa",
  "Ganjuwa",
  "Giade",
  "Itas/Gadau",
  "Jama'are",
  "Katagum",
  "Kirfi",
  "Misau",
  "Ningi",
  "Shira",
  "Tafawa Balewa",
  "Toro",
  "Warji",
  "Zaki",
  "Online",
  "Other",
] as const;

export type ReviewStatus =
  | "pending"
  | "approved"
  | "rejected";

export type EventStatus =
  | "scheduled"
  | "postponed"
  | "cancelled";

export type EventPromotion =
  | "standard"
  | "featured"
  | "sponsored";

export interface EventInput {
  title: string;
  description: string;
  organizer: string;
  category: string;
  location: string;
  venue: string;

  start_date: string;
  end_date: string;

  start_time: string | null;
  end_time: string | null;

  admission: string;
  fee: string | null;

  registration_url: string | null;
  image_url: string | null;
  accessibility: string | null;

  review_status: ReviewStatus;
  event_status: EventStatus;

  promotion: EventPromotion;
  promotion_starts_on: string | null;
  promotion_ends_on: string | null;
}

export interface BDIEvent extends EventInput {
  id: string;
  created_at: string;
}

export interface EventContact {
  contact_name: string;
  contact_email: string;
  contact_phone: string;
}

export function todayInBauchi() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function formatEventDate(value: string) {
  return new Date(`${value}T12:00:00Z`)
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Africa/Lagos",
    });
}

export function formatEventTime(
  value: string | null
) {
  if (!value) return "";

  const [hours, minutes] = value
    .split(":")
    .map(Number);

  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes)
  ) {
    return "";
  }

  const period = hours >= 12 ? "PM" : "AM";

  return `${hours % 12 || 12}:${String(
    minutes
  ).padStart(2, "0")} ${period}`;
}

export function eventDateRange(event: BDIEvent) {
  if (event.start_date === event.end_date) {
    return formatEventDate(event.start_date);
  }

  return `${formatEventDate(
    event.start_date
  )} — ${formatEventDate(event.end_date)}`;
}

export function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  return (
    Number.isFinite(date.getTime()) &&
    dateKey(date) === value
  );
}

export function getMonth(value?: string) {
  const current = todayInBauchi().slice(0, 7);

  if (
    !value ||
    !/^\d{4}-\d{2}$/.test(value) ||
    !isValidDate(`${value}-01`)
  ) {
    return current;
  }

  const year = Number(value.slice(0, 4));

  return year >= 1000 && year <= 9998
    ? value
    : current;
}

export function getMonthRange(month: string) {
  const [year, monthNumber] = month
    .split("-")
    .map(Number);

  const first = new Date(
    Date.UTC(year, monthNumber - 1, 1)
  );

  const last = new Date(
    Date.UTC(year, monthNumber, 0)
  );

  return {
    first: dateKey(first),
    last: dateKey(last),
    firstDay: (first.getUTCDay() + 6) % 7,
    days: last.getUTCDate(),
    label: first.toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
  };
}

export function shiftMonth(
  month: string,
  amount: number
) {
  const [year, number] = month
    .split("-")
    .map(Number);

  return dateKey(
    new Date(Date.UTC(year, number - 1 + amount, 1))
  ).slice(0, 7);
}

export function occursOn(
  event: BDIEvent,
  date: string
) {
  return (
    event.start_date <= date &&
    event.end_date >= date
  );
}

export function activePromotion(
  event: BDIEvent,
  today = todayInBauchi()
): EventPromotion {
  if (
    event.review_status !== "approved" ||
    event.event_status !== "scheduled" ||
    event.end_date < today ||
    (
      event.promotion_starts_on &&
      event.promotion_starts_on > today
    ) ||
    (
      event.promotion_ends_on &&
      event.promotion_ends_on < today
    )
  ) {
    return "standard";
  }

  return event.promotion;
}

export function sortEvents(events: BDIEvent[]) {
  const priority = {
    sponsored: 0,
    featured: 1,
    standard: 2,
  };

  return [...events].sort((a, b) => {
    const promotionDifference =
      priority[activePromotion(a)] -
      priority[activePromotion(b)];

    if (promotionDifference !== 0) {
      return promotionDifference;
    }

    return (
      a.start_date.localeCompare(b.start_date) ||
      (a.start_time || "").localeCompare(
        b.start_time || ""
      )
    );
  });
}

export function safeEventUrl(
  value: string | null
) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(
      url.protocol
    )
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function emptyEvent(): EventInput {
  return {
    title: "",
    description: "",
    organizer: "",
    category: "",
    location: "Bauchi",
    venue: "",

    start_date: "",
    end_date: "",

    start_time: null,
    end_time: null,

    admission: "Free",
    fee: null,

    registration_url: null,
    image_url: null,
    accessibility: null,

    review_status: "pending",
    event_status: "scheduled",

    promotion: "standard",
    promotion_starts_on: null,
    promotion_ends_on: null,
  };
}