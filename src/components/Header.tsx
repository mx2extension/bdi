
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
  ArrowRight,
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
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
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
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505A3.016 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// ======================================================
// REUSABLE SOCIAL LINKS
// ======================================================

function SocialLinks({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const socialClass = mobile
    ? "flex h-11 w-11 items-center justify-center border border-gray-200 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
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
        title="Follow BDI on X"
        className={socialClass}
      >
        <XIcon className="h-[17px] w-[17px]" />
      </a>

      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow BDI on LinkedIn"
        title="Follow BDI on LinkedIn"
        className={socialClass}
      >
        <LinkedInIcon className="h-[17px] w-[17px]" />
      </a>

      <a
        href={youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Subscribe to BDI on YouTube"
        title="Subscribe to BDI on YouTube"
        className={socialClass}
      >
        <YouTubeIcon className="h-5 w-5" />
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
          "Explore opportunities to work with us.",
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
      "News, institutional publications and perspectives shaping Bauchi's economic future.",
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
];

// ======================================================
// SEARCH DIRECTORY
// ======================================================

const searchDirectory: NavigationLink[] = [
  {
    label: "Home",
    href: "/",
  },

  ...navigation.flatMap(
    (group) => group.links || []
  ),

  {
    label: "Contact",
    href: "/contact",
    description:
      "Contact Bauchi State Development Initiative.",
  },
  {
    label: "Strategic Partnerships",
    href: "/contact",
    description:
      "Partner with BDI.",
  },
  {
    label: "Advertising & Sponsorship",
    href: "/advertise",
    description:
      "Commercial advertising and sponsorship opportunities.",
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
// DESTINATION LINK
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

        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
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
// HEADER COMPONENT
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

  // ====================================================
  // TRANSPARENT HOMEPAGE HEADER
  // ====================================================

  const transparent =
    isHome &&
    !activeMenu &&
    !mobileOpen &&
    !searchOpen;

  const activeGroup = navigation.find(
    (item) => item.label === activeMenu
  );

  const normalizedSearch =
    searchQuery.trim().toLowerCase();

  const searchResults = normalizedSearch
    ? searchDirectory.filter((item) =>
        `${item.label} ${item.description || ""}`
          .toLowerCase()
          .includes(normalizedSearch)
      )
    : searchDirectory.slice(0, 7);

  // ====================================================
  // RESET AFTER ROUTE CHANGE
  // ====================================================

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
    setSearchOpen(false);
    setSearchQuery("");
  }, [pathname]);

  // ====================================================
  // SEARCH FOCUS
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
        setSearchOpen(false);
        setMobileOpen(false);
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
  // KEYBOARD CONTROLS
  // ====================================================

  useEffect(() => {
    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key !== "Escape") return;

      if (searchOpen) {
        searchButtonRef.current?.focus();
      }

      if (mobileOpen) {
        menuButtonRef.current?.focus();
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
  }, [searchOpen, mobileOpen]);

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
  // RESPONSIVE NAVIGATION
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
  // NAVIGATION HELPERS
  // ====================================================

  function closeAll() {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
    setSearchOpen(false);
    setSearchQuery("");
  }

  function isActive(href?: string) {
    if (!href) return false;

    if (href === "/") {
      return pathname === "/";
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

  return (
    <>

      {/* ==========================================
          INTERNAL PAGE SPACING

          No additional spacing on the homepage.
          ========================================== */}

      {!isHome && (
        <div
          aria-hidden="true"
          className="h-[76px] shrink-0 lg:h-[180px]"
        />
      )}

      {/* ==========================================
          MAIN HEADER

          Homepage: transparent hero overlay.
          Internal pages: fixed header.

          Z-index reduced to allow document
          previews and modals above the header.
          ========================================== */}

      <header
        ref={headerRef}
        id="bdi-site-header"
        data-homepage={isHome ? "true" : "false"}
        className={`inset-x-0 top-0 z-50 w-full transition-colors duration-300 ${
          isHome ? "absolute" : "fixed"
        } ${
          transparent
            ? "bg-transparent text-white"
            : "border-b border-gray-200 bg-white text-[#14221D]"
        }`}
      >

        {/* ==========================================
            UPPER INSTITUTIONAL BAR
            ========================================== */}

        <div
          className={`hidden border-b lg:block ${
            transparent
              ? "border-white/15 bg-transparent text-white"
              : "border-[#092E22] bg-[#092E22] text-white"
          }`}
        >

          <div className="site-container flex h-10 items-center justify-between gap-6">

            <span className="text-xs font-medium">

              Bauchi State Development Initiative

            </span>

            <div className="flex items-center gap-6 text-xs font-medium">

              <Link
                href="/careers"
                onClick={closeAll}
                className="transition-colors hover:text-[#F3E5AB]"
              >
                Careers
              </Link>

              <Link
                href="/contact"
                onClick={closeAll}
                className="transition-colors hover:text-[#F3E5AB]"
              >
                Contact
              </Link>

              {/* SOCIAL MEDIA ICONS */}

              <SocialLinks />

            </div>

          </div>

        </div>

        {/* ==========================================
            LOGO AND PRIMARY ACTIONS
            ========================================== */}

        <div
          className={`border-b ${
            transparent
              ? "border-white/15 bg-transparent"
              : "border-gray-200 bg-white"
          }`}
        >

          <div className="site-container flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">

            {/* OFFICIAL LOGO */}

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

                <p
                  className={`text-sm font-semibold lg:text-base ${
                    transparent
                      ? "text-white"
                      : "text-[#14221D]"
                  }`}
                >

                  Economic Development & Investment

                </p>

                <p
                  className={`mt-1 text-xs ${
                    transparent
                      ? "text-white/85"
                      : "text-gray-500"
                  }`}
                >

                  Research, enterprise and strategic partnerships.

                </p>

              </div>

            </Link>

            {/* HEADER ACTIONS */}

            <div className="flex shrink-0 items-center gap-3 lg:gap-7">

              {/* SEARCH BUTTON */}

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
                className={`inline-flex h-11 items-center gap-3 px-2 text-sm font-medium transition-colors ${
                  transparent
                    ? "text-white hover:text-[#F3E5AB]"
                    : "text-primary hover:text-primary-dark"
                }`}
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

                  {searchOpen
                    ? "Close"
                    : "Search"}

                </span>

              </button>

              {/* PARTNERSHIP BUTTON */}

              <Link
                href="/contact"
                onClick={closeAll}
                className={`hidden items-center justify-center gap-3 px-6 py-3.5 text-sm font-semibold transition-colors lg:inline-flex ${
                  transparent
                    ? "border border-white/70 bg-transparent text-white hover:bg-white hover:text-[#092E22]"
                    : "border border-primary bg-primary text-white hover:bg-primary-dark"
                }`}
              >

                Partner with us

                <ArrowUpRight className="h-4 w-4" />

              </Link>

              {/* MOBILE MENU BUTTON */}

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
                className={`flex h-11 w-11 items-center justify-center border lg:hidden ${
                  transparent
                    ? "border-white/50 bg-transparent text-white"
                    : "border-gray-200 text-primary"
                }`}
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
          className={`hidden lg:block ${
            transparent
              ? "bg-transparent"
              : "bg-white"
          }`}
        >

          <div className="site-container flex h-[52px] items-stretch gap-8 xl:gap-10">

            {navigation.map((group) => {
              const active =
                isGroupActive(group);

              const opened =
                activeMenu === group.label;

              const itemClass =
                `relative flex h-full items-center gap-2 text-sm font-medium transition-colors ${
                  transparent
                    ? "text-white hover:text-[#F3E5AB]"
                    : "text-[#46564E] hover:text-primary"
                } ${
                  active || opened
                    ? transparent
                      ? "font-semibold text-white"
                      : "font-semibold text-primary"
                    : ""
                }`;

              return group.href ? (

                <Link
                  key={group.label}
                  href={group.href}
                  onClick={closeAll}
                  aria-current={
                    active ? "page" : undefined
                  }
                  className={itemClass}
                >

                  {group.label}

                  {active && (
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2px] ${
                        transparent
                          ? "bg-[#D4AF37]"
                          : "bg-primary"
                      }`}
                    />
                  )}

                </Link>

              ) : (

                <button
                  key={group.label}
                  type="button"
                  aria-expanded={opened}
                  aria-controls="bdi-desktop-menu"
                  onClick={() => {
                    setSearchOpen(false);

                    setActiveMenu(
                      opened
                        ? null
                        : group.label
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
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2px] ${
                        transparent
                          ? "bg-[#D4AF37]"
                          : "bg-primary"
                      }`}
                    />
                  )}

                </button>

              );
            })}

          </div>

        </nav>

        {/* ==========================================
            DESKTOP MEGA MENU
            ========================================== */}

        {activeGroup?.links && (

          <div
            id="bdi-desktop-menu"
            className="absolute inset-x-0 top-full hidden max-h-[calc(100dvh-180px)] overflow-y-auto border-b border-gray-200 bg-white text-[#14221D] lg:block"
          >

            <div className="site-container grid grid-cols-[280px_minmax(0,1fr)] gap-12 py-10">

              <div className="border-r border-gray-200 pr-8">

                <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-primary">

                  Explore BDI

                </p>

                <h2 className="font-serif text-3xl font-semibold text-primary">

                  {activeGroup.label}

                </h2>

                <p className="mt-4 text-sm leading-relaxed text-gray-500">

                  {activeGroup.description}

                </p>

              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-5 xl:grid-cols-3">

                {activeGroup.links.map((item) => (

                  <div
                    key={`${item.label}-${item.href}`}
                    className="border-b border-gray-100 pb-5"
                  >

                    <DestinationLink
                      item={item}
                      onClick={closeAll}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    />

                    {item.description && (
                      <p className="mt-2 text-xs leading-relaxed text-gray-500">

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
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-b border-gray-200 bg-white text-[#14221D] lg:max-h-[calc(100dvh-180px)]"
          >

            <div className="site-container py-7 lg:py-10">

              <div className="mx-auto max-w-3xl">

                <h2 className="font-serif text-2xl font-semibold text-primary lg:text-3xl">

                  Search BDI

                </h2>

                <div className="relative mt-5">

                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                      setSearchQuery(
                        event.target.value
                      )
                    }
                    aria-label="Search website pages"
                    placeholder="Search investment, development, news..."
                    className="h-14 w-full border border-gray-200 bg-gray-50 pl-12 pr-4 text-sm text-gray-900 outline-none focus:border-primary"
                  />

                </div>

                <p className="mb-4 mt-7 text-[10px] font-semibold uppercase tracking-widest text-gray-500">

                  {normalizedSearch
                    ? "Search Results"
                    : "Popular Pages"}

                </p>

                {searchResults.length > 0 ? (

                  <div className="divide-y divide-gray-100">

                    {searchResults.map((item) => (

                      <div
                        key={`${item.label}-${item.href}`}
                        className="py-4"
                      >

                        <DestinationLink
                          item={item}
                          onClick={closeAll}
                          className="inline-flex items-center gap-3 text-sm font-semibold text-primary hover:underline"
                        />

                        {item.description && (

                          <p className="mt-1 text-xs leading-relaxed text-gray-500">

                            {item.description}

                          </p>

                        )}

                      </div>

                    ))}

                  </div>

                ) : (

                  <p className="py-6 text-sm text-gray-500">

                    No matching pages found.

                  </p>

                )}

                {normalizedSearch && (

                  <Link
                    href={`/media/news?q=${encodeURIComponent(
                      searchQuery.trim()
                    )}`}
                    onClick={closeAll}
                    className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-primary hover:underline"
                  >

                    Search news publications

                    <ArrowRight className="h-4 w-4" />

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
            className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto bg-white text-[#14221D] lg:hidden"
          >

            <div className="site-container pb-12 pt-5">

              <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-gray-500">

                Explore BDI

              </p>

              <div className="divide-y divide-gray-200">

                {navigation.map((group) => {
                  const expanded =
                    mobileGroup === group.label;

                  return (

                    <div key={group.label}>

                      {group.href ? (

                        <Link
                          href={group.href}
                          onClick={closeAll}
                          className={`flex items-center justify-between py-5 text-base font-semibold ${
                            isActive(group.href)
                              ? "text-primary"
                              : "text-gray-800"
                          }`}
                        >

                          {group.label}

                          <ArrowRight className="h-4 w-4" />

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
                            className="flex w-full items-center justify-between py-5 text-left text-base font-semibold text-gray-800"
                          >

                            {group.label}

                            <ChevronDown
                              className={`h-5 w-5 transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />

                          </button>

                          {expanded && (

                            <div className="mb-5 space-y-1 border-l border-gray-200 pl-4">

                              {group.links?.map((item) => (

                                <DestinationLink
                                  key={`${item.label}-${item.href}`}
                                  item={item}
                                  onClick={closeAll}
                                  className="flex items-center gap-2 py-3 text-sm text-gray-600 hover:text-primary"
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

              {/* MOBILE PARTNERSHIP BUTTON */}

              <Link
                href="/contact"
                onClick={closeAll}
                className="mt-7 flex w-full items-center justify-center gap-3 bg-primary px-5 py-4 text-sm font-semibold text-white"
              >

                Partner with us

                <ArrowUpRight className="h-4 w-4" />

              </Link>

              {/* MOBILE QUICK LINKS */}

              <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">

                <Link
                  href="/careers"
                  onClick={closeAll}
                >
                  Careers
                </Link>

                <Link
                  href="/contact"
                  onClick={closeAll}
                >
                  Contact
                </Link>

                <Link
                  href="/advertise"
                  onClick={closeAll}
                >
                  Advertising
                </Link>

                <Link
                  href="/faqs"
                  onClick={closeAll}
                >
                  FAQs
                </Link>

              </div>

              {/* MOBILE SOCIAL MEDIA ICONS */}

              <div className="mt-8 border-t border-gray-200 pt-6">

                <SocialLinks mobile />

              </div>

              <p className="mt-6 text-xs leading-relaxed text-gray-400">

                Bauchi State Development Initiative

              </p>

            </div>

          </nav>

        )}

      </header>

    </>
  );
}
