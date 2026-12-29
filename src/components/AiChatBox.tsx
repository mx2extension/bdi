"use client";

import {
  useState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  MessageCircle,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  CalendarDays,
  Briefcase,
  TrendingUp,
  Megaphone,
  Newspaper,
  Plus,
  Radio,
  Sparkles,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import {
  BDI_ASSISTANT_KNOWLEDGE,
  BDI_WHATSAPP,
  BDI_WHATSAPP_CHANNEL,
  type FAQ,
} from "@/lib/bdi-faq";

// ==========================================
// TYPES
// ==========================================

interface ChatLink {
  label: string;
  href: string;
  detail?: string;
}

type ChatTopic =
  | "events"
  | "jobs"
  | "news"
  | "investment"
  | "general";

interface ChatReply {
  text: string;
  links?: ChatLink[];
  topic?: ChatTopic;
}

interface ChatMessage extends ChatReply {
  id: number;
  role: "user" | "bot";
}

// ==========================================
// INITIAL MESSAGE AND QUICK QUESTIONS
// ==========================================

const welcomeMessage: ChatMessage = {
  id: 0,
  role: "bot",
  topic: "general",

  text:
    "Welcome to BDI! I can help you discover upcoming events, current job opportunities, investment proposals, development news, advertising services and more. What would you like to explore?",
};

const quickQuestions = [
  {
    label: "Upcoming events",
    question: "Show me upcoming events",
    icon: CalendarDays,
  },

  {
    label: "Latest jobs",
    question: "Show me the latest jobs",
    icon: Briefcase,
  },

  {
    label: "Investment",
    question: "Show investment opportunities",
    icon: TrendingUp,
  },

  {
    label: "Advertise",
    question: "How can I advertise my business?",
    icon: Megaphone,
  },

  {
    label: "Post a job",
    question: "How can I post a job?",
    icon: Plus,
  },

  {
    label: "Latest news",
    question: "Show me the latest news",
    icon: Newspaper,
  },
];

// ==========================================
// TEXT NORMALISATION
// ==========================================

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const stopWords = new Set([
  "the",
  "a",
  "an",
  "is",
  "are",
  "it",
  "in",
  "on",
  "of",
  "to",
  "for",
  "and",
  "i",
  "me",
  "my",
  "how",
  "can",
  "what",
  "do",
  "does",
  "please",
  "about",
  "you",
  "your",
  "bdi",
  "bauchi",
  "state",
]);

function meaningfulWords(value: string) {
  return normalize(value)
    .split(" ")
    .filter(
      (word) =>
        word.length > 2 &&
        !stopWords.has(word)
    );
}

// ==========================================
// INTELLIGENT FAQ MATCHING
// ==========================================

function findFAQ(input: string): FAQ | null {

  const query = normalize(input);

  const inputWords =
    meaningfulWords(input);

  let bestItem: FAQ | null = null;

  let bestScore = 0;

  for (const item of BDI_ASSISTANT_KNOWLEDGE) {

    let score = 0;

    const question =
      normalize(item.question);

    if (query === question) {
      score += 100;
    }

    for (const keyword of item.keywords) {

      const phrase = normalize(keyword);

      if (!phrase) continue;

      if (query === phrase) {

        score += 40;

      } else if (
        ` ${query} `.includes(
          ` ${phrase} `
        )
      ) {

        score +=
          phrase.split(" ").length > 1
            ? 15
            : 7;

      }

    }

    const questionWords =
      meaningfulWords(
        `${item.question} ${item.keywords.join(" ")}`
      );

    for (const word of inputWords) {

      if (questionWords.includes(word)) {
        score += 3;
      }

    }

    if (score > bestScore) {

      bestScore = score;

      bestItem = item;

    }

  }

  return bestScore >= 10
    ? bestItem
    : null;

}

function faqReply(item: FAQ): ChatReply {

  return {

    text: item.answer,

    links: item.link
      ? [
          {
            label: item.link.label,
            href: item.link.href,
          },
        ]
      : [],

    topic: "general",

  };

}

// ==========================================
// DATE HELPERS - WEST AFRICA TIME
// ==========================================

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

function addDays(
  value: string,
  days: number
) {

  const date = new Date(
    `${value}T00:00:00Z`
  );

  date.setUTCDate(
    date.getUTCDate() + days
  );

  return date.toISOString().slice(0, 10);

}

function formatDate(
  value?: string | null
) {

  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });

}

