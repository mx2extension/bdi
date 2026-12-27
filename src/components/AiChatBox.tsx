"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  X,
  Minus,
  MessageCircle,
  Sparkles,
  Send,
} from "lucide-react";

// ======================================================
// WEBSITE LINKS
// ======================================================

const siteLinks: Record<string, string> = {
  home: "/",
  investments: "/investments",
  investmentMap: "/investment-map",
  projects: "/projects",
  mostRecent: "/media/news",
  firm: "/firm/history",
  firmTeam: "/firm/team",
  aboutBdi: "/about/bdi",
  aboutBsg: "/about/bsg",
  mediaGallery: "/media/gallery",
  careers: "/careers",
  postJob: "/careers/post-job",
  manageJob: "/careers/manage-job",
  innovation: "/innovation",
  contact: "/contact",
  faqs: "/faqs",
  privacy: "/privacy-policy",
  terms: "/terms-of-use",
  impact: "/impact",
};

const DISMISS_KEY = "bdi_assistant_dismissed";

// ======================================================
// TYPES
// ======================================================

type ChatMessage = {
  id: number;
  role: "user" | "bot";
  text: string;
  link?: {
    href: string;
    label: string;
  };
};

type KnowledgeItem = {
  keywords: string[];
  text: string;
  vision?: string;
  mission?: string;
  link: string;
};

// ======================================================
// WEBSITE KNOWLEDGE BASE
// ======================================================

