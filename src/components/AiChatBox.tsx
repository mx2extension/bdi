"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

import type { FormEvent } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  MessageCircle,
  X,
  Minus,
  Send,
  RotateCcw,
  ArrowUpRight,
  ArrowDown,
  CalendarDays,
  Briefcase,
  Newspaper,
  TrendingUp,
  Radio,
  Headphones,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import {
  BDI_ASSISTANT_KNOWLEDGE,
  BDI_EMAIL,
  BDI_WHATSAPP,
  BDI_WHATSAPP_CHANNEL,
} from "@/lib/bdi-faq";

// ======================================================
// TYPES
// ======================================================

type ChatLink = {
  label: string;
  href: string;
  external?: boolean;
};

type KnowledgeItem = {
  question: string;
  answer: string;
  keywords?: string[];
  link?: ChatLink;
  links?: ChatLink[];
};

type Topic =
  | "general"
  | "events"
  | "careers"
  | "news"
  | "investment";

type BotReply = {
  text: string;
  links?: ChatLink[];
  topic?: Topic;
};

type Message = {
  id: number;
  role: "user" | "bot";
  text: string;
  links?: ChatLink[];
};

type ViewportSize = {
  height: number;
  bottom: number;
  mobile: boolean;
};

type ScrollRequest =
  | { type: "bottom" }
  | { type: "top" }
  | { type: "message"; id: number };

type DateRange = {
  start: string;
  end: string;
  label: string;
};

// ======================================================
// CONFIGURATION
// ======================================================

const DISMISS_KEY = "bdi-assistant-dismissed";

const knowledge: readonly KnowledgeItem[] =
  BDI_ASSISTANT_KNOWLEDGE;

const initialMessage: Message = {
  id: 1,
  role: "bot",
  text:
    "Welcome to BDI. I'm your virtual assistant.\n\n" +
    "Ask me about events, employment opportunities, investment, " +
    "advertising, development initiatives or Bauchi State.",
};

const quickQuestions = [
  {
    label: "Upcoming events",
    question: "Show me upcoming events",
    icon: CalendarDays,
  },
  {
    label: "Find jobs",
    question: "Show me available jobs",
    icon: Briefcase,
  },
  {
    label: "Latest news",
    question: "Show me the latest news",
    icon: Newspaper,
  },
  {
    label: "Investment",
    question: "Show me investment opportunities",
    icon: TrendingUp,
  },
];

// ======================================================
// TEXT UTILITIES
// ======================================================

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function meaningfulWords(value: string) {
  const ignored = new Set([
    "a",
    "an",
    "the",
    "to",
    "of",
    "in",
    "on",
    "for",
    "is",
    "are",
    "be",
    "it",
    "can",
    "i",
    "me",
    "my",
    "you",
    "your",
    "we",
    "our",
    "do",
    "does",
    "how",
    "what",
    "when",
    "where",
    "about",
    "show",
    "please",
  ]);

  return normalize(value)
    .split(" ")
    .filter(
      (word) =>
        word.length > 2 && !ignored.has(word)
    );
}

function containsPhrase(
  input: string,
  phrase: string
) {
  const normalizedPhrase = normalize(phrase);

  if (!normalizedPhrase) return false;

  return (
    ` ${input} `.includes(
      ` ${normalizedPhrase} `
    )
  );
}

// ======================================================
// FAQ KNOWLEDGE MATCHING
// ======================================================