const monthNames = [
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

function getEventDateRange(
  input: string
) {

  const query = input.toLowerCase();

  const today = todayInBauchi();

  const [currentYear, currentMonth] =
    today.split("-").map(Number);

  const exactDate =
    query.match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0];

  if (exactDate) {

    const date = new Date(
      `${exactDate}T00:00:00Z`
    );

    if (
      Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) ===
        exactDate
    ) {

      return {
        start: exactDate,
        end: exactDate,
        label: formatDate(exactDate),
        href: `/events/date/${exactDate}`,
      };

    }

  }

  if (/\btomorrow\b/.test(query)) {

    const tomorrow = addDays(today, 1);

    return {
      start: tomorrow,
      end: tomorrow,
      label: "tomorrow",
      href: `/events/date/${tomorrow}`,
    };

  }

  if (/\btoday\b/.test(query)) {

    return {
      start: today,
      end: today,
      label: "today",
      href: `/events/date/${today}`,
    };

  }

  if (/\bnext week\b/.test(query)) {

    const date = new Date(
      `${today}T00:00:00Z`
    );

    const weekday = (
      date.getUTCDay() + 6
    ) % 7;

    const start = addDays(
      today,
      7 - weekday
    );

    return {
      start,
      end: addDays(start, 6),
      label: "next week",
      href: `/events?month=${start.slice(0, 7)}`,
    };

  }

  if (/\bthis week\b/.test(query)) {

    const date = new Date(
      `${today}T00:00:00Z`
    );

    const weekday = (
      date.getUTCDay() + 6
    ) % 7;

    return {
      start: today,
      end: addDays(today, 6 - weekday),
      label: "this week",
      href: `/events?month=${today.slice(0, 7)}`,
    };

  }

  let year = currentYear;

  let month = currentMonth;

  let monthSelected = false;

  if (/\bnext month\b/.test(query)) {

    monthSelected = true;

    month += 1;

    if (month > 12) {
      month = 1;
      year += 1;
    }

  } else if (/\bthis month\b/.test(query)) {

    monthSelected = true;

  } else {

    const namedMonth =
      monthNames.findIndex((name) =>
        new RegExp(`\\b${name}\\b`).test(query)
      );

    if (namedMonth >= 0) {

      monthSelected = true;

      month = namedMonth + 1;

      const explicitYear =
        query.match(/\b20\d{2}\b/)?.[0];

      if (explicitYear) {

        year = Number(explicitYear);

      } else if (month < currentMonth) {

        year += 1;

      }

    }

  }

  if (monthSelected) {

    const monthKey =
      `${year}-${String(month).padStart(2, "0")}`;

    const lastDay = new Date(
      Date.UTC(year, month, 0)
    ).getUTCDate();

    return {

      start: `${monthKey}-01`,

      end:
        `${monthKey}-${String(lastDay).padStart(2, "0")}`,

      label:
        `${monthNames[month - 1][0].toUpperCase()}${monthNames[month - 1].slice(1)} ${year}`,

      href: `/events?month=${monthKey}`,

    };

  }

  return {
    start: today,
    end: addDays(today, 90),
    label: "the next 90 days",
    href: "/events",
  };

}

// ==========================================
// PUBLIC LIVE EVENTS
// ==========================================

