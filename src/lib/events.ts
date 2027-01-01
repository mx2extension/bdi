export const EVENT_CATEGORIES = [
  "Business & Entrepreneurship",
  "Investment & Trade",
  "Politics & Governance",
  "Education & Training",
  "Technology & Innovation",
  "Humanitarian & Community",
  "Community & Social",
  "Women & Girls Empowerment",
  "Disability & Inclusion",
  "Health & Wellness",
  "Culture & Tourism",
  "Agriculture",
  "Sports & Recreation",
  "Arts & Entertainment",
  "Religious",
  "Conferences & Exhibitions",
  "Other",
] as const;

export type EventCategory =
  (typeof EVENT_CATEGORIES)[number];

// Support the exact legacy names used by earlier versions of BDI.
const legacyEventCategories = new Map<string, EventCategory>([
  ["government & public affairs", "Politics & Governance"],
  ["sports", "Sports & Recreation"],
  ["entertainment", "Arts & Entertainment"],
  ["investment & development", "Investment & Trade"],
  ["conference & exhibition", "Conferences & Exhibitions"],
]);

export function resolveEventCategory(
  value?: string | null
): EventCategory | null {
  const key = value?.trim().toLowerCase();

  if (!key) return null;

  return (
    EVENT_CATEGORIES.find(
      (category) => category.toLowerCase() === key
    ) ||
    legacyEventCategories.get(key) ||
    null
  );
}

export function normalizeEventCategory(
  value?: string | null
): EventCategory {
  return resolveEventCategory(value) ?? "Other";
}

type EventColour = {
  background: string;
  foreground: string;
  border: string;
};

export const EVENT_CATEGORY_COLOURS = {
  "Business & Entrepreneurship": {
    background: "#DDEDEE",
    foreground: "#216B70",
    border: "#BDD8DA",
  },
  "Investment & Trade": {
    background: "#F4E9C9",
    foreground: "#735311",
    border: "#DFC981",
  },
  "Politics & Governance": {
    background: "#F3E1E5",
    foreground: "#842E3C",
    border: "#DFC1CA",
  },
  "Education & Training": {
    background: "#E3EAF5",
    foreground: "#23436B",
    border: "#C4D2E6",
  },
  "Technology & Innovation": {
    background: "#EAE4F4",
    foreground: "#60458A",
    border: "#D3C6E7",
  },
  "Humanitarian & Community": {
    background: "#F6E4D8",
    foreground: "#A34924",
    border: "#E6C9B6",
  },
  "Community & Social": {
    background: "#E1EAF1",
    foreground: "#365A70",
    border: "#C2D3E0",
  },
  "Women & Girls Empowerment": {
    background: "#F5DFE9",
    foreground: "#8C3157",
    border: "#E2BFD0",
  },
  "Disability & Inclusion": {
    background: "#E4E8F8",
    foreground: "#3D4F99",
    border: "#C5CEEB",
  },
  "Health & Wellness": {
    background: "#F5DFDF",
    foreground: "#A13737",
    border: "#E6BFBF",
  },
  "Culture & Tourism": {
    background: "#F2E7D5",
    foreground: "#865421",
    border: "#DFCCAA",
  },
  "Agriculture": {
    background: "#E8EBDD",
    foreground: "#596C32",
    border: "#CDD5B5",
  },
  "Sports & Recreation": {
    background: "#E0EDE4",
    foreground: "#17603D",
    border: "#BED7C6",
  },
  "Arts & Entertainment": {
    background: "#F1E3EF",
    foreground: "#874775",
    border: "#DEC8DA",
  },
  "Religious": {
    background: "#E9E4DC",
    foreground: "#685643",
    border: "#D3C8B9",
  },
  "Conferences & Exhibitions": {
    background: "#DAEFF0",
    foreground: "#235C6B",
    border: "#B8D7D9",
  },
  "Other": {
    background: "#E8E8E5",
    foreground: "#565C60",
    border: "#CFD2D3",
  },
} satisfies Record<EventCategory, EventColour>;

export function getEventColour(category?: string | null) {
  const label = normalizeEventCategory(category);

  return {
    label,
    ...EVENT_CATEGORY_COLOURS[label],
  };
}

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

// Shared admission options — matches the Supabase constraint.
export const EVENT_ADMISSIONS = [
  "Free",
  "Paid",
  "Registration required",
  "Admission to be announced",
  "By invitation only",
] as const;

export type EventAdmission =
  (typeof EVENT_ADMISSIONS)[number];

// Registration may be free or involve a fee.
export function allowsAdmissionFee(admission: string) {
  return (
    admission === "Paid" ||
    admission === "Registration required"
  );
}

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