const knowledgeBase: KnowledgeItem[] = [
  {
    keywords: [
      "bdi",
      "initiative",
      "mandate",
      "mission",
      "vision",
      "mx2",
      "about bdi",
      "who we are",
      "what is bdi",
      "future",
      "prosperous",
    ],
    text:
      "The Bauchi State Development Initiative (BDI) is a long-term development initiative focused on unlocking the economic, social, technological and human potential of Bauchi State. BDI seeks to position Bauchi as a globally recognised destination for investment, innovation, entrepreneurship, education and sustainable development.",
    vision:
      "To build a globally recognised Bauchi State that attracts investment, creates opportunities, empowers people and serves as a leading example of sustainable development in Africa.",
    mission:
      "To promote the long-term development of Bauchi State by connecting people, businesses, investors, innovators, public institutions, development partners and communities.",
    link: "aboutBdi",
  },

  {
    keywords: [
      "7-phase",
      "framework",
      "model",
      "strategic",
      "phases",
      "development model",
      "plan",
      "approach",
    ],
    text:
      "BDI operates on a strategically phased Development Model covering Land Mapping and Digital Structuring, Legal Alignment and Governance, Controlled Public Awareness, Early Mover Sector Activation, Infrastructure and Migration, Investor Adoption and a Continuous Development Flywheel.",
    link: "aboutBdi",
  },

  {
    keywords: [
      "land",
      "zoning",
      "mapping",
      "survey",
      "classified",
      "parcel",
    ],
    text:
      "The Strategic Land Zoning and Sector Mapping Platform is intended to support organised land classification, strategic planning and future-ready development across Bauchi State.",
    link: "aboutBdi",
  },

  {
    keywords: [
      "building",
      "sectors",
      "focus",
      "medical",
      "healthcare",
      "research",
      "african medicine",
      "security",
      "technology",
      "industries",
      "factories",
      "infrastructure",
      "roads",
      "tourism",
      "hospitality",
      "revenue",
      "media",
      "ngo",
      "commerce",
    ],
    text:
      "BDI's strategic development focus includes healthcare, research, security, technology, industrial development, infrastructure, tourism, revenue generation, communications, development partnerships and commerce.",
    link: "investments",
  },

  {
    keywords: [
      "government",
      "government agency",
      "goals",
      "align",
      "collaboration",
      "alongside",
    ],
    text:
      "BDI is an independent development initiative that seeks to complement the broader economic and social development aspirations of Bauchi State through collaboration with public institutions, businesses, communities and development organisations.",
    link: "aboutBdi",
  },

  {
    keywords: [
      "investment",
      "invest",
      "promotion",
      "investors",
      "agriculture",
      "energy",
      "tourism",
      "healthcare",
      "ict",
      "mining",
      "manufacturing",
      "education",
    ],
    text:
      "BDI promotes awareness of potential investment opportunities across agriculture, solid minerals, tourism, technology, energy, infrastructure, manufacturing, healthcare, education and commerce. Visitors can explore the website and contact BDI to discuss identified opportunities.",
    link: "investments",
  },

  {
    keywords: [
      "investment map",
      "proposal",
      "proposals",
      "research",
      "download",
      "pdf",
      "framework document",
      "investment document",
    ],
    text:
      "The BDI Investment Map contains identified investment opportunities, research and proposed development frameworks. Publications are available for reading directly on the website. Visitors interested in additional information or supporting documents can contact BDI.",
    link: "investmentMap",
  },

  {
    keywords: [
      "innovation",
      "technology",
      "findone",
      "campus",
      "findonecampus",
      "digital",
      "platform",
      "scholarships",
      "talent",
    ],
    text:
      "BDI recognises technology as an important component of modern development. FindOneCampus supports digital economic participation by connecting individuals, service providers, businesses and customers with opportunities.",
    link: "innovation",
  },

  {
    keywords: [
      "commerce",
      "entrepreneurship",
      "marketplace",
      "buy",
      "sell",
      "digital economy",
      "small business",
    ],
    text:
      "BDI supports entrepreneurship and local commerce by encouraging digital participation, market access, enterprise development and collaboration between businesses and communities.",
    link: "aboutBdi",
  },

  {
    keywords: [
      "social",
      "impact",
      "community",
      "eli7",
      "extend love",
      "foundation",
      "humanitarian",
      "vulnerable",
      "women",
      "girls",
      "empowerment",
      "disability",
      "persons with disabilities",
      "inclusion",
    ],
    text:
      "Through collaboration with ELI7 Foundation and FindOneCampus, BDI seeks to advance humanitarian development, women and girls' empowerment, disability inclusion, skills development and access to meaningful economic opportunities. Our shared objective is to build an inclusive economy where no one is left behind.",
    link: "impact",
  },

  {
    keywords: [
      "ecosystem",
      "mx2",
      "extension",
      "partnership",
      "partners",
      "partner",
      "collaborate",
    ],
    text:
      "BDI welcomes collaboration with local and international businesses, public institutions, humanitarian organisations, research institutions and development partners interested in sustainable economic and social development.",
    link: "contact",
  },

  {
    keywords: [
      "commitment",
      "promise",
      "goal",
      "purpose",
      "future",
      "generations",
    ],
    text:
      "BDI is committed to creating lasting impact through systems, partnerships, platforms and opportunities intended to serve future generations and advance sustainable development.",
    link: "aboutBdi",
  },

  // CAREERS

  {
    keywords: [
      "careers",
      "career",
      "jobs",
      "job",
      "vacancy",
      "vacancies",
      "employment",
      "apply",
      "internship",
      "recruitment",
    ],
    text:
      "The BDI careers platform features employment opportunities from BDI and external employers across Bauchi State, Nigeria and beyond. Open an opportunity and follow the application instructions provided by the employer.",
    link: "careers",
  },

  {
    keywords: [
      "post a job",
      "post job",
      "post a vacancy",
      "submit vacancy",
      "submit job",
      "employer",
      "advertise a job",
      "add vacancy",
      "publish vacancy",
    ],
    text:
      "Employers and organisations can submit vacancies through the Post a Vacancy page without creating an account. Each submitted opportunity is reviewed by BDI before publication. Employers receive credentials to manage their vacancy.",
    link: "postJob",
  },

  {
    keywords: [
      "manage vacancy",
      "manage job",
      "edit vacancy",
      "update vacancy",
      "delete vacancy",
      "close vacancy",
      "management code",
      "lost code",
      "reference code",
      "recover code",
    ],
    text:
      "Employers can manage their submitted opportunities using their vacancy reference and management access code. Updates may require administrative review. Once recruitment is completed, employers can close the opportunity. If your credentials are lost, contact BDI for assistance.",
    link: "manageJob",
  },

  {
    keywords: [
      "inclusive job",
      "inclusive employment",
      "disability badge",
      "inclusive vacancy",
      "special needs",
      "accessible job",
      "disability inclusion",
      "accommodations",
    ],
    text:
      "Employers can voluntarily identify employment opportunities that welcome persons with disabilities and describe available accessibility support. The inclusion badge helps job seekers identify these opportunities. Applicants should confirm their individual accessibility requirements with the employer.",
    link: "careers",
  },

  // ADVERTISING

  {
    keywords: [
      "advertise",
      "advertising",
      "advertisement",
      "advert",
      "campaign",
      "sponsorship",
      "promotion",
      "banner",
      "advertising cost",
      "advertising placement",
    ],
    text:
      "BDI offers advertising and commercial visibility opportunities through designated placements across the homepage, news, careers and investment-related pages. Multiple approved campaigns may rotate within the same placement. Advertising fees, schedules and other commercial arrangements are agreed with BDI.",
    link: "contact",
  },

  // BAUCHI STATE

  {
    keywords: [
      "bauchi",
      "state",
      "where",
      "located",
      "position",
      "country",
      "nigeria",
      "africa",
      "geography",
      "coordinates",
    ],
    text:
      "Bauchi State is located in Northern Nigeria. Explore our Bauchi State profile for information about geography, economic potential, demographics and development opportunities.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "population",
      "people",
      "demographics",
      "census",
      "growth",
      "how many",
      "size",
    ],
    text:
      "The BDI website's Bauchi State profile provides population and demographic information. Population estimates change over time and should be checked against current official statistical publications when needed.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "local government",
      "lga",
      "20",
      "alkaleri",
      "local government areas",
    ],
    text:
      "Bauchi State has 20 Local Government Areas: Alkaleri, Bauchi, Bogoro, Dambam, Darazo, Dass, Gamawa, Ganjuwa, Giade, Itas/Gadau, Jama'are, Katagum, Kirfi, Misau, Ningi, Shira, Tafawa Balewa, Toro, Warji and Zaki.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "geography",
      "sudan",
      "sahel",
      "savannah",
      "vegetation",
      "landscape",
      "terrain",
      "mountainous",
    ],
    text:
      "Bauchi State features Sudan and Sahel savannah vegetation zones, diverse geographical landscapes and significant agricultural and natural resource potential.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "governance",
      "political",
      "structure",
      "senatorial",
      "assembly",
      "representatives",
      "zones",
    ],
    text:
      "Bauchi State has local government, state-level and traditional governance structures. Visit the Bauchi State profile for additional information about its administrative and political organisation.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "history",
      "created",
      "1976",
      "colonial",
      "pre-1967",
      "north eastern",
      "gombe",
      "timeline",
    ],
    text:
      "Bauchi State was officially created in 1976. Gombe State was subsequently carved out of Bauchi in 1996. You can learn more about the state's historical development through the Bauchi State profile.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "ethnic",
      "groups",
      "tribes",
      "hausa",
      "fulani",
      "gerawa",
      "sayawa",
      "jarawa",
      "bulewa",
      "kare-kare",
      "kanuri",
      "warjawa",
      "zulawa",
      "diversity",
    ],
    text:
      "Bauchi State is home to a diverse range of ethnic communities, cultures, languages and traditions. These include Hausa, Fulani, Gerawa, Sayawa, Jarawa, Bulewa and many other communities.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "emirate",
      "councils",
      "traditional",
      "rulers",
      "katagum",
      "misau",
      "jama'are",
      "ningi",
      "dass",
    ],
    text:
      "Traditional institutions play an important role in cultural preservation and community development throughout Bauchi State. Visit the Bauchi State profile for further information.",
    link: "aboutBsg",
  },

  {
    keywords: [
      "rivers",
      "dams",
      "water",
      "gongola",
      "gubi",
      "tilden",
      "maladumba",
      "natural resources",
    ],
    text:
      "Important water bodies in Bauchi State include the Gongola River, Jama'are River, Gubi Dam, Tilden Fulani Dam and Maladumba Lake.",
    link: "aboutBsg",
  },

  // WEBSITE SUPPORT

  {
    keywords: [
      "news",
      "updates",
      "latest news",
      "press",
      "media",
      "publication",
    ],
    text:
      "Visit the BDI Media Centre to read news, institutional engagement updates and development-related publications.",
    link: "mostRecent",
  },

  {
    keywords: [
      "project",
      "projects",
      "initiatives",
      "development projects",
    ],
    text:
      "The Projects and Initiatives page provides information about BDI's development-focused activities and collaborative initiatives.",
    link: "projects",
  },

  {
    keywords: [
      "privacy",
      "personal data",
      "data protection",
      "cookies",
      "information security",
    ],
    text:
      "Our Privacy Policy explains how personal information is collected, used and managed across the BDI website and its services.",
    link: "privacy",
  },

  {
    keywords: [
      "terms",
      "conditions",
      "rules",
      "terms of use",
    ],
    text:
      "The BDI Terms of Use explain the conditions governing website access, employment submissions, advertising services and investment publications.",
    link: "terms",
  },

  {
    keywords: [
      "contact",
      "email",
      "phone",
      "reach",
      "talk",
      "address",
      "whatsapp",
      "support",
    ],
    text:
      "You can reach the Bauchi State Development Initiative at info.bdi.invest@gmail.com or through the official communication channels available on our Contact page.",
    link: "contact",
  },

  {
    keywords: [
      "page",
      "link",
      "navigate",
      "find",
      "where is",
      "faq",
      "questions",
    ],
    text:
      "You can explore the BDI website through our investment pages, Investment Map, projects, news, careers, innovation, impact and contact sections. Our FAQ page provides additional information.",
    link: "faqs",
  },

];