async function getLiveEvents(
  input: string
): Promise<ChatReply> {

  const supabase = createClient();

  const range = getEventDateRange(input);

  const query = normalize(input);

  let request = supabase
    .from("events")
    .select(
      "id,title,category,location,venue,start_date,end_date"
    )
    .eq("review_status", "approved")
    .eq("event_status", "scheduled")
    .lte("start_date", range.end)
    .gte("end_date", range.start);

  if (
    /\b(football|sport|sports|match|matches)\b/.test(
      query
    )
  ) {

    request = request.ilike(
      "category",
      "%Sport%"
    );

  } else if (
    /\b(culture|cultural|festival|festivals)\b/.test(
      query
    )
  ) {

    request = request.ilike(
      "category",
      "%Culture%"
    );

  } else if (
    /\b(education|training|workshop|workshops)\b/.test(
      query
    )
  ) {

    request = request.ilike(
      "category",
      "%Education%"
    );

  }

  const { data, error } = await request
    .order("start_date", {
      ascending: true,
    })
    .limit(5);

  if (error) {

    return {
      text:
        "I couldn't retrieve the current events right now. Please visit the events calendar for the latest published listings.",

      links: [
        {
          label: "Open the events calendar",
          href: range.href,
        },
      ],

      topic: "events",
    };

  }

  if (!data?.length) {

    return {

      text:
        `No matching published events were found for ${range.label}. You can explore another date or submit an event for review.`,

      links: [
        {
          label: "Browse the events calendar",
          href: range.href,
        },
        {
          label: "Submit an event",
          href: "/events/submit",
        },
      ],

      topic: "events",

    };

  }

  return {

    text:
      `Here are ${data.length} published events found for ${range.label}. Select an event to see its full information.`,

    links: [

      ...data.map((event) => ({

        label: event.title,

        href:
          `/events/${encodeURIComponent(event.id)}`,

        detail: [
          formatDate(event.start_date),

          event.venue ||
            event.location ||
            "Bauchi State",
        ]
          .filter(Boolean)
          .join(" · "),

      })),

      {
        label: "View the full calendar",
        href: range.href,
      },

    ],

    topic: "events",

  };

}

// ==========================================
// PUBLIC LIVE JOB OPPORTUNITIES
// ==========================================

async function getLiveJobs(
  input: string
): Promise<ChatReply> {

  const supabase = createClient();

  const query = normalize(input);

  let request = supabase
    .from("careers")
    .select(
      "id,title,location,type,application_deadline"
    )
    .eq("review_status", "approved")
    .eq("is_published", true);

  if (/\babuja\b/.test(query)) {

    request = request.ilike(
      "location",
      "%Abuja%"
    );

  } else if (/\blagos\b/.test(query)) {

    request = request.ilike(
      "location",
      "%Lagos%"
    );

  } else if (
    /\b(in bauchi|bauchi jobs|bauchi vacancies)\b/.test(
      query
    )
  ) {

    request = request.ilike(
      "location",
      "%Bauchi%"
    );

  }

  const jobKeywords = [
    "teach",
    "account",
    "nurse",
    "developer",
    "driver",
    "engineer",
    "intern",
    "marketing",
    "sales",
    "manager",
    "security",
  ];

  const jobKeyword = jobKeywords.find(
    (keyword) => query.includes(keyword)
  );

  if (jobKeyword) {

    request = request.ilike(
      "title",
      `%${jobKeyword}%`
    );

  }

  const now = new Date().toISOString();

  const { data, error } = await request

    .or(
      `application_deadline.is.null,application_deadline.gt.${now}`
    )

    .order("created_at", {
      ascending: false,
    })

    .limit(5);

  if (error) {

    return {

      text:
        "I couldn't retrieve the current vacancies right now. Please visit our careers page for the latest opportunities.",

      links: [
        {
          label: "Browse current vacancies",
          href: "/careers",
        },
      ],

      topic: "jobs",

    };

  }

  if (!data?.length) {

    return {

      text:
        "No matching active vacancies were found on BDI for this search. Check the careers page regularly for new opportunities.",

      links: [
        {
          label: "Visit careers",
          href: "/careers",
        },
      ],

      topic: "jobs",

    };

  }

  return {

    text:
      "Here are some current published vacancies. Open each opportunity to review the employer's application instructions.",

    links: [

      ...data.map((job) => ({

        label: job.title,

        href:
          `/careers/${encodeURIComponent(job.id)}`,

        detail: [

          job.location,

          job.type,

          job.application_deadline
            ? `Deadline: ${formatDate(
                job.application_deadline
              )}`
            : null,

        ]
          .filter(Boolean)
          .join(" · "),

      })),

      {
        label: "View all careers and opportunities",
        href: "/careers",
      },

    ],

    topic: "jobs",

  };

}