function findFAQ(input: string) {
  const normalized = normalize(input);
  const inputWords = meaningfulWords(input);

  let best: KnowledgeItem | null = null;
  let bestScore = 0;

  for (const item of knowledge) {
    let score = 0;

    const question = normalize(item.question);

    if (normalized === question) {
      score += 100;
    }

    if (normalized.length > 5) {
      if (question.includes(normalized)) {
        score += 18;
      }
    }

    for (const keyword of item.keywords || []) {
      if (containsPhrase(normalized, keyword)) {
        score += keyword.includes(" ") ? 20 : 10;
      }
    }

    const questionWords = meaningfulWords(
      item.question
    );

    for (const word of inputWords) {
      if (questionWords.includes(word)) {
        score += 3;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return bestScore >= 10 ? best : null;
}

function faqReply(item: KnowledgeItem): BotReply {
  return {
    text: item.answer,
    links:
      item.links ||
      (item.link ? [item.link] : []),
    topic: "general",
  };
}

// ======================================================
// DATE UTILITIES — BAUCHI / WEST AFRICA TIME
// ======================================================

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

function addDays(value: string, days: number) {
  const date = new Date(
    `${value}T00:00:00Z`
  );

  date.setUTCDate(
    date.getUTCDate() + days
  );

  return date.toISOString().slice(0, 10);
}

function formatDate(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatEventDates(
  start: string,
  end?: string | null
) {
  if (!end || start === end) {
    return formatDate(start);
  }

  return `${formatDate(start)} – ${formatDate(end)}`;
}

function dateOnly(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getMonthRange(
  year: number,
  month: number
): DateRange {
  const start = new Date(
    Date.UTC(year, month, 1)
  );

  const end = new Date(
    Date.UTC(year, month + 1, 0)
  );

  return {
    start: dateOnly(start),
    end: dateOnly(end),
    label: new Intl.DateTimeFormat("en-GB", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(start),
  };
}

function getEventDateRange(
  question: string
): DateRange {
  const input = normalize(question);
  const today = todayInBauchi();

  const current = new Date(
    `${today}T00:00:00Z`
  );

  const year = current.getUTCFullYear();
  const month = current.getUTCMonth();

  // Specific date: YYYY-MM-DD

  const exactDate = question.match(
    /\b\d{4}-\d{2}-\d{2}\b/
  )?.[0];

  if (exactDate) {
    const parsed = new Date(
      `${exactDate}T00:00:00Z`
    );

    if (
      Number.isFinite(parsed.getTime()) &&
      dateOnly(parsed) === exactDate
    ) {
      return {
        start: exactDate,
        end: exactDate,
        label: formatDate(exactDate),
      };
    }
  }

  if (containsPhrase(input, "today")) {
    return {
      start: today,
      end: today,
      label: "today",
    };
  }

  if (containsPhrase(input, "tomorrow")) {
    const tomorrow = addDays(today, 1);

    return {
      start: tomorrow,
      end: tomorrow,
      label: "tomorrow",
    };
  }

  const mondayOffset =
    (current.getUTCDay() + 6) % 7;

  const monday = addDays(
    today,
    -mondayOffset
  );

  if (containsPhrase(input, "next week")) {
    return {
      start: addDays(monday, 7),
      end: addDays(monday, 13),
      label: "next week",
    };
  }

  if (containsPhrase(input, "this week")) {
    return {
      start: today,
      end: addDays(monday, 6),
      label: "the rest of this week",
    };
  }

  if (containsPhrase(input, "next month")) {
    return getMonthRange(year, month + 1);
  }

  if (containsPhrase(input, "this month")) {
    const range = getMonthRange(year, month);

    return {
      ...range,
      start: today,
    };
  }

  const months = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];

  const requestedMonth = months.findIndex(
    (name) => containsPhrase(input, name)
  );

  if (requestedMonth >= 0) {
    const explicitYear = input.match(
      /\b20\d{2}\b/
    )?.[0];

    const requestedYear = explicitYear
      ? Number(explicitYear)
      : requestedMonth < month
        ? year + 1
        : year;

    return getMonthRange(
      requestedYear,
      requestedMonth
    );
  }

  return {
    start: today,
    end: addDays(today, 90),
    label: "the next 90 days",
  };
}

// ======================================================
// LIVE EVENTS
// ======================================================

async function getLiveEvents(
  question: string
): Promise<BotReply> {
  const supabase = createClient();

  const range = getEventDateRange(question);

  const input = normalize(question);

  let query = supabase
    .from("events")
    .select(
      "id, title, category, location, venue, start_date, end_date"
    )
    .eq("review_status", "approved")
    .eq("event_status", "scheduled")
    .lte("start_date", range.end)
    .or(
      `end_date.gte.${range.start},and(end_date.is.null,start_date.gte.${range.start})`
    );

  if (/\bsports?\b|\bfootball\b/.test(input)) {
    query = query.ilike("category", "%sport%");
  } else if (
    /\beducation\b|\bacademic\b/.test(input)
  ) {
    query = query.ilike(
      "category",
      "%education%"
    );
  } else if (
    /\bcultural\b|\bculture\b|\bfestival\b/.test(
      input
    )
  ) {
    query = query.ilike(
      "category",
      "%culture%"
    );
  } else if (
    /\bbusiness\b|\bentrepreneurship\b/.test(
      input
    )
  ) {
    query = query.ilike(
      "category",
      "%business%"
    );
  }

  const { data, error } = await query
    .order("start_date", {
      ascending: true,
    })
    .limit(5);

  if (error) {
    return {
      text:
        "I couldn't retrieve the event calendar at the moment. " +
        "You can still explore published events directly on the website.",
      links: [
        {
          label: "Open event calendar",
          href: "/events",
        },
      ],
      topic: "events",
    };
  }

  if (!data?.length) {
    return {
      text:
        `I couldn't find any matching published events for ${range.label}.\n\n` +
        "You can explore other dates or submit an upcoming event for review.",
      links: [
        {
          label: "Explore event calendar",
          href: "/events",
        },
        {
          label: "Submit an event",
          href: "/events/submit",
        },
      ],
      topic: "events",
    };
  }

  const results = data.map(
    (event, index) =>
      `${index + 1}. ${event.title}\n` +
      `${formatEventDates(
        event.start_date,
        event.end_date
      )}\n` +
      `${event.venue || event.location || "Bauchi State"}` +
      `${event.category ? ` · ${event.category}` : ""}`
  );

  return {
    text:
      `Here are published events for ${range.label}:\n\n` +
      results.join("\n\n"),
    links: [
      ...data.map((event) => ({
        label: event.title,
        href: `/events/${event.id}`,
      })),
      {
        label: "View full event calendar",
        href: "/events",
      },
    ],
    topic: "events",
  };
}

// ======================================================
// LIVE EMPLOYMENT OPPORTUNITIES
// ======================================================

async function getLiveJobs(
  question: string
): Promise<BotReply> {
  const supabase = createClient();

  const now = new Date().toISOString();
  const input = normalize(question);

  let query = supabase
    .from("careers")
    .select(
      "id, title, location, type, application_deadline"
    )
    .eq("is_published", true)
    .eq("review_status", "approved")
    .or(
      `application_deadline.is.null,application_deadline.gt.${now}`
    );

  const locations = [
    "bauchi",
    "abuja",
    "lagos",
    "kano",
    "kaduna",
    "gombe",
    "jigawa",
    "jos",
  ];

  const requestedLocation = locations.find(
    (location) =>
      containsPhrase(input, location)
  );

  if (requestedLocation) {
    query = query.ilike(
      "location",
      `%${requestedLocation}%`
    );
  }

  const jobKeywords = [
    "accountant",
    "teacher",
    "engineer",
    "developer",
    "driver",
    "manager",
    "nurse",
    "designer",
    "internship",
    "sales",
    "marketing",
  ];

  const keyword = jobKeywords.find(
    (word) => containsPhrase(input, word)
  );

  if (keyword) {
    query = query.ilike(
      "title",
      `%${keyword}%`
    );
  }

  const { data, error } = await query
    .order("created_at", {
      ascending: false,
    })
    .limit(5);

  if (error) {
    return {
      text:
        "I couldn't retrieve current vacancies at the moment. " +
        "Please visit our careers directory.",
      links: [
        {
          label: "View careers",
          href: "/careers",
        },
      ],
      topic: "careers",
    };
  }

  if (!data?.length) {
    return {
      text:
        "There are currently no published vacancies matching your request. " +
        "You can explore other job opportunities on our careers page.",
      links: [
        {
          label: "Browse all vacancies",
          href: "/careers",
        },
      ],
      topic: "careers",
    };
  }

  const results = data.map(
    (job, index) =>
      `${index + 1}. ${job.title}\n` +
      `${job.location || "Location not specified"}` +
      `${job.type ? ` · ${job.type}` : ""}\n` +
      `${
        job.application_deadline
          ? `Application deadline: ${formatDate(
              job.application_deadline
            )}`
          : "Check the listing for application details."
      }`
  );

  return {
    text:
      "Here are some currently available employment opportunities:\n\n" +
      results.join("\n\n"),
    links: [
      ...data.map((job) => ({
        label: job.title,
        href: `/careers/${job.id}`,
      })),
      {
        label: "Browse all employment opportunities",
        href: "/careers",
      },
    ],
    topic: "careers",
  };
}

// ======================================================
// LIVE NEWS
// ======================================================

async function getLiveNews(): Promise<BotReply> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("news")
    .select("slug, title, published_at")
    .eq("is_published", true)
    .order("published_at", {
      ascending: false,
      nullsFirst: false,
    })
    .limit(5);

  if (error || !data?.length) {
    return {
      text:
        "I couldn't find any recent published articles at the moment. " +
        "You can visit our news directory directly.",
      links: [
        {
          label: "News and insights",
          href: "/media/news",
        },
      ],
      topic: "news",
    };
  }

  return {
    text:
      "Here are the latest published news articles and insights:\n\n" +
      data
        .map(
          (article, index) =>
            `${index + 1}. ${article.title}\n` +
            `${formatDate(article.published_at)}`
        )
        .join("\n\n"),
    links: [
      ...data
        .filter((article) => article.slug)
        .map((article) => ({
          label: article.title,
          href: `/media/news/${encodeURIComponent(
            article.slug
          )}`,
        })),
      {
        label: "Explore all news",
        href: "/media/news",
      },
    ],
    topic: "news",
  };
}

// ======================================================
// LIVE INVESTMENT OPPORTUNITIES
// ======================================================

async function getLiveInvestments(): Promise<BotReply> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("investment_opportunities")
    .select("id, title, category, location")
    .eq("is_published", true)
    .order("sort_order", {
      ascending: true,
    })
    .limit(5);

  if (error || !data?.length) {
    return {
      text:
        "You can explore BDI's proposed investment opportunities and " +
        "development frameworks through our Investment Map.",
      links: [
        {
          label: "Investment Map",
          href: "/investment-map",
        },
        {
          label: "Contact BDI",
          href: "/contact",
        },
      ],
      topic: "investment",
    };
  }

  return {
    text:
      "Here are some of the published investment opportunities and proposed development frameworks:\n\n" +
      data
        .map(
          (item, index) =>
            `${index + 1}. ${item.title}\n` +
            `${item.category || "Development opportunity"}` +
            `${item.location ? ` · ${item.location}` : ""}`
        )
        .join("\n\n") +
      "\n\nThese are identified opportunities and proposed frameworks, not guaranteed investment returns.",
    links: [
      ...data.map((item) => ({
        label: item.title,
        href: `/investment-map/${item.id}`,
      })),
      {
        label: "Explore full Investment Map",
        href: "/investment-map",
      },
    ],
    topic: "investment",
  };
}

// ======================================================
// ASSISTANT RESPONSE ENGINE
// ======================================================

async function getBotResponse(
  question: string,
  previousTopic: Topic
): Promise<BotReply> {
  const input = normalize(question);

  if (
    /^(hi|hello|hey|good morning|good evening|good afternoon)$/.test(
      input
    )
  ) {
    return {
      text:
        "Hello! How can I help you today?\n\n" +
        "I can help you find upcoming events, employment opportunities, " +
        "investment information, news and BDI services.",
      topic: "general",
    };
  }

  if (
    /^(thanks|thank you|thank you very much|great|okay|ok)$/.test(
      input
    )
  ) {
    return {
      text:
        "You're welcome. Feel free to ask me anything else about BDI.",
      topic: previousTopic,
    };
  }

  if (
    /\b(lost|forgot|forgotten)\b/.test(input) &&
    /\b(code|password|reference|access)\b/.test(
      input
    )
  ) {
    return {
      text:
        "If you have lost your vacancy management code or another important reference, please contact the BDI support team directly.",
      links: [
        {
          label: "Contact BDI",
          href: "/contact",
        },
        {
          label: "WhatsApp support",
          href: BDI_WHATSAPP,
          external: true,
        },
      ],
      topic: "general",
    };
  }

  if (
    containsPhrase(input, "whatsapp channel")
  ) {
    return {
      text:
        "Follow BDI's official WhatsApp channel for updates, events, employment opportunities and development news.",
      links: [
        {
          label: "Join our WhatsApp channel",
          href: BDI_WHATSAPP_CHANNEL,
          external: true,
        },
      ],
      topic: "general",
    };
  }

  const matchedFAQ = findFAQ(question);

  // Prioritise questions about procedures,
  // publishing, advertising and administration.

  const procedural =
    /\b(submit|publish|post|approve|edit|delete|manage|advertise|advertising|sponsor|sponsorship|payment|partner|contact|register|registration)\b/.test(
      input
    ) ||
    /\b(disability|disabled|inclusion|inclusive|accessibility)\b/.test(
      input
    );

  if (procedural && matchedFAQ) {
    return faqReply(matchedFAQ);
  }

  const datedQuestion =
    /\b(today|tomorrow|next week|this week|next month|this month|january|february|march|april|may|june|july|august|september|october|november|december)\b/.test(
      input
    ) ||
    /\b\d{4}-\d{2}-\d{2}\b/.test(
      question
    );

  const requestsEvents =
    /\b(event|events|calendar|festival|festivals|conference|conferences|concert|concerts)\b/.test(
      input
    ) ||
    containsPhrase(input, "what is happening") ||
    containsPhrase(input, "whats happening") ||
    (
      previousTopic === "events" &&
      datedQuestion
    );

  if (requestsEvents) {
    return getLiveEvents(question);
  }

  const requestsJobs =
    /\b(job|jobs|vacancy|vacancies|employment|career|careers|internship|internships)\b/.test(
      input
    );

  if (requestsJobs) {
    if (
      procedural &&
      matchedFAQ
    ) {
      return faqReply(matchedFAQ);
    }

    return getLiveJobs(question);
  }

  const requestsNews =
    /\b(news|headlines|articles)\b/.test(input) ||
    containsPhrase(input, "latest updates");

  if (requestsNews) {
    return getLiveNews();
  }

  const requestsInvestment =
    containsPhrase(
      input,
      "investment opportunities"
    ) ||
    containsPhrase(
      input,
      "available investments"
    ) ||
    containsPhrase(
      input,
      "investment proposals"
    );

  if (requestsInvestment) {
    return getLiveInvestments();
  }

  if (matchedFAQ) {
    return faqReply(matchedFAQ);
  }

  return {
    text:
      "I don't have a reliable answer to that question at the moment.\n\n" +
      "You can explore the BDI website, check our frequently asked questions, " +
      "or speak directly with our team.",
    links: [
      {
        label: "Frequently asked questions",
        href: "/faqs",
      },
      {
        label: "Contact BDI",
        href: "/contact",
      },
      {
        label: "Speak to us on WhatsApp",
        href: BDI_WHATSAPP,
        external: true,
      },
    ],
    topic: "general",
  };
}

// ======================================================
// SAFE MESSAGE LINKS
// ======================================================

function MessageLink({
  link,
}: {
  link: ChatLink;
}) {
  const external =
    /^https?:\/\//i.test(link.href) ||
    /^mailto:/i.test(link.href);

  const className =
    "flex w-full items-center justify-between gap-2 " +
    "border border-[#0F4C3A]/15 bg-[#eef2eb] " +
    "px-3 py-2.5 text-xs font-semibold " +
    "text-[#0F4C3A] transition-colors " +
    "hover:bg-[#e1eae2]";

  if (external) {
    return (
      <a
        href={link.href}
        target={
          link.href.startsWith("mailto:")
            ? undefined
            : "_blank"
        }
        rel="noopener noreferrer"
        className={className}
      >
        <span className="min-w-0 break-words">
          {link.label}
        </span>

        <ArrowUpRight
          size={13}
          className="shrink-0"
          aria-hidden="true"
        />
      </a>
    );
  }

  if (
    !link.href.startsWith("/") ||
    link.href.startsWith("//")
  ) {
    return null;
  }

  return (
    <Link
      href={link.href}
      className={className}
    >
      <span className="min-w-0 break-words">
        {link.label}
      </span>

      <ArrowUpRight
        size={13}
        className="shrink-0"
        aria-hidden="true"
      />
    </Link>
  );
}

// ======================================================
// CHAT COMPONENT
// ======================================================

export default function AiChatBox() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const [dismissed, setDismissed] = useState<
    boolean | null
  >(null);

  const [messages, setMessages] = useState<
    Message[]
  >([initialMessage]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [topic, setTopic] =
    useState<Topic>("general");

  const [unread, setUnread] = useState(false);

  const [viewport, setViewport] =
    useState<ViewportSize | null>(null);

  const scrollRef =
    useRef<HTMLDivElement>(null);

  const inputRef =
    useRef<HTMLInputElement>(null);

  const launcherRef =
    useRef<HTMLButtonElement>(null);

  const nextMessageId = useRef(2);

  const requestId = useRef(0);

  const inFlight = useRef(false);

  const followsConversation = useRef(true);

  const savedScrollPosition = useRef(0);

  const wasOpen = useRef(false);

  const pendingScroll =
    useRef<ScrollRequest | null>(null);

  // ====================================================
  // RESTORE DISMISSAL PREFERENCE
  // ====================================================

  useEffect(() => {
    try {
      setDismissed(
        sessionStorage.getItem(DISMISS_KEY) === "true"
      );
    } catch {
      setDismissed(false);
    }
  }, []);

  // ====================================================
  // RESPONSIVE VIEWPORT & MOBILE KEYBOARD
  // ====================================================

  useEffect(() => {
    function updateViewport() {
      const visualViewport =
        window.visualViewport;

      const availableHeight =
        visualViewport?.height ||
        window.innerHeight;

      const keyboardOffset = visualViewport
        ? Math.max(
            0,
            window.innerHeight -
              visualViewport.height -
              visualViewport.offsetTop
          )
        : 0;

      setViewport({
        height: availableHeight,
        bottom: keyboardOffset,
        mobile: window.innerWidth < 640,
      });
    }

    updateViewport();

    window.addEventListener(
      "resize",
      updateViewport
    );

    window.visualViewport?.addEventListener(
      "resize",
      updateViewport
    );

    window.visualViewport?.addEventListener(
      "scroll",
      updateViewport
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateViewport
      );

      window.visualViewport?.removeEventListener(
        "resize",
        updateViewport
      );

      window.visualViewport?.removeEventListener(
        "scroll",
        updateViewport
      );
    };
  }, []);

  // ====================================================
  // CONTROLLED CONVERSATION SCROLLING
  // ====================================================

  useLayoutEffect(() => {
    if (!open) {
      wasOpen.current = false;
      return;
    }

    const container = scrollRef.current;

    if (!container) return;

    const reopening = !wasOpen.current;

    wasOpen.current = true;

    const request = pendingScroll.current;

    if (request) {
      pendingScroll.current = null;

      if (request.type === "top") {
        container.scrollTop = 0;
      }

      if (request.type === "bottom") {
        container.scrollTop =
          container.scrollHeight;
      }

      if (request.type === "message") {
        const message = container.querySelector(
          `[data-message-id="${request.id}"]`
        );

        if (message) {
          const position =
            message.getBoundingClientRect().top -
            container.getBoundingClientRect().top +
            container.scrollTop -
            12;

          // Scroll only inside the chat.
          // Long answers begin at the top.

          container.scrollTop = Math.max(
            0,
            position
          );
        }
      }

      savedScrollPosition.current =
        container.scrollTop;

      return;
    }

    // Restore the reading position after minimising.

    if (reopening) {
      container.scrollTop =
        savedScrollPosition.current;
    }
  }, [open, messages, loading]);

  function handleMessageScroll() {
    const container = scrollRef.current;

    if (!container) return;

    savedScrollPosition.current =
      container.scrollTop;

    const distanceFromBottom =
      container.scrollHeight -
      container.clientHeight -
      container.scrollTop;

    followsConversation.current =
      distanceFromBottom < 75;

    if (distanceFromBottom < 75) {
      setUnread(false);
    }
  }

  // ====================================================
  // OPEN, MINIMISE & DISMISS
  // ====================================================

  function openChat() {
    if (messages.length === 1) {
      pendingScroll.current = {
        type: "top",
      };
    }

    setOpen(true);
  }

  function minimiseChat() {
    if (scrollRef.current) {
      savedScrollPosition.current =
        scrollRef.current.scrollTop;
    }

    inputRef.current?.blur();

    setOpen(false);
  }

  function dismissChat() {
    inputRef.current?.blur();

    requestId.current += 1;
    inFlight.current = false;

    setOpen(false);
    setLoading(false);
    setDismissed(true);

    try {
      sessionStorage.setItem(
        DISMISS_KEY,
        "true"
      );
    } catch {
      // Remain dismissed while the component is mounted.
    }
  }

  // ====================================================
  // RESET CONVERSATION
  // ====================================================

  function resetChat() {
    requestId.current += 1;

    inFlight.current = false;

    nextMessageId.current = 2;

    followsConversation.current = true;

    savedScrollPosition.current = 0;

    pendingScroll.current = {
      type: "top",
    };

    setMessages([initialMessage]);
    setInput("");
    setLoading(false);
    setUnread(false);
    setTopic("general");
  }

  // ====================================================
  // RETURN TO LATEST RESPONSE
  // ====================================================

  function goToLatest() {
    const container = scrollRef.current;

    if (!container) return;

    const latest = messages
      .slice()
      .reverse()
      .find(
        (message) => message.role === "bot"
      );

    if (!latest) {
      container.scrollTop =
        container.scrollHeight;

      setUnread(false);
      return;
    }

    const element = container.querySelector(
      `[data-message-id="${latest.id}"]`
    );

    if (element) {
      container.scrollTop = Math.max(
        0,
        element.getBoundingClientRect().top -
          container.getBoundingClientRect().top +
          container.scrollTop -
          12
      );
    }

    setUnread(false);
  }

  // ====================================================
  // SEND MESSAGE
  // ====================================================

  async function sendMessage(
    suppliedMessage?: string
  ) {
    const text = (
      suppliedMessage ?? input
    ).trim();

    if (!text || inFlight.current) {
      return;
    }

    inFlight.current = true;

    const currentRequest =
      ++requestId.current;

    const userMessage: Message = {
      id: nextMessageId.current++,
      role: "user",
      text,
    };

    followsConversation.current = true;

    pendingScroll.current = {
      type: "bottom",
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");
    setUnread(false);
    setLoading(true);

    try {
      const reply = await getBotResponse(
        text,
        topic
      );

      // Ignore responses from a cleared or dismissed chat.

      if (
        currentRequest !== requestId.current
      ) {
        return;
      }

      const assistantMessage: Message = {
        id: nextMessageId.current++,
        role: "bot",
        text: reply.text,
        links: reply.links,
      };

      if (followsConversation.current) {
        // Position the beginning of the new answer
        // inside the visible message area.

        pendingScroll.current = {
          type: "message",
          id: assistantMessage.id,
        };

        setUnread(false);
      } else {
        // A visitor reading earlier messages
        // should not be interrupted.

        setUnread(true);
      }

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);

      setTopic(reply.topic || "general");
    } catch {
      if (
        currentRequest !== requestId.current
      ) {
        return;
      }

      const failureMessage: Message = {
        id: nextMessageId.current++,
        role: "bot",
        text:
          "Sorry, I couldn't retrieve that information. " +
          "Please try again or contact the BDI team.",
        links: [
          {
            label: "Contact our team",
            href: "/contact",
          },
          {
            label: "WhatsApp support",
            href: BDI_WHATSAPP,
            external: true,
          },
        ],
      };

      if (followsConversation.current) {
        pendingScroll.current = {
          type: "message",
          id: failureMessage.id,
        };
      } else {
        setUnread(true);
      }

      setMessages((previous) => [
        ...previous,
        failureMessage,
      ]);
    } finally {
      if (
        currentRequest === requestId.current
      ) {
        inFlight.current = false;
        setLoading(false);
      }
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage();
  }

  // ====================================================
  // ESCAPE KEY — MINIMISE CHAT
  // ====================================================

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        if (scrollRef.current) {
          savedScrollPosition.current =
            scrollRef.current.scrollTop;
        }

        inputRef.current?.blur();
        setOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open]);

  // ====================================================
  // DO NOT SHOW CHATBOT IN ADMIN
  // ====================================================

  if (
    pathname === "/admin" ||
    pathname?.startsWith("/admin/")
  ) {
    return null;
  }

  if (dismissed === null || dismissed) {
    return null;
  }

  // ====================================================
  // RESPONSIVE CHAT DIMENSIONS
  // ====================================================

  const panelHeight = viewport
    ? viewport.mobile
      ? Math.min(
          560,
          Math.floor(viewport.height * 0.7)
        )
      : Math.min(
          560,
          Math.floor(viewport.height - 32)
        )
    : 500;

  const panelBottom = viewport?.mobile
    ? (viewport.bottom || 0) + 12
    : 24;

  const showQuickQuestions =
    messages.length === 1 && !loading;

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <>

      {/* ==============================================
          FLOATING CHAT LAUNCHER
      ============================================== */}

      {!open && (
        <div
          className="
            fixed right-4 z-50
            sm:right-6
          "
          style={{
            bottom:
              "calc(18px + env(safe-area-inset-bottom, 0px))",
          }}
        >

          {/* Dismiss the complete chatbot */}

          <button
            type="button"
            onClick={dismissChat}
            title="Hide assistant for this session"
            aria-label="Dismiss BDI assistant"
            className="
              absolute -right-1 -top-4 z-10
              flex h-7 w-7 items-center
              justify-center rounded-full
              border border-gray-200
              bg-white text-gray-600
              shadow-sm transition-colors
              hover:bg-red-50 hover:text-red-700
              focus-visible:outline-2
              focus-visible:outline-[#0F4C3A]
            "
          >
            <X size={14} />
          </button>

          {/* Open chatbot */}

          <button
            ref={launcherRef}
            type="button"
            onClick={openChat}
            aria-label="Open BDI virtual assistant"
            aria-expanded={false}
            className="
              relative flex h-13 w-13
              items-center justify-center
              rounded-full bg-[#0F4C3A]
              text-white shadow-lg
              transition-colors
              hover:bg-[#092e22]
              sm:h-16 sm:w-16
            "
          >
            <MessageCircle
              className="h-6 w-6 sm:h-7 sm:w-7"
              strokeWidth={1.8}
            />

            <span
              className="
                absolute right-2 top-2
                h-2.5 w-2.5 rounded-full
                bg-[#D4AF37]
                ring-2 ring-[#0F4C3A]
              "
              aria-hidden="true"
            />
          </button>

        </div>
      )}

      {/* ==============================================
          CHAT WINDOW
      ============================================== */}

      {open && (
        <section
          aria-label="BDI virtual assistant"
          role="region"
          className="
            fixed z-50
            flex min-h-0 flex-col
            overflow-hidden
            rounded-xl
            border border-[#0F4C3A]/20
            bg-[#f7f5ef]
            shadow-2xl
          "
          style={{
            width: "min(420px, 92vw)",
            height: `${panelHeight}px`,
            right:
              "max(12px, env(safe-area-inset-right, 0px))",
            bottom:
              `calc(${panelBottom}px + env(safe-area-inset-bottom, 0px))`,
          }}
        >

          {/* ==========================================
              CHAT HEADER
          ========================================== */}

          <header
            className="
              flex shrink-0 items-center
              justify-between gap-2
              bg-[#092e22]
              px-3 py-3 text-white
              sm:px-4
            "
          >

            <div
              className="
                flex min-w-0 items-center gap-2.5
              "
            >
              <div
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-white/15
                  bg-white/10
                "
              >
                <MessageCircle
                  size={18}
                  className="text-[#F3E5AB]"
                />
              </div>

              <div className="min-w-0">
                <h2
                  className="
                    truncate text-sm font-semibold
                  "
                >
                  BDI Assistant
                </h2>

                <p
                  className="
                    truncate text-[11px]
                    text-white/60
                  "
                >
                  Virtual information assistant
                </p>
              </div>
            </div>

            {/* Chat controls */}

            <div
              className="
                flex shrink-0 items-center gap-0.5
              "
            >

              <button
                type="button"
                onClick={resetChat}
                title="Start a new conversation"
                aria-label="Reset conversation"
                className="
                  flex h-8 w-8 items-center
                  justify-center rounded-md
                  text-white/80
                  transition-colors
                  hover:bg-white/15 hover:text-white
                "
              >
                <RotateCcw size={15} />
              </button>

              <button
                type="button"
                onClick={minimiseChat}
                title="Minimise chat"
                aria-label="Minimise chat"
                className="
                  flex h-8 w-8 items-center
                  justify-center rounded-md
                  text-white/80
                  transition-colors
                  hover:bg-white/15 hover:text-white
                "
              >
                <Minus size={18} />
              </button>

              <button
                type="button"
                onClick={dismissChat}
                title="Dismiss assistant for this session"
                aria-label="Dismiss assistant"
                className="
                  flex h-8 w-8 items-center
                  justify-center rounded-md
                  text-white/80
                  transition-colors
                  hover:bg-red-700 hover:text-white
                "
              >
                <X size={18} />
              </button>

            </div>
          </header>

          {/* ==========================================
              MESSAGE SCROLL AREA
          ========================================== */}

          <div
            ref={scrollRef}
            onScroll={handleMessageScroll}
            role="log"
            aria-label="Chat conversation"
            aria-live="polite"
            aria-relevant="additions"
            className="
              relative flex-1 min-h-0
              overflow-y-auto
              overflow-x-hidden
              overscroll-contain
              px-3 py-4
              sm:px-4
            "
            style={{
              scrollbarWidth: "thin",
              scrollbarColor:
                "#c5cec3 transparent",
              WebkitOverflowScrolling: "touch",
            }}
          >

            <div className="space-y-4">

              {messages.map((message) => (
                <div
                  key={message.id}
                  data-message-id={message.id}
                  className={`
                    flex items-start gap-2
                    ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }
                  `}
                >

                  {/* Assistant avatar */}

                  {message.role === "bot" && (
                    <div
                      className="
                        mt-0.5 flex h-7 w-7
                        shrink-0 items-center
                        justify-center rounded-full
                        bg-[#0F4C3A] text-white
                      "
                    >
                      <MessageCircle size={13} />
                    </div>
                  )}

                  {/* Individual message */}

                  <div
                    className={`
                      min-w-0
                      max-w-[88%]
                      rounded-lg px-3 py-3
                      text-sm leading-relaxed
                      ${
                        message.role === "user"
                          ? "rounded-tr-sm bg-[#0F4C3A] text-white"
                          : "rounded-tl-sm border border-gray-200 bg-[#fffdf8] text-[#26382e]"
                      }
                    `}
                  >

                    <p
                      className="
                        whitespace-pre-wrap
                        break-words
                        [overflow-wrap:anywhere]
                      "
                    >
                      {message.text}
                    </p>

                    {/* Response links */}

                    {message.links &&
                      message.links.length > 0 && (
                        <div
                          className="
                            mt-3 space-y-1.5
                          "
                        >
                          {message.links.map(
                            (link, index) => (
                              <MessageLink
                                key={`${link.href}-${index}`}
                                link={link}
                              />
                            )
                          )}
                        </div>
                      )}

                  </div>
                </div>
              ))}

              {/* ======================================
                  QUICK QUESTIONS
              ====================================== */}

              {showQuickQuestions && (
                <div
                  className="
                    ml-9 grid grid-cols-2
                    gap-1.5
                  "
                >
                  {quickQuestions.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() =>
                          void sendMessage(
                            item.question
                          )
                        }
                        className="
                          flex min-w-0
                          items-center gap-2
                          rounded-md
                          border border-[#0F4C3A]/20
                          bg-white px-2.5 py-3
                          text-left text-xs
                          font-medium text-[#0F4C3A]
                          transition-colors
                          hover:border-[#0F4C3A]
                          hover:bg-[#eaf1eb]
                        "
                      >
                        <Icon
                          size={14}
                          className="shrink-0"
                        />

                        <span className="break-words">
                          {item.label}
                        </span>

                      </button>
                    );
                  })}
                </div>
              )}

              {/* ======================================
                  LOADING / TYPING INDICATOR
              ====================================== */}

              {loading && (
                <div
                  role="status"
                  className="
                    flex items-start gap-2
                  "
                >
                  <div
                    className="
                      flex h-7 w-7 shrink-0
                      items-center justify-center
                      rounded-full
                      bg-[#0F4C3A] text-white
                    "
                  >
                    <MessageCircle size={13} />
                  </div>

                  <div
                    className="
                      rounded-lg rounded-tl-sm
                      border border-gray-200
                      bg-white px-3 py-3
                    "
                  >
                    <div
                      className="
                        flex items-center gap-1
                      "
                      aria-hidden="true"
                    >
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="
                            h-1.5 w-1.5
                            rounded-full
                            bg-[#0F4C3A]/60
                            motion-safe:animate-bounce
                          "
                          style={{
                            animationDelay:
                              `${dot * 150}ms`,
                          }}
                        />
                      ))}

                      <span
                        className="
                          ml-2 text-[11px]
                          text-gray-500
                        "
                      >
                        Finding information...
                      </span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* ==========================================
              NEW RESPONSE NOTIFICATION
          ========================================== */}

          {unread && (
            <div
              className="
                flex shrink-0 justify-center
                border-t border-gray-200
                bg-[#f7f5ef] px-3 py-2
              "
            >
              <button
                type="button"
                onClick={goToLatest}
                className="
                  inline-flex items-center gap-2
                  rounded-full bg-[#0F4C3A]
                  px-4 py-1.5 text-[11px]
                  font-semibold text-white
                "
              >
                New response
                <ArrowDown size={13} />
              </button>
            </div>
          )}

          {/* ==========================================
              MESSAGE COMPOSER
          ========================================== */}

          <div
            className="
              shrink-0
              border-t border-gray-200
              bg-[#fffdf8]
              px-3 pt-3 pb-2
            "
          >

            <form
              onSubmit={handleSubmit}
              className="
                flex items-center gap-2
              "
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={1000}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                placeholder="Ask BDI a question..."
                aria-label="Your message"
                autoComplete="off"
                className="
                  min-w-0 flex-1
                  rounded-md
                  border border-gray-200
                  bg-[#f7f5ef]
                  px-3 py-2.5
                  text-base text-gray-900
                  placeholder:text-gray-400
                  focus:border-[#0F4C3A]
                  focus:outline-none
                  sm:text-sm
                "
              />

              <button
                type="submit"
                disabled={
                  loading || !input.trim()
                }
                aria-label="Send message"
                className="
                  flex h-11 w-11
                  shrink-0 items-center
                  justify-center rounded-md
                  bg-[#0F4C3A] text-white
                  transition-colors
                  hover:bg-[#092e22]
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <Send size={17} />
              </button>
            </form>

            {/* Direct contact and channel */}

            <div
              className="
                mt-2 flex flex-wrap items-center
                justify-between gap-x-3 gap-y-1
                text-[10px]
              "
            >
              <a
                href={BDI_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-1
                  font-medium text-[#0F4C3A]
                  hover:underline
                "
              >
                <Headphones size={11} />
                Contact support
              </a>

              <a
                href={BDI_WHATSAPP_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-1
                  font-medium text-[#0F4C3A]
                  hover:underline
                "
              >
                <Radio size={11} />
                WhatsApp channel
              </a>

              <a
                href={`mailto:${BDI_EMAIL}`}
                className="
                  text-gray-500 hover:underline
                "
              >
                Email
              </a>

            </div>

          </div>

        </section>
      )}

    </>
  );
}