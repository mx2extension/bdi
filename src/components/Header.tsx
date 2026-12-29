"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

// ======================================================
// BRAND CONFIGURATION
// ======================================================

const logoUrl =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1781946164/file_00000000917071f492d4f57a5487aa02_btpy4b.png";

const linkedinUrl =
  "https://www.linkedin.com/company/bauchi-development-initiative-bdi/";

const twitterUrl =
  "https://x.com/bdi_investNGR";

const youtubeUrl =
  "https://youtube.com/@BDI.investNGR";

interface NavigationLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

interface NavigationGroup {
  label: string;
  href?: string;
  description?: string;
  links?: NavigationLink[];
}

// ======================================================
// SOCIAL MEDIA ICONS
// ======================================================

function XIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.937v5.669H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  );
}

function YouTubeIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// ======================================================
// SOCIAL LINKS
// ======================================================

function SocialLinks({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const socialClass = mobile
    ? "flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#D4AF37] hover:text-[#F3E5AB]"
    : "flex h-8 w-8 items-center justify-center text-white transition-colors hover:text-[#F3E5AB]";

  return (
    <div
      className={`flex items-center ${
        mobile ? "gap-3" : "gap-2"
      }`}
    >
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow BDI on X"
        className={socialClass}
      >
        <XIcon className="h-[17px] w-[17px]" />
      </a>

      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow BDI on LinkedIn"
        className={socialClass}
      >
        <LinkedInIcon className="h-[17px] w-[17px]" />
      </a>

      <a
        href={youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Subscribe to BDI on YouTube"
        className={socialClass}
      >
        <YouTubeIcon />
      </a>
    </div>
  );
}

// ======================================================
// WEBSITE NAVIGATION
// ======================================================

const navigation: NavigationGroup[] = [
  {
    label: "Home",
    href: "/",
  },

  {
    label: "About",
    description:
      "Discover our institution, leadership and long-term development mandate.",

    links: [
      {
        label: "About BDI",
        href: "/about/bdi",
        description:
          "Our mission, vision and institutional mandate.",
      },
      {
        label: "About Bauchi State",
        href: "/about/bsg",
        description:
          "Discover the state and its development potential.",
      },
      {
        label: "Our History",
        href: "/firm/history",
        description:
          "The evolution of our development initiative.",
      },
      {
        label: "Leadership Team",
        href: "/firm/team",
        description:
          "Meet the people shaping our direction.",
      },
      {
        label: "Careers",
        href: "/careers",
        description:
          "Employment and inclusive career opportunities.",
      },
      {
        label: "ELI7 Foundation",
        href: "https://eli7foundation.org",
        external: true,
        description:
          "Humanitarian development and inclusion.",
      },
    ],
  },

  {
    label: "Investment",
    description:
      "Explore economic sectors and investment opportunities across Bauchi State.",

    links: [
      {
        label: "Investment Overview",
        href: "/investments",
        description:
          "Discover Bauchi's investment potential.",
      },
      {
        label: "Agriculture",
        href: "/investments/agriculture",
        description:
          "Agribusiness and agricultural value chains.",
      },
      {
        label: "Solid Minerals",
        href: "/investments/solid-minerals",
        description:
          "Mineral resources and industrial opportunities.",
      },
      {
        label: "Tourism",
        href: "/investments/tourism",
        description:
          "Tourism, hospitality and cultural assets.",
      },
      {
        label: "Energy",
        href: "/investments/energy",
        description:
          "Energy development and sustainable solutions.",
      },
      {
        label: "Infrastructure",
        href: "/investments/infrastructure",
        description:
          "Infrastructure and regional connectivity.",
      },
      {
        label: "Investment Map",
        href: "/investment-map",
        description:
          "Explore geographically mapped opportunities.",
      },
    ],
  },

  {
    label: "Development",
    description:
      "Advancing sustainable economic transformation through enterprise and strategic development.",

    links: [
      {
        label: "Development Projects",
        href: "/projects",
        description:
          "Explore our development initiatives.",
      },
      {
        label: "Economic Opportunities",
        href: "/investments",
        description:
          "Discover emerging economic opportunities.",
      },
      {
        label: "Humanitarian Development",
        href: "https://eli7foundation.org",
        external: true,
        description:
          "Advancing inclusive community development.",
      },
    ],
  },

  {
    label: "Media",
    description:
      "News, institutional publications and economic perspectives.",

    links: [
      {
        label: "News & Insights",
        href: "/media/news",
        description:
          "Economic news and institutional publications.",
      },
      {
        label: "Media Gallery",
        href: "/media/gallery",
        description:
          "Photographs and institutional activities.",
      },
    ],
  },

  {
    label: "Events",
    href: "/events",
    description:
      "Discover upcoming events across Bauchi State.",
  },
];

// ======================================================
// SEARCH DIRECTORY
// ======================================================

const searchDirectory: NavigationLink[] = [
  ...navigation.flatMap<NavigationLink>((group) =>
    group.links ||
    (group.href
      ? [
          {
            label: group.label,
            href: group.href,
            description: group.description,
          },
        ]
      : [])
  ),

  {
    label: "Post a Job",
    href: "/careers/post-job",
    description:
      "Publish an employment opportunity on BDI.",
  },

  {
    label: "Submit an Event",
    href: "/events/submit",
    description:
      "Submit an upcoming event for publication on BDI.",
  },

  {
    label: "Manage Vacancy",
    href: "/careers/manage-job",
    description:
      "Update or close an existing vacancy.",
  },

  {
    label: "Contact",
    href: "/contact",
    description:
      "Contact Bauchi State Development Initiative.",
  },

  {
    label: "Strategic Partnerships",
    href: "/contact",
    description: "Partner with BDI.",
  },

  {
    label: "Advertising & Sponsorship",
    href: "/advertise",
    description:
      "Commercial advertising and sponsorship.",
  },

  {
    label: "Innovation",
    href: "/innovation",
  },

  {
    label: "Impact",
    href: "/impact",
  },

  {
    label: "Frequently Asked Questions",
    href: "/faqs",
  },
];

// ======================================================
// NAVIGATION LINK
// ======================================================

function DestinationLink({
  item,
  className,
  onClick,
}: {
  item: NavigationLink;
  className?: string;
  onClick?: () => void;
}) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        <span>{item.label}</span>

        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      className={className}
      onClick={onClick}
    >
      {item.label}
    </Link>
  );
}

// ======================================================
// POST A JOB BUTTON — CLEAN OUTLINE WITHOUT ARROW
// ======================================================

function PostJobButton({
  mobile = false,
  onClick,
}: {
  mobile?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/careers/post-job"
      onClick={onClick}
      className={`bdi-site-post-job inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-colors ${
        mobile
          ? "px-3 py-2.5 text-xs"
          : "px-6 py-2.5 text-sm"
      }`}
    >
      Post a Job
    </Link>
  );
}

// ======================================================
// MAIN HEADER
// ======================================================

export default function Header() {
  const pathname = usePathname();

  const isHome = pathname === "/";

  const [activeMenu, setActiveMenu] =
    useState<string | null>(null);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [mobileGroup, setMobileGroup] =
    useState<string | null>(null);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const headerRef =
    useRef<HTMLElement>(null);

  const searchRef =
    useRef<HTMLInputElement>(null);

  const searchButtonRef =
    useRef<HTMLButtonElement>(null);

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  const activeTriggerRef =
    useRef<HTMLButtonElement | null>(null);

  const transparent =
    isHome &&
    !activeMenu &&
    !mobileOpen &&
    !searchOpen;

  const activeGroup = navigation.find(
    (group) => group.label === activeMenu
  );

  const normalizedSearch =
    searchQuery.trim().toLowerCase();

  const searchResults = normalizedSearch
    ? searchDirectory.filter((item) =>
        `${item.label} ${item.description || ""} ${item.href}`
          .toLowerCase()
          .includes(normalizedSearch)
      )
    : searchDirectory.filter((item) =>
        [
          "Home",
          "About BDI",
          "Investment Overview",
          "Careers",
          "Post a Job",
          "News & Insights",
          "Events",
          "Contact",
        ].includes(item.label)
      );

  // ====================================================
  // CLOSE ALL MENUS
  // ====================================================

  function closeAll() {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
    setSearchOpen(false);
    setSearchQuery("");
  }

  // ====================================================
  // RESET ON NAVIGATION
  // ====================================================

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
    setSearchOpen(false);
    setSearchQuery("");
  }, [pathname]);

  // ====================================================
  // SEARCH INPUT FOCUS
  // ====================================================

  useEffect(() => {
    if (searchOpen) {
      searchRef.current?.focus();
    }
  }, [searchOpen]);

  // ====================================================
  // OUTSIDE CLICK
  // ====================================================

  useEffect(() => {
    function handleOutsideClick(
      event: MouseEvent
    ) {
      if (
        headerRef.current &&
        !headerRef.current.contains(
          event.target as Node
        )
      ) {
        setActiveMenu(null);
        setMobileOpen(false);
        setMobileGroup(null);
        setSearchOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // ====================================================
  // KEYBOARD ACCESSIBILITY
  // ====================================================

  useEffect(() => {
    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key !== "Escape") return;

      if (searchOpen) {
        searchButtonRef.current?.focus();
      } else if (mobileOpen) {
        menuButtonRef.current?.focus();
      } else if (activeMenu) {
        activeTriggerRef.current?.focus();
      }

      setActiveMenu(null);
      setMobileOpen(false);
      setMobileGroup(null);
      setSearchOpen(false);
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [searchOpen, mobileOpen, activeMenu]);

  // ====================================================
  // MOBILE SCROLL LOCK
  // ====================================================

  useEffect(() => {
    if (!mobileOpen) return;

    const previous =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // ====================================================
  // RESPONSIVE MENU RESET
  // ====================================================

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileGroup(null);
      } else {
        setActiveMenu(null);
      }
    }

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  // ====================================================
  // ACTIVE PAGE DETECTION
  // ====================================================

  function isActive(href?: string) {
    if (!href) return false;

    if (href === "/") {
      return pathname === "/";
    }

    if (
      href === "/careers" &&
      pathname === "/careers/post-job"
    ) {
      return false;
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  function isGroupActive(
    group: NavigationGroup
  ) {
    return (
      isActive(group.href) ||
      Boolean(
        group.links?.some(
          (item) =>
            !item.external &&
            isActive(item.href)
        )
      )
    );
  }

  // ====================================================
  // SEARCH AND MOBILE CONTROLS
  // ====================================================

  function toggleSearch() {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen((previous) => !previous);
    setSearchQuery("");
  }

  function toggleMobile() {
    setActiveMenu(null);
    setSearchOpen(false);
    setMobileOpen((previous) => !previous);
  }

  // ====================================================
  // HEADER RENDER
  // ====================================================

  return (
    <header
      ref={headerRef}
      id="bdi-site-header"
      data-homepage={isHome ? "true" : "false"}
      className={`inset-x-0 top-0 z-50 w-full shrink-0 text-white transition-colors duration-300 ${
        isHome ? "absolute" : "relative"
      } ${
        transparent
          ? "bg-transparent"
          : "bg-[#092E22]"
      } [&_a:focus-visible]:outline-[#F3E5AB] [&_button:focus-visible]:outline-[#F3E5AB]`}
    >

      {/* ==========================================
          UPPER INSTITUTIONAL BAR
      ========================================== */}

      <div className="hidden border-b border-white/15 lg:block">

        <div className="site-container flex h-10 items-center justify-between gap-6">

          <span className="text-xs font-medium">
            Bauchi State Development Initiative
          </span>

          <div className="flex items-center gap-6 text-xs font-medium">

            <Link
              href="/careers"
              onClick={closeAll}
              className="hover:text-[#F3E5AB]"
            >
              Careers
            </Link>

            <Link
              href="/contact"
              onClick={closeAll}
              className="hover:text-[#F3E5AB]"
            >
              Contact
            </Link>

            <SocialLinks />

          </div>

        </div>

      </div>

      {/* ==========================================
          LOGO AND PRIMARY ACTIONS
      ========================================== */}

      <div className="border-b border-white/15">

        <div className="site-container flex h-[76px] items-center justify-between gap-3 lg:h-[88px]">

          <Link
            href="/"
            onClick={closeAll}
            aria-label="Bauchi State Development Initiative homepage"
            className="flex min-w-0 items-center gap-3 sm:gap-5"
          >

            <Image
              src={logoUrl}
              alt="BDI official logo"
              width={180}
              height={60}
              priority
              unoptimized
              className="h-12 w-auto shrink-0 object-contain lg:h-14"
            />

            <div className="hidden min-w-0 sm:block">

              <p className="text-sm font-semibold text-white lg:text-base">
                Economic Development & Investment
              </p>

              <p className="mt-1 text-xs text-white/75">
                Research, enterprise and strategic
                partnerships.
              </p>

            </div>

          </Link>

          <div className="flex shrink-0 items-center gap-2 lg:gap-7">

            {/* MOBILE POST A JOB */}

            <div className="bdi-mobile-post-job lg:hidden">

              <PostJobButton
                mobile
                onClick={closeAll}
              />

            </div>

            {/* SEARCH */}

            <button
              ref={searchButtonRef}
              type="button"
              onClick={toggleSearch}
              aria-label={
                searchOpen
                  ? "Close search"
                  : "Open search"
              }
              aria-expanded={searchOpen}
              aria-controls="bdi-header-search"
              className="inline-flex h-11 items-center gap-3 px-2 text-sm font-medium text-white transition-colors hover:text-[#F3E5AB]"
            >

              {searchOpen ? (

                <X className="h-6 w-6" />

              ) : (

                <Search
                  className="h-6 w-6"
                  strokeWidth={1.7}
                />

              )}

              <span className="hidden lg:inline">
                {searchOpen ? "Close" : "Search"}
              </span>

            </button>

            {/* PARTNER BUTTON WITHOUT ARROW */}

            <Link
              href="/contact"
              onClick={closeAll}
              className="hidden items-center justify-center border border-white/60 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#F3E5AB] hover:bg-[#F3E5AB] hover:text-[#092E22] lg:inline-flex"
            >
              Partner with us
            </Link>

            {/* MOBILE MENU TOGGLE */}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={toggleMobile}
              aria-label={
                mobileOpen
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={mobileOpen}
              aria-controls="bdi-mobile-navigation"
              className="flex h-11 w-11 items-center justify-center border border-white/30 text-white lg:hidden"
            >

              {mobileOpen ? (

                <X className="h-6 w-6" />

              ) : (

                <Menu className="h-6 w-6" />

              )}

            </button>

          </div>

        </div>

      </div>

      {/* ==========================================
          DESKTOP NAVIGATION
      ========================================== */}

      <nav
        aria-label="Main navigation"
        className="hidden lg:block"
      >

        <div className="site-container flex h-[52px] items-stretch gap-8 xl:gap-10">

          {navigation.map((group) => {

            const active = isGroupActive(group);

            const opened =
              activeMenu === group.label;

            const itemClass =
              `relative flex h-full items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors hover:text-[#F3E5AB] ${
                active || opened
                  ? "font-semibold text-[#F3E5AB]"
                  : "text-white"
              }`;

            return group.href ? (

              <Link
                key={group.label}
                href={group.href}
                onClick={closeAll}
                aria-current={
                  pathname === group.href
                    ? "page"
                    : undefined
                }
                className={itemClass}
              >

                {group.label}

                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D4AF37]" />
                )}

              </Link>

            ) : (

              <button
                key={group.label}
                type="button"
                aria-expanded={opened}
                aria-controls="bdi-desktop-menu"
                onClick={(event) => {
                  activeTriggerRef.current =
                    event.currentTarget;

                  setSearchOpen(false);

                  setActiveMenu(
                    opened ? null : group.label
                  );
                }}
                className={itemClass}
              >

                {group.label}

                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    opened ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.6}
                />

                {(active || opened) && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#D4AF37]" />
                )}

              </button>

            );

          })}

          {/* ONE DESKTOP POST A JOB BUTTON */}

          <div className="ml-auto flex shrink-0 items-center">

            <PostJobButton
              onClick={closeAll}
            />

          </div>

        </div>

      </nav>

      {/* ==========================================
          DESKTOP NAVY DROPDOWN
      ========================================== */}

      {activeGroup?.links && (

        <div
          id="bdi-desktop-menu"
          className="absolute inset-x-0 top-full hidden max-h-[calc(100dvh-180px)] overflow-y-auto border-b border-white/10 bg-[#152D3B] text-white shadow-lg lg:block"
        >

          <div className="site-container grid grid-cols-[240px_minmax(0,1fr)] gap-10 py-8 xl:grid-cols-[280px_minmax(0,1fr)]">

            <div className="border-r border-white/15 pr-8">

              <h2 className="font-serif text-3xl font-semibold text-[#F3E5AB]">
                {activeGroup.label}
              </h2>

              {activeGroup.description && (

                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {activeGroup.description}
                </p>

              )}

            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5 xl:grid-cols-3">

              {activeGroup.links.map((item) => (

                <div
                  key={`${item.label}-${item.href}`}
                  className="border-b border-white/10 pb-4"
                >

                  <DestinationLink
                    item={item}
                    onClick={closeAll}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F3E5AB]"
                  />

                  {item.description && (

                    <p className="mt-2 text-xs leading-relaxed text-white/65">
                      {item.description}
                    </p>

                  )}

                </div>

              ))}

            </div>

          </div>

        </div>

      )}

      {/* ==========================================
          SEARCH PANEL
      ========================================== */}

      {searchOpen && (

        <div
          id="bdi-header-search"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto bg-[#152D3B] text-white shadow-lg lg:max-h-[calc(100dvh-180px)]"
        >

          <div className="site-container py-7 lg:py-9">

            <div className="mx-auto max-w-3xl">

              <h2 className="font-serif text-2xl font-semibold text-[#F3E5AB] lg:text-3xl">
                Search BDI
              </h2>

              <div className="relative mt-5">

                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />

                <input
                  ref={searchRef}
                  type="search"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  aria-label="Search website pages"
                  placeholder="Search investment, careers, events, news..."
                  className="h-14 w-full border border-white/25 bg-white/5 pl-12 pr-4 text-sm text-white outline-none placeholder:text-white/50 focus:border-[#D4AF37]"
                />

              </div>

              <p className="mb-3 mt-6 text-xs font-semibold text-white/60">
                {normalizedSearch
                  ? "Search results"
                  : "Popular pages"}
              </p>

              {searchResults.length > 0 ? (

                <div className="divide-y divide-white/10">

                  {searchResults.map((item) => (

                    <div
                      key={`${item.label}-${item.href}`}
                      className="py-4"
                    >

                      <DestinationLink
                        item={item}
                        onClick={closeAll}
                        className="inline-flex items-center gap-3 text-sm font-semibold text-white hover:text-[#F3E5AB]"
                      />

                      {item.description && (

                        <p className="mt-1 text-xs leading-relaxed text-white/65">
                          {item.description}
                        </p>

                      )}

                    </div>

                  ))}

                </div>

              ) : (

                <p className="py-6 text-sm text-white/65">
                  No matching pages found.
                </p>

              )}

              {normalizedSearch && (

                <Link
                  href={`/media/news?q=${encodeURIComponent(
                    searchQuery.trim()
                  )}`}
                  onClick={closeAll}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-[#F3E5AB] hover:underline underline-offset-4"
                >
                  Search news publications
                </Link>

              )}

            </div>

          </div>

        </div>

      )}

      {/* ==========================================
          MOBILE NAVIGATION
      ========================================== */}

      {mobileOpen && (

        <nav
          id="bdi-mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain bg-[#152D3B] text-white lg:hidden"
        >

          <div className="site-container pb-12 pt-3">

            <div className="divide-y divide-white/15">

              {navigation.map((group) => {

                const expanded =
                  mobileGroup === group.label;

                return (

                  <div key={group.label}>

                    {group.href ? (

                      <Link
                        href={group.href}
                        onClick={closeAll}
                        className={`flex items-center py-4 text-base font-semibold transition-colors hover:text-[#F3E5AB] ${
                          isActive(group.href)
                            ? "text-[#F3E5AB]"
                            : "text-white"
                        }`}
                      >
                        {group.label}
                      </Link>

                    ) : (

                      <>

                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() =>
                            setMobileGroup(
                              expanded
                                ? null
                                : group.label
                            )
                          }
                          className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-white"
                        >

                          {group.label}

                          <ChevronDown
                            className={`h-5 w-5 transition-transform ${
                              expanded
                                ? "rotate-180 text-[#F3E5AB]"
                                : ""
                            }`}
                          />

                        </button>

                        {expanded && (

                          <div className="mb-4 border-l border-white/20 pl-4">

                            {group.links?.map((item) => (

                              <DestinationLink
                                key={`${item.label}-${item.href}`}
                                item={item}
                                onClick={closeAll}
                                className="flex items-center gap-2 py-3 text-sm text-white/80 hover:text-[#F3E5AB]"
                              />

                            ))}

                          </div>

                        )}

                      </>

                    )}

                  </div>

                );

              })}

            </div>

            {/* MOBILE PARTNER BUTTON */}

            <Link
              href="/contact"
              onClick={closeAll}
              className="mt-6 flex w-full items-center justify-center bg-[#D4AF37] px-5 py-3.5 text-sm font-semibold text-[#092E22]"
            >
              Partner with us
            </Link>

            {/* ADDITIONAL MOBILE LINKS */}

            <div className="mt-7 grid grid-cols-2 gap-4 text-sm text-white/80">

              <Link
                href="/careers"
                onClick={closeAll}
                className="hover:text-[#F3E5AB]"
              >
                Careers
              </Link>

              <Link
                href="/careers/manage-job"
                onClick={closeAll}
                className="hover:text-[#F3E5AB]"
              >
                Manage Vacancy
              </Link>

              <Link
                href="/events/submit"
                onClick={closeAll}
                className="hover:text-[#F3E5AB]"
              >
                Submit an Event
              </Link>

              <Link
                href="/contact"
                onClick={closeAll}
                className="hover:text-[#F3E5AB]"
              >
                Contact
              </Link>

              <Link
                href="/advertise"
                onClick={closeAll}
                className="hover:text-[#F3E5AB]"
              >
                Advertising
              </Link>

              <Link
                href="/faqs"
                onClick={closeAll}
                className="hover:text-[#F3E5AB]"
              >
                FAQs
              </Link>

            </div>

            {/* MOBILE SOCIAL LINKS */}

            <div className="mt-7 border-t border-white/15 pt-6">

              <SocialLinks mobile />

            </div>

            <p className="mt-5 text-xs text-white/50">
              Bauchi State Development Initiative
            </p>

          </div>

        </nav>

      )}

      {/* ==========================================
          POST A JOB BUTTON STYLING
      ========================================== */}

      <style jsx global>{`
        #bdi-site-header a.bdi-site-post-job {
          background: transparent !important;
          border: 1px solid rgba(212, 175, 55, 0.85) !important;
          border-radius: 0 !important;
          color: #ffffff !important;
          font-weight: 600;
          box-shadow: none !important;
          text-decoration: none;
        }

        #bdi-site-header a.bdi-site-post-job:hover {
          background: transparent !important;
          border-color: #f3e5ab !important;
          color: #ffffff !important;
        }

        @media (min-width: 1024px) {
          #bdi-site-header .bdi-mobile-post-job {
            display: none !important;
          }
        }
      `}</style>

    </header>
  );
}