// ==========================================
// PUBLIC LIVE NEWS
// ==========================================

async function getLiveNews(): Promise<ChatReply> {

  const supabase = createClient();

  const { data, error } = await supabase

    .from("news")

    .select(
      "slug,title,published_at"
    )

    .eq("is_published", true)

    .order("published_at", {
      ascending: false,
      nullsFirst: false,
    })

    .limit(5);

  if (error || !data?.length) {

    return {

      text:
        "Visit our media centre for the latest available development news and institutional updates.",

      links: [
        {
          label: "Visit the media centre",
          href: "/media/news",
        },
      ],

      topic: "news",

    };

  }

  return {

    text:
      "Here are the latest published news articles and updates from BDI.",

    links: [

      ...data
        .filter((article) => Boolean(article.slug))
        .map((article) => ({

          label: article.title,

          href:
            `/media/news/${encodeURIComponent(article.slug)}`,

          detail: formatDate(
            article.published_at
          ),

        })),

      {
        label: "View all news",
        href: "/media/news",
      },

    ],

    topic: "news",

  };

}

// ==========================================
// PUBLIC INVESTMENT OPPORTUNITIES
// ==========================================

async function getLiveInvestments(): Promise<ChatReply> {

  const supabase = createClient();

  const { data, error } = await supabase

    .from("investment_opportunities")

    .select(
      "id,title,category,location"
    )

    .eq("is_published", true)

    .order("sort_order", {
      ascending: true,
    })

    .limit(5);

  if (error || !data?.length) {

    return {

      text:
        "Visit our Investment Map to explore published proposals and identified areas of economic interest.",

      links: [
        {
          label: "Explore the Investment Map",
          href: "/investment-map",
        },
      ],

      topic: "investment",

    };

  }

  return {

    text:
      "Here are some published investment proposals and identified opportunities. These are research and development concepts, not guarantees of commercial viability or financial returns.",

    links: [

      ...data.map((item) => ({

        label: item.title,

        href:
          `/investment-map/${encodeURIComponent(item.id)}`,

        detail: [
          item.category,
          item.location,
        ]
          .filter(Boolean)
          .join(" · "),

      })),

      {
        label: "Explore all investment proposals",
        href: "/investment-map",
      },

    ],

    topic: "investment",

  };

}

// ==========================================
// MAIN RESPONSE ENGINE
// ==========================================

