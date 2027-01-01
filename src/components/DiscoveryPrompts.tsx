"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Heart,
  Megaphone,
  Newspaper,
  Plus,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

type Suggestion = {
  id: string;
  title: string;
  description: string;
  mobileDescription: string;
  href: string;
  action: string;
  icon: LucideIcon;
  colour: string;
  background: string;
};

const SUGGESTIONS: Suggestion[] = [
  {
    id: "events",
    title: "What's happening in Bauchi?",
    description: "Find upcoming events, conferences and community activities.",
    mobileDescription: "Find upcoming events in Bauchi.",
    href: "/events",
    action: "Explore events",
    icon: CalendarDays,
    colour: "#244B70",
    background: "#E3EAF5",
  },
  {
    id: "careers",
    title: "Looking for opportunities?",
    description: "Discover job vacancies and employment opportunities.",
    mobileDescription: "Find current job opportunities.",
    href: "/careers",
    action: "Explore careers",
    icon: Briefcase,
    colour: "#0F4C3A",
    background: "#E4ECE4",
  },
  {
    id: "investment-map",
    title: "Explore Bauchi's potential",
    description: "Read about investment opportunities identified by BDI.",
    mobileDescription: "Discover local investment opportunities.",
    href: "/investment-map",
    action: "View investment map",
    icon: TrendingUp,
    colour: "#795A15",
    background: "#F3E8CA",
  },
  {
    id: "submit-event",
    title: "Hosting an event in Bauchi?",
    description: "Submit your event for review and calendar publication.",
    mobileDescription: "List your event on the BDI calendar.",
    href: "/events/submit",
    action: "Submit an event",
    icon: Plus,
    colour: "#0F4C3A",
    background: "#E4ECE4",
  },
  {
    id: "post-job",
    title: "Are you recruiting?",
    description: "Share a vacancy with job seekers, including inclusive opportunities.",
    mobileDescription: "Publish your job vacancy.",
    href: "/careers/post-job",
    action: "Post a vacancy",
    icon: Plus,
    colour: "#244B70",
    background: "#E3EAF5",
  },
  {
    id: "humanitarian",
    title: "Discover our humanitarian work",
    description: "Learn about our collaboration with ELI7 Foundation and its inclusion initiatives.",
    mobileDescription: "Explore our work with ELI7 Foundation.",
    href: "/eli7foundation",
    action: "Explore humanitarian initiatives",
    icon: Heart,
    colour: "#0F4C3A",
    background: "#E4ECE4",
  },
  {
    id: "news",
    title: "Stay informed",
    description: "Read BDI's latest news, insights and development updates.",
    mobileDescription: "Read the latest BDI updates.",
    href: "/media/news",
    action: "Read news and insights",
    icon: Newspaper,
    colour: "#244B70",
    background: "#E3EAF5",
  },
  {
    id: "partner",
    title: "Build with BDI",
    description: "Connect with our team to discuss strategic partnerships.",
    mobileDescription: "Discuss a partnership with BDI.",
    href: "/contact",
    action: "Contact BDI",
    icon: Users,
    colour: "#795A15",
    background: "#F3E8CA",
  },
  {
    id: "advertise",
    title: "Reach more people",
    description: "Explore advertising and sponsored event opportunities on BDI.",
    mobileDescription: "Explore BDI advertising options.",
    href: "/advertise",
    action: "Advertising opportunities",
    icon: Megaphone,
    colour: "#8A3B40",
    background: "#F3E3E2",
  },
];

const STORAGE_KEY = "bdi-discovery-prompts-v1";
const MIN_PAGE_TIME = 5_000;
const MOBILE_DISPLAY_TIME = 12_000;
const DESKTOP_DISPLAY_TIME = 15_000;
const COOLDOWN = 18_000;
const NEXT_SCROLL_DISTANCE = 100;
const TICK_INTERVAL = 250;
const MAX_PER_PAGE = 2;
const MAX_PER_SESSION = 4;

type Session = {
  seen: string[];
  lastShownAt: number;
  disabled: boolean;
};

function isWithin(path: string, route: string) {
  return path === route || path.startsWith(route + "/");
}

function isExcluded(path: string) {
  return [
    "/admin",
    "/events/submit",
    "/careers/post-job",
    "/careers/manage-job",
    "/contact",
    "/advertise",
    "/board-registration",
    "/privacy-policy",
    "/terms-of-use",
  ].some((route) => isWithin(path, route));
}

function orderedSuggestions(path: string) {
  const preferred = isWithin(path, "/events")
    ? ["submit-event", "careers", "news", "advertise"]
    : isWithin(path, "/careers")
      ? ["post-job", "events", "humanitarian", "news"]
      : isWithin(path, "/investments") ||
          isWithin(path, "/investment-map")
        ? ["investment-map", "partner", "news", "events"]
        : isWithin(path, "/projects") ||
            isWithin(path, "/impact") ||
            isWithin(path, "/eli7foundation") ||
            isWithin(path, "/about")
          ? ["humanitarian", "partner", "investment-map", "events"]
          : isWithin(path, "/media")
            ? ["events", "careers", "investment-map", "partner"]
            : [
                "events",
                "careers",
                "investment-map",
                "humanitarian",
                "news",
                "partner",
                "advertise",
              ];

  const priority = new Map(
    preferred.map((id, index) => [id, index])
  );

  return SUGGESTIONS.filter(
    (item) => !isWithin(path, item.href)
  ).sort(
    (a, b) =>
      (priority.get(a.id) ?? 100) -
      (priority.get(b.id) ?? 100)
  );
}

function readSession(fallback: Session): Session {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;

    const value = JSON.parse(raw) as Partial<Session>;

    return {
      seen: Array.isArray(value.seen)
        ? value.seen.filter((item): item is string =>
            typeof item === "string"
          )
        : [],
      lastShownAt:
        typeof value.lastShownAt === "number"
          ? value.lastShownAt
          : 0,
      disabled: value.disabled === true,
    };
  } catch {
    return fallback;
  }
}

function writeSession(value: Session) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // The in-memory state still works when storage is unavailable.
  }
}

function isBusy() {
  const focused = document.activeElement;

  if (
    focused instanceof HTMLElement &&
    focused.closest(
      'input, textarea, select, [contenteditable="true"]'
    )
  ) {
    return true;
  }

  return Array.from(
    document.querySelectorAll(
      'dialog[open], [role="dialog"][aria-modal="true"]'
    )
  ).some(
    (element) =>
      element instanceof HTMLElement &&
      element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility !== "hidden"
  );
}

export default function DiscoveryPrompts() {
  const pathname = usePathname();

  const [active, setActive] = useState<{
    item: Suggestion;
    path: string;
  } | null>(null);

  const [remaining, setRemaining] = useState(1);

  const sessionRef = useRef<Session>({
    seen: [],
    lastShownAt: 0,
    disabled: false,
  });

  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!pathname || isExcluded(pathname)) return;

    const path = pathname;
    const openedAt = Date.now();

    let hasScrolled = false;
    let shownOnPage = 0;
    let visibleElapsed = 0;
    let displayTime = DESKTOP_DISPLAY_TIME;
    let lastTick = Date.now();
    let previousScrollY = window.scrollY;
    let distanceSincePrompt = 0;
    let showing = false;

    const hide = () => {
      showing = false;

      setActive((previous) =>
        previous?.path === path ? null : previous
      );
    };

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      distanceSincePrompt += Math.abs(
        currentScroll - previousScrollY
      );
      previousScrollY = currentScroll;
      hasScrolled = true;
    };

    const handleVisibility = () => {
      lastTick = Date.now();
    };

    const check = () => {
      const now = Date.now();
      const elapsed = Math.max(
        0,
        Math.min(now - lastTick, TICK_INTERVAL * 2)
      );

      lastTick = now;

      if (document.hidden) return;

      const session = readSession(sessionRef.current);
      sessionRef.current = session;

      if (session.disabled) {
        if (showing) hide();
        return;
      }

      if (isBusy()) {
        if (showing) hide();
        return;
      }

      if (showing) {
        const card = cardRef.current;

        const isInteracting =
          !!card &&
          (
            (
              window.matchMedia("(hover: hover)").matches &&
              card.matches(":hover")
            ) ||
            card.contains(document.activeElement)
          );

        if (!isInteracting) {
          visibleElapsed += elapsed;

          const nextRemaining = Math.max(
            0,
            1 - visibleElapsed / displayTime
          );

          setRemaining(nextRemaining);

          if (nextRemaining <= 0) hide();
        }

        return;
      }

      if (
        !hasScrolled ||
        shownOnPage >= MAX_PER_PAGE ||
        session.seen.length >= MAX_PER_SESSION ||
        now - openedAt < MIN_PAGE_TIME ||
        now - session.lastShownAt < COOLDOWN
      ) {
        return;
      }

      const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

      if (scrollable < 120) return;

      const firstThreshold = Math.min(
        180,
        Math.max(100, scrollable * 0.15)
      );

      if (
        shownOnPage === 0
          ? window.scrollY < firstThreshold
          : distanceSincePrompt < NEXT_SCROLL_DISTANCE
      ) {
        return;
      }

      const next = orderedSuggestions(path).find(
        (item) => !session.seen.includes(item.id)
      );

      if (!next) return;

      const updated = {
        ...session,
        seen: [...session.seen, next.id],
        lastShownAt: now,
      };

      sessionRef.current = updated;
      writeSession(updated);

      shownOnPage += 1;
      visibleElapsed = 0;
      displayTime = window.matchMedia("(min-width: 640px)").matches
        ? DESKTOP_DISPLAY_TIME
        : MOBILE_DISPLAY_TIME;
      distanceSincePrompt = 0;
      previousScrollY = window.scrollY;
      showing = true;

      setRemaining(1);
      setActive({ item: next, path });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    document.addEventListener("visibilitychange", handleVisibility);

    const timer = window.setInterval(check, TICK_INTERVAL);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.clearInterval(timer);
    };
  }, [pathname]);

  const dismiss = () => {
    const next = {
      ...readSession(sessionRef.current),
      disabled: true,
    };

    sessionRef.current = next;
    writeSession(next);
    setActive(null);
  };

  const item =
    pathname &&
    !isExcluded(pathname) &&
    active?.path === pathname
      ? active.item
      : null;

  if (!pathname || isExcluded(pathname)) return null;

  const Icon = item?.icon;

  return (
    <>
      <div role="status" aria-live="polite" className="sr-only">
        {item ? `Suggested page: ${item.title}` : ""}
      </div>

      {item && Icon && (
        <div
          className="pointer-events-none fixed inset-x-3 z-40 flex justify-center sm:inset-x-auto sm:left-6 sm:w-[345px] sm:justify-start"
          style={{
            bottom: "calc(7.5rem + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <aside
            ref={cardRef}
            aria-label="Suggested BDI page"
            className="bdi-discovery-card pointer-events-auto relative flex w-full max-w-[280px] items-start gap-2 overflow-hidden rounded-md border border-black/10 px-2.5 py-2.5 pr-9 shadow-md sm:max-w-none sm:gap-3 sm:p-4 sm:pr-11"
            style={{ backgroundColor: item.background }}
          >
            <div
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/55 sm:h-10 sm:w-10"
              style={{ color: item.colour }}
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug text-primary-dark">
                {item.title}
              </p>

              <p className="mt-1 text-xs leading-snug text-gray-700 sm:hidden">
                {item.mobileDescription}
              </p>

              <p className="mt-1 hidden text-xs leading-relaxed text-gray-700 sm:block">
                {item.description}
              </p>

              <Link
                href={item.href}
                onClick={() => setActive(null)}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mt-2 sm:gap-1.5"
                style={{ color: item.colour }}
              >
                {item.action}
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Hide navigation suggestions for this session"
              title="Hide suggestions"
              className="absolute right-0.5 top-0.5 flex h-8 w-8 items-center justify-center rounded text-gray-600 hover:bg-white/50 hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:right-1 sm:top-1 sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4" />
            </button>

            {/* The horizontal timer shows the time remaining before dismissal. */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-black/10"
            >
              <div
                className="h-full w-full origin-left motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-linear"
                style={{
                  backgroundColor: item.colour,
                  transform: `scaleX(${remaining})`,
                }}
              />
            </div>
          </aside>

          <style>{`
            @keyframes bdi-discovery-appear {
              from { opacity: 0; transform: translateY(8px); }
              to { opacity: 1; transform: translateY(0); }
            }

            @media (prefers-reduced-motion: no-preference) {
              .bdi-discovery-card {
                animation: bdi-discovery-appear 220ms ease-out both;
              }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