// ======================================================
// LINK LABELS
// ======================================================

const linkLabels: Record<string, string> = {
  home: "Visit Homepage",
  aboutBdi: "Learn More About BDI",
  aboutBsg: "Explore Bauchi State",
  investments: "Explore Investment Sectors",
  investmentMap: "View Investment Map",
  innovation: "Discover Innovation",
  impact: "Explore Our Impact",
  careers: "Browse Opportunities",
  postJob: "Post a Vacancy",
  manageJob: "Manage Vacancy",
  projects: "Explore Projects",
  mostRecent: "Read News and Updates",
  privacy: "Read Privacy Policy",
  terms: "Read Terms of Use",
  faqs: "Read Frequently Asked Questions",
  contact: "Contact BDI",
};

// ======================================================
// RESPONSE GENERATOR
// ======================================================

function getBotResponse(
  input: string
): Omit<ChatMessage, "id" | "role"> {

  const q = input
    .toLowerCase()
    .trim()
    .replace(/[?!,.]/g, "");

  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)
  ) {
    return {
      text:
        "Hello! Welcome to BDI. How can I assist you today? You can ask me about investment opportunities, employment, advertising, development initiatives or our website.",
    };
  }

  const stopWords = new Set([
    "the",
    "a",
    "an",
    "is",
    "are",
    "of",
    "to",
    "in",
    "on",
    "and",
    "can",
    "i",
    "you",
    "for",
    "what",
    "how",
    "do",
    "does",
    "my",
    "me",
    "it",
  ]);

  const words = q
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 1 && !stopWords.has(word)
    );

  let bestMatch: KnowledgeItem | null = null;
  let bestScore = 0;

  for (const item of knowledgeBase) {
    let score = 0;

    for (const keyword of item.keywords) {
      const phrase = keyword.toLowerCase();

      const keywordWords = phrase.split(/\s+/);

      if (keywordWords.length > 1 && q.includes(phrase)) {
        score += 25 + keywordWords.length;
      } else if (words.includes(phrase)) {
        score += 8;
      }
    }

    for (const word of words) {
      if (
        item.text
          .toLowerCase()
          .split(/\W+/)
          .includes(word)
      ) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && bestScore >= 8) {
    let responseText = bestMatch.text;

    if (q.includes("vision") && bestMatch.vision) {
      responseText = bestMatch.vision;
    }

    if (q.includes("mission") && bestMatch.mission) {
      responseText = bestMatch.mission;
    }

    return {
      text: responseText,
      link: {
        href: siteLinks[bestMatch.link] || "/",
        label: linkLabels[bestMatch.link] || "Learn More",
      },
    };
  }

  return {
    text:
      "I can help you find information about BDI, investment opportunities, employment, advertising, humanitarian initiatives and website services. If you require more specific assistance, please contact our team.",
    link: {
      href: "/contact",
      label: "Contact BDI",
    },
  };
}

// ======================================================
// CHAT ASSISTANT COMPONENT
// ======================================================

export default function AiChatBox() {

  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "bot",
      text:
        "Hello! I'm the BDI Assistant. I can help you find information about investments, employment opportunities, advertising, humanitarian initiatives and services across our website.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesContainerRef =
    useRef<HTMLDivElement>(null);

  const responseTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextMessageId = useRef(2);

  // Check whether the visitor dismissed the assistant.

  useEffect(() => {
    try {
      const dismissed =
        sessionStorage.getItem(DISMISS_KEY);

      if (dismissed === "true") {
        setIsDismissed(true);
      }
    } catch {
      // The assistant remains functional if storage is unavailable.
    } finally {
      setIsReady(true);
    }
  }, []);

  // Scroll only within the conversation.

  useEffect(() => {
    if (isOpen && messagesContainerRef.current) {
      const container = messagesContainerRef.current;

      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isOpen, isTyping]);

  // Clear pending reply when the component unmounts.

  useEffect(() => {
    return () => {
      if (responseTimerRef.current) {
        clearTimeout(responseTimerRef.current);
      }
    };
  }, []);

  // Escape minimises the chat.

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  // Dismiss the entire assistant.

  const dismissAssistant = () => {

    setIsOpen(false);
    setIsDismissed(true);

    if (responseTimerRef.current) {
      clearTimeout(responseTimerRef.current);
      responseTimerRef.current = null;
    }

    setIsTyping(false);

    try {
      sessionStorage.setItem(
        DISMISS_KEY,
        "true"
      );
    } catch {
      // The assistant is still hidden for the current render.
    }
  };

  // Send a message.

  const handleSend = () => {

    const message = input.trim();

    if (!message || isTyping) return;

    const userMessage: ChatMessage = {
      id: nextMessageId.current++,
      role: "user",
      text: message,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");
    setIsTyping(true);

    responseTimerRef.current = setTimeout(() => {

      const response = getBotResponse(message);

      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId.current++,
          role: "bot",
          ...response,
        },
      ]);

      setIsTyping(false);
      responseTimerRef.current = null;

    }, 700);
  };

  // Do not display anything after dismissal.

  if (!isReady || isDismissed) {
    return null;
  }

  return (
    <>

      {/* ==========================================
          FLOATING CHAT BUTTON
      ========================================== */}

      <div className="fixed bottom-5 right-5 z-[9999] sm:bottom-6 sm:right-6">

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={
            isOpen
              ? "Minimise BDI Assistant"
              : "Open BDI Assistant"
          }
          aria-expanded={isOpen}
          aria-controls="bdi-assistant-window"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-colors hover:bg-primary-dark sm:h-16 sm:w-16"
        >

          {isOpen ? (
            <Minus className="h-7 w-7" />
          ) : (
            <>
              <MessageCircle className="h-7 w-7" />

              <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-accent" />
            </>
          )}

        </button>

        {/* Dismiss entire floating icon */}

        {!isOpen && (

          <button
            type="button"
            onClick={dismissAssistant}
            title="Dismiss assistant"
            aria-label="Dismiss BDI Assistant for this session"
            className="absolute -right-1 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-[#fdfbf6] text-gray-600 shadow-sm transition-colors hover:bg-gray-200 hover:text-gray-900"
          >
            <X className="h-4 w-4" />
          </button>

        )}

      </div>

      {/* ==========================================
          CHAT WINDOW
      ========================================== */}

      {isOpen && (

        <section
          id="bdi-assistant-window"
          aria-label="BDI Assistant conversation"
          className="fixed bottom-24 left-4 right-4 z-[9999] flex h-[500px] max-h-[calc(100dvh_-_7rem)] flex-col overflow-hidden rounded-xl border border-gray-200 bg-[#fdfbf6] shadow-2xl sm:left-auto sm:right-6 sm:w-[380px]"
        >

          {/* Chat Header */}

          <div className="flex shrink-0 items-center gap-3 bg-primary-dark px-4 py-4">

            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#fdfbf6]">

              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1781946164/file_00000000917071f492d4f57a5487aa02_btpy4b.png"
                alt="BDI Logo"
                fill
                unoptimized
                className="object-contain p-1"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h4 className="text-sm font-semibold text-white">
                BDI Assistant
              </h4>

              <p className="mt-1 text-xs text-white/60">
                Website information and support
              </p>

            </div>

            {/* Minimise */}

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              title="Minimise assistant"
              aria-label="Minimise assistant"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Minus className="h-5 w-5" />
            </button>

            {/* Dismiss Completely */}

            <button
              type="button"
              onClick={dismissAssistant}
              title="Dismiss assistant completely"
              aria-label="Dismiss assistant for this session"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

          </div>

          {/* Messages */}

          <div
            ref={messagesContainerRef}
            role="log"
            aria-live="polite"
            className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-[#f7f5ef] px-4 py-5"
          >

            {messages.map((message) => (

              <div
                key={message.id}
                className={`flex gap-2.5 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {message.role === "bot" && (

                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">

                    <Sparkles className="h-4 w-4 text-white" />

                  </div>

                )}

                <div
                  className={`max-w-[85%] break-words px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-xl rounded-br-none bg-primary text-white"
                      : "rounded-xl rounded-bl-none border border-gray-200 bg-[#fdfbf6] text-gray-700"
                  }`}
                >

                  <p className="whitespace-pre-wrap">
                    {message.text}
                  </p>

                  {message.link && (

                    <Link
                      href={message.link.href}
                      onClick={() => setIsOpen(false)}
                      className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                    >
                      {message.link.label} →
                    </Link>

                  )}

                </div>

              </div>

            ))}

            {/* Typing Indicator */}

            {isTyping && (

              <div
                className="flex items-center gap-3"
                aria-label="Assistant preparing a response"
              >

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">

                  <Sparkles className="h-4 w-4 text-white" />

                </div>

                <div className="flex gap-1 rounded-xl border border-gray-200 bg-[#fdfbf6] px-4 py-3">

                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0ms]" />

                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />

                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />

                </div>

              </div>

            )}

          </div>

          {/* Input Area */}

          <div className="shrink-0 border-t border-gray-200 bg-[#fdfbf6] p-3 sm:p-4">

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >

              <input
                type="text"
                aria-label="Message BDI Assistant"
                placeholder="How can we help?"
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                maxLength={1000}
                className="min-w-0 flex-1 rounded-md border border-gray-300 bg-[#f7f5ef] px-3 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary/20"
              />

              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
              >

                <Send className="h-5 w-5" />

              </button>

            </form>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-gray-500">
              Automated website assistant. Responses are based on
              available website information.
            </p>

          </div>

        </section>

      )}

    </>
  );
}