async function getBotResponse(
  input: string,
  previousTopic: ChatTopic
): Promise<ChatReply> {

  const query = normalize(input);

  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening|sannu|assalamu alaikum)$/.test(
      query
    )
  ) {

    return {

      text:
        "Hello! Welcome to BDI. Would you like to explore upcoming events, job opportunities, investment information or another service?",

      links: [
        {
          label: "Upcoming events",
          href: "/events",
        },
        {
          label: "Careers and opportunities",
          href: "/careers",
        },
      ],

      topic: "general",

    };

  }

  if (
    /^(thank you|thanks|thank you very much)$/.test(
      query
    )
  ) {

    return {

      text:
        "You're welcome. Feel free to ask another question whenever you need assistance.",

      topic: previousTopic,

    };

  }

  // Never request confidential management details.

  if (
    /\b(lost code|forgot code|recover code|management code)\b/.test(
      query
    )
  ) {

    return {

      text:
        "If you need help recovering a vacancy management code, contact our official WhatsApp support. Please do not enter your secret code, password or confidential information into this chat.",

      links: [

        {
          label: "Request WhatsApp assistance",
          href: BDI_WHATSAPP,
        },

        {
          label: "Manage a vacancy",
          href: "/careers/manage-job",
        },

      ],

      topic: "jobs",

    };

  }

  const matchedFAQ = findFAQ(input);

  // Prioritise user instructions and administrative HOW-TO questions.

  if (

    matchedFAQ &&

    /\b(submit|upload|publish|post|approve|approval|manage|edit|remove|delete|close|recover|mandatory|advertise|sponsor|share|contact|partner|download|apply)\b/.test(
      query
    )

  ) {

    return faqReply(matchedFAQ);

  }

  // Inclusion questions are answered without
  // guessing disability inclusion database fields.

  if (
    matchedFAQ &&
    /\b(disability|disabilities|inclusive|inclusion|special needs)\b/.test(
      query
    )
  ) {

    return faqReply(matchedFAQ);

  }

  // WhatsApp channel.

  if (
    /\b(whatsapp channel|join channel|follow channel)\b/.test(
      query
    )
  ) {

    return {

      text:
        "Follow the official BDI WhatsApp channel for available updates on events, jobs and development opportunities.",

      links: [
        {
          label: "Follow our WhatsApp channel",
          href: BDI_WHATSAPP_CHANNEL,
        },
      ],

      topic: "general",

    };

  }

  // Live event search and contextual date follow-ups.

  const eventIntent =
    /\b(event|events|calendar|football|matches|festival|festivals|conference|conferences|workshop|workshops)\b/.test(
      query
    );

  const dateFollowUp =
    previousTopic === "events" &&
    (
      /\b(today|tomorrow|next month|this month|next week|this week)\b/.test(
        query
      ) ||

      monthNames.some(
        (month) =>
          new RegExp(
            `\\b${month}\\b`
          ).test(query)
      ) ||

      /\d{4}-\d{2}-\d{2}/.test(input)
    );

  if (
    dateFollowUp ||
    (
      eventIntent &&
      !/\b(cancel|postpone|fee|how to submit)\b/.test(
        query
      )
    )
  ) {

    return getLiveEvents(input);

  }

  // Live job search.

  if (
    /\b(job|jobs|vacancy|vacancies|careers|internship|internships)\b/.test(
      query
    )
  ) {

    return getLiveJobs(input);

  }

  // Live news.

  if (
    /\b(news|latest articles|recent articles|latest updates)\b/.test(
      query
    )
  ) {

    return getLiveNews();

  }

  // Live investment opportunities.

  if (
    /\b(investment opportunities|investment proposals|investment map)\b/.test(
      query
    )
  ) {

    return getLiveInvestments();

  }

  // General information.

  if (matchedFAQ) {

    return faqReply(matchedFAQ);

  }

  // Honest fallback instead of inventing answers.

  return {

    text:
      "I don't have a reliable answer to that question yet. I can assist with BDI services, Bauchi State information, upcoming events, jobs, published research and partnerships. You can also contact our team directly.",

    links: [

      {
        label: "Contact BDI on WhatsApp",
        href: BDI_WHATSAPP,
      },

      {
        label: "Frequently asked questions",
        href: "/faqs",
      },

    ],

    topic: "general",

  };

}

// ==========================================
// CHAT RESPONSE LINKS
// ==========================================

function ChatMessageLinks({
  links,
  onNavigate,
}: {
  links: ChatLink[];
  onNavigate: () => void;
}) {

  return (

    <div className="mt-3 space-y-2 border-t border-gray-200 pt-3">

      {links.map((link, index) => {

        const external =
          /^https?:\/\//i.test(link.href);

        const content = (

          <>

            <div className="min-w-0 flex-1">

              <p className="break-words text-xs font-semibold leading-relaxed text-primary">

                {link.label}

              </p>

              {link.detail && (

                <p className="mt-1 text-[11px] leading-relaxed text-gray-500">

                  {link.detail}

                </p>

              )}

            </div>

            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-primary" />

          </>

        );

        const className =
          "flex items-start gap-2 border border-gray-200 bg-[#f7f5ef] p-2.5 transition-colors hover:border-primary hover:bg-[#eaf0e8]";

        return external ? (

          <a
            key={`${link.href}-${index}`}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >

            {content}

          </a>

        ) : (

          <Link
            key={`${link.href}-${index}`}
            href={link.href}
            onClick={onNavigate}
            className={className}
          >

            {content}

          </Link>

        );

      })}

    </div>

  );

}

// ==========================================
// MAIN FLOATING CHAT ASSISTANT
// ==========================================

export default function AiChatBox() {

  const [isOpen, setIsOpen] =
    useState(false);

  const [messages, setMessages] =
    useState<ChatMessage[]>([
      welcomeMessage,
    ]);

  const [input, setInput] =
    useState("");

  const [isTyping, setIsTyping] =
    useState(false);

  const topicRef =
    useRef<ChatTopic>("general");

  const messageIdRef =
    useRef(1);

  const requestIdRef =
    useRef(0);

  const busyRef =
    useRef(false);

  const messagesEndRef =
    useRef<HTMLDivElement>(null);

  const inputRef =
    useRef<HTMLInputElement>(null);

  useEffect(() => {

    if (isOpen) {

      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });

    }

  }, [messages, isTyping, isOpen]);

  // ========================================
  // SEND MESSAGE
  // ========================================

  async function handleSend(
    text: string
  ) {

    const value = text.trim().slice(0, 500);

    if (!value || busyRef.current) {
      return;
    }

    busyRef.current = true;

    const requestId =
      ++requestIdRef.current;

    setMessages((previous) => [

      ...previous,

      {
        id: messageIdRef.current++,
        role: "user",
        text: value,
      },

    ]);

    setInput("");

    setIsTyping(true);

    try {

      const reply = await getBotResponse(
        value,
        topicRef.current
      );

      if (
        requestId !== requestIdRef.current
      ) {
        return;
      }

      topicRef.current =
        reply.topic || "general";

      setMessages((previous) => [

        ...previous,

        {
          id: messageIdRef.current++,
          role: "bot",
          ...reply,
        },

      ]);

    } catch {

      if (
        requestId !== requestIdRef.current
      ) {
        return;
      }

      setMessages((previous) => [

        ...previous,

        {
          id: messageIdRef.current++,

          role: "bot",

          text:
            "Something went wrong while retrieving that information. Please try again or contact our team directly.",

          links: [
            {
              label: "Contact BDI",
              href: BDI_WHATSAPP,
            },
          ],
        },

      ]);

    } finally {

      if (
        requestId === requestIdRef.current
      ) {

        busyRef.current = false;

        setIsTyping(false);

      }

    }

  }

  // ========================================
  // RESET CHAT
  // ========================================

  function resetChat() {

    requestIdRef.current += 1;

    busyRef.current = false;

    topicRef.current = "general";

    setMessages([welcomeMessage]);

    setInput("");

    setIsTyping(false);

  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    void handleSend(input);

  }

  return (

    <>

      {/* FLOATING CHAT BUTTON */}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen
            ? "Close BDI Assistant"
            : "Open BDI Assistant"
        }
        aria-expanded={isOpen}
        aria-controls={
          isOpen
            ? "bdi-chat-assistant"
            : undefined
        }
        className={`
          fixed bottom-5 right-4 z-[9999]
          flex h-14 w-14 items-center
          justify-center rounded-full
          text-white shadow-xl
          transition-all
          hover:scale-105
          sm:bottom-6 sm:right-6
          sm:h-16 sm:w-16

          ${
            isOpen
              ? "bg-primary-dark"
              : "bg-primary hover:bg-primary-dark"
          }
        `}
      >

        {isOpen ? (

          <X className="h-6 w-6" />

        ) : (

          <>

            <MessageCircle
              className="h-7 w-7"
              strokeWidth={1.7}
            />

            <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-accent" />

          </>

        )}

      </button>

      {/* CHAT WINDOW */}

      {isOpen && (

        <section
          id="bdi-chat-assistant"
          role="region"
          aria-label="BDI Website Assistant"
          className="
            fixed bottom-22 right-3
            z-[9999] flex
            w-[calc(100vw-1.5rem)]
            max-w-[390px]
            flex-col overflow-hidden
            rounded-xl border border-gray-200
            bg-[#F7F5EF] shadow-2xl
            sm:bottom-26 sm:right-6
          "
          style={{
            height:
              "min(560px, calc(100dvh - 115px))",
          }}
        >

          {/* HEADER */}

          <header className="flex shrink-0 items-center gap-3 bg-primary-dark px-4 py-4 text-white">

            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white/10">

              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1781946164/file_00000000917071f492d4f57a5487aa02_btpy4b.png"
                alt="BDI"
                fill
                unoptimized
                sizes="36px"
                className="object-cover"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h2 className="text-sm font-semibold">

                BDI Assistant

              </h2>

              <p className="mt-1 text-[11px] text-white/65">

                Automated website assistant

              </p>

            </div>

            <button
              type="button"
              onClick={resetChat}
              title="Start a new conversation"
              aria-label="Reset conversation"
              className="flex h-8 w-8 items-center justify-center rounded hover:bg-white/10"
            >

              <RotateCcw className="h-4 w-4" />

            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="flex h-8 w-8 items-center justify-center rounded hover:bg-white/10"
            >

              <X className="h-5 w-5" />

            </button>

          </header>

          {/* CHAT MESSAGES */}

          <div
            role="log"
            aria-live="polite"
            className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4"
          >

            {messages.map((message) => (

              <div
                key={message.id}
                className={`flex items-start gap-2 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {message.role === "bot" && (

                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">

                    <Sparkles className="h-3.5 w-3.5" />

                  </div>

                )}

                <div
                  className={`
                    max-w-[85%] break-words
                    rounded-xl px-3 py-3
                    text-sm leading-relaxed

                    ${
                      message.role === "user"

                        ? "rounded-br-none bg-primary text-white"

                        : "rounded-bl-none border border-gray-200 bg-white text-gray-700"
                    }
                  `}
                >

                  <p className="whitespace-pre-line">

                    {message.text}

                  </p>

                  {message.links &&
                    message.links.length > 0 && (

                    <ChatMessageLinks
                      links={message.links}
                      onNavigate={() =>
                        setIsOpen(false)
                      }
                    />

                  )}

                </div>

              </div>

            ))}

            {/* QUICK QUESTION MENU */}

            {messages.length === 1 && (

              <div className="grid grid-cols-2 gap-2 pl-1">

                {quickQuestions.map((item) => {
                  const Icon = item.icon;

                  return (

                    <button
                      key={item.label}
                      type="button"
                      onClick={() =>
                        void handleSend(item.question)
                      }
                      className="flex items-center gap-2 border border-gray-200 bg-[#fdfbf6] p-3 text-left text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-[#eaf0e8]"
                    >

                      <Icon className="h-4 w-4 shrink-0" />

                      {item.label}

                    </button>

                  );

                })}

              </div>

            )}

            {/* ACTUAL LOADING STATE */}

            {isTyping && (

              <div className="flex items-start gap-2">

                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">

                  <Sparkles className="h-3.5 w-3.5" />

                </div>

                <div className="flex items-center gap-1.5 border border-gray-200 bg-white px-4 py-3">

                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40" />

                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40"
                    style={{
                      animationDelay: "150ms",
                    }}
                  />

                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/40"
                    style={{
                      animationDelay: "300ms",
                    }}
                  />

                  <span className="sr-only">
                    Retrieving information
                  </span>

                </div>

              </div>

            )}

            <div ref={messagesEndRef} />

          </div>

          {/* CONTACT SHORTCUTS */}

          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-gray-200 bg-[#eaf0e8] px-3 py-2.5">

            <a
              href={BDI_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline"
            >

              <MessageCircle className="h-3.5 w-3.5" />

              Contact BDI

            </a>

            <a
              href={BDI_WHATSAPP_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:underline"
            >

              <Radio className="h-3.5 w-3.5" />

              WhatsApp channel

            </a>

          </div>

          {/* MESSAGE INPUT */}

          <div className="shrink-0 border-t border-gray-200 bg-white p-3">

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2"
            >

              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={500}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                placeholder="Ask me a question..."
                aria-label="Message BDI Assistant"
                autoComplete="off"
                className="
                  min-w-0 flex-1
                  rounded-lg border
                  border-gray-200
                  bg-[#f7f5ef] px-3 py-3
                  text-base focus:border-primary
                  focus:outline-none
                  sm:text-sm
                "
              />

              <button
                type="submit"
                disabled={
                  !input.trim() || isTyping
                }
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
              >

                <Send className="h-4 w-4" />

              </button>

            </form>

            <p className="mt-2 text-center text-[10px] leading-relaxed text-gray-500">

              Automated assistance. Do not share passwords
              or private access codes.

            </p>

          </div>

        </section>

      )}

    </>

  );
}