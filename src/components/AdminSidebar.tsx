
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Newspaper,
  Image,
  FolderOpen,
  Briefcase,
  Heart,
  Users,
  FileText,
  ExternalLink,
  LogOut,
  Mail,
  MapPin,
  Menu,
  X,
  Monitor,
  Megaphone,
  ChevronRight,
  Loader2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

// ======================================================
// ADMIN NAVIGATION
// ======================================================

const navigationGroups = [
  {
    title: "Workspace",
    items: [
      {
        label: "Overview",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Content Management",
    items: [
      {
        label: "Hero Slides",
        href: "/admin/hero",
        icon: Image,
      },
      {
        label: "News",
        href: "/admin/news",
        icon: Newspaper,
      },
      {
        label: "Gallery",
        href: "/admin/gallery",
        icon: FolderOpen,
      },
      {
        label: "Projects",
        href: "/admin/projects",
        icon: Briefcase,
      },
      {
        label: "Impact",
        href: "/admin/impact",
        icon: Heart,
      },
    ],
  },
  {
    title: "Development & Opportunities",
    items: [
      {
        label: "Investment Map",
        href: "/admin/investment-map",
        icon: MapPin,
      },
      {
        label: "Careers",
        href: "/admin/careers",
        icon: Users,
      },
    ],
  },
  {
    title: "Communications",
    items: [
      {
        label: "Newsletter",
        href: "/admin/newsletter",
        icon: Mail,
      },
      {
        label: "Submissions",
        href: "/admin/submissions",
        icon: FileText,
      },
    ],
  },
  {
    title: "Advertising & Monetisation",
    items: [
      {
        label: "Advertising Campaigns",
        href: "/admin/advertising",
        icon: Monitor,
      },
      {
        label: "Advertising Enquiries",
        href: "/admin/advertising/enquiries",
        icon: Megaphone,
      },
    ],
  },
];

// ======================================================
// ADMIN SIDEBAR
// ======================================================

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const pathname = usePathname();
  const supabase = createClient();

  // ====================================================
  // ADMIN BODY IDENTIFIER
  // ====================================================

  useEffect(() => {
    document.body.classList.add("bdi-admin-active");

    return () => {
      document.body.classList.remove("bdi-admin-active");
    };
  }, []);

  // ====================================================
  // CLOSE SIDEBAR ON NAVIGATION
  // ====================================================

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // ====================================================
  // MOBILE SCROLL LOCK
  // ====================================================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [isOpen]);

  // ====================================================
  // ACTIVE NAVIGATION
  // ====================================================

  const allNavigationItems =
    navigationGroups.flatMap(
      (group) => group.items
    );

  const activeHref = allNavigationItems
    .filter((item) => {
      if (item.href === "/admin") {
        return pathname === "/admin";
      }

      return (
        pathname === item.href ||
        pathname.startsWith(`${item.href}/`)
      );
    })
    .sort(
      (a, b) => b.href.length - a.href.length
    )[0]?.href;

  // ====================================================
  // LOGOUT
  // ====================================================

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const { error } =
        await supabase.auth.signOut();

      if (error) throw error;

      setIsOpen(false);

      window.location.href = "/admin/login";
    } catch (error) {
      console.error(
        "BDI admin logout failed:",
        error
      );

      setLogoutError(
        "Unable to log out. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <>

      {/* ==============================================
          FLOATING MOBILE NAVIGATION BUTTON
          ============================================== */}

      <button
        type="button"
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        aria-label={
          isOpen
            ? "Close admin navigation"
            : "Open admin navigation"
        }
        aria-expanded={isOpen}
        aria-controls="bdi-admin-sidebar"
        title={
          isOpen
            ? "Close navigation"
            : "Open navigation"
        }
        className="bdi-floating-menu"
      >
        {isOpen ? (
          <X size={25} strokeWidth={2} />
        ) : (
          <Menu size={25} strokeWidth={2} />
        )}
      </button>

      {/* ==============================================
          MOBILE BACKDROP
          ============================================== */}

      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="bdi-sidebar-backdrop"
        />
      )}

      {/* ==============================================
          ADMIN SIDEBAR
          ============================================== */}

      <aside
        id="bdi-admin-sidebar"
        aria-label="Administration sidebar"
        className={`bdi-admin-sidebar ${
          isOpen ? "bdi-sidebar-open" : ""
        }`}
      >

        {/* ============================================
            SIDEBAR HEADER
            ============================================ */}

        <div className="shrink-0 border-b border-white/10 px-6 py-6">

          <div className="flex items-start justify-between gap-3">

            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
            >

              <div className="font-serif text-2xl font-semibold leading-none text-white">

                BDI<span className="text-accent">.</span>

                <span className="ml-2 text-base font-normal text-white/70">
                  Admin
                </span>

              </div>

              <p className="mt-3 text-[9px] font-medium uppercase tracking-[0.16em] text-white/45">
                Administration Portal
              </p>

            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close sidebar"
              className="bdi-sidebar-close"
            >
              <X size={20} />
            </button>

          </div>

        </div>

        {/* ============================================
            NAVIGATION
            ============================================ */}

        <nav
          aria-label="Admin navigation"
          className="bdi-sidebar-navigation"
        >

          {navigationGroups.map((group) => (

            <div
              key={group.title}
              className="mb-5 last:mb-0"
            >

              <p className="mb-2 px-3 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/40">

                {group.title}

              </p>

              <div className="space-y-1">

                {group.items.map((item) => {
                  const Icon = item.icon;

                  const isActive =
                    activeHref === item.href;

                  return (

                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() =>
                        setIsOpen(false)
                      }
                      aria-current={
                        isActive
                          ? "page"
                          : undefined
                      }
                      className={`
                        group relative flex
                        min-h-[42px] items-center
                        gap-3 border-l-2
                        px-3 py-2.5
                        text-[13px]
                        transition-colors
                        ${
                          isActive
                            ? "border-accent bg-white/10 font-medium text-accent"
                            : "border-transparent text-white/65 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >

                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        className="shrink-0"
                      />

                      <span className="min-w-0 flex-1 leading-snug">

                        {item.label}

                      </span>

                      {isActive && (

                        <ChevronRight
                          size={13}
                          className="shrink-0 text-accent"
                        />

                      )}

                    </Link>

                  );
                })}

              </div>

            </div>

          ))}

        </nav>

        {/* ============================================
            FOOTER ACTIONS
            ============================================ */}

        <div className="shrink-0 border-t border-white/10 px-3 py-3">

          <div className="space-y-1">

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-3 text-[13px] text-white/65 transition hover:bg-white/5 hover:text-white"
            >

              <ExternalLink
                size={17}
                strokeWidth={1.7}
              />

              <span className="flex-1">
                View Website
              </span>

            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 px-3 py-3 text-left text-[13px] text-white/65 transition hover:bg-white/5 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loggingOut ? (

                <Loader2
                  size={17}
                  className="animate-spin"
                />

              ) : (

                <LogOut
                  size={17}
                  strokeWidth={1.7}
                />

              )}

              {loggingOut
                ? "Logging out..."
                : "Log Out"}

            </button>

          </div>

          {logoutError && (

            <p
              role="alert"
              className="px-3 py-2 text-xs text-red-300"
            >

              {logoutError}

            </p>

          )}

          <div className="mt-2 border-t border-white/10 px-3 pt-3">

            <p className="text-[10px] font-medium text-white/40">
              Bauchi State Development Initiative
            </p>

            <p className="mt-1 text-[9px] text-white/30">
              Building a prosperous Bauchi.
            </p>

          </div>

        </div>

      </aside>

      {/* ==============================================
          SIDEBAR STYLES
          ============================================== */}

      <style jsx global>{`

        /* ============================================
           HIDE IDENTIFIED CHAT WIDGETS IN ADMIN ONLY
           ============================================ */

        body.bdi-admin-active #ai-chat-box,
        body.bdi-admin-active #ai-chat-widget,
        body.bdi-admin-active .ai-chat-box,
        body.bdi-admin-active .ai-chat-widget,
        body.bdi-admin-active [data-ai-chat-widget] {
          display: none !important;
        }

        /* ============================================
           FLOATING NAVIGATION BUTTON
           ============================================ */

        .bdi-floating-menu {
          position: fixed;
          right: 18px;
          bottom: calc(
            18px + env(safe-area-inset-bottom, 0px)
          );
          z-index: 10002;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 58px;
          height: 58px;

          padding: 0;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;

          background: #092E22;
          color: #FFFFFF;

          cursor: pointer;

          box-shadow:
            0 5px 18px rgba(0,0,0,0.2);

          transition:
            background 180ms ease,
            transform 180ms ease;
        }

        .bdi-floating-menu:hover {
          background: #0F4C3A;
        }

        .bdi-floating-menu:active {
          transform: scale(0.94);
        }

        .bdi-floating-menu:focus-visible {
          outline: 2px solid #D4AF37;
          outline-offset: 4px;
        }

        /* ============================================
           MOBILE BACKDROP
           ============================================ */

        .bdi-sidebar-backdrop {
          position: fixed;
          inset: 0;
          z-index: 10000;

          background: rgba(0,0,0,0.55);
          backdrop-filter: blur(2px);
        }

        /* ============================================
           FLOATING MOBILE SIDEBAR
           ============================================ */

        .bdi-admin-sidebar {
          position: fixed;

          top: auto;
          left: auto;
          right: 14px;

          bottom: calc(
            90px + env(safe-area-inset-bottom, 0px)
          );

          z-index: 10001;

          display: flex;
          flex-direction: column;

          width: min(310px, calc(100vw - 28px));

          height: min(
            720px,
            calc(
              100dvh - 110px -
              env(safe-area-inset-bottom, 0px)
            )
          );

          flex-shrink: 0;

          background: #092E22;
          color: #FFFFFF;

          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 14px;

          overflow: hidden;

          box-shadow:
            0 12px 40px rgba(0,0,0,0.25);

          visibility: hidden;
          opacity: 0;
          pointer-events: none;

          transform: translateY(15px) scale(0.98);
          transform-origin: bottom right;

          transition:
            opacity 200ms ease,
            transform 200ms ease,
            visibility 200ms ease;
        }

        .bdi-admin-sidebar.bdi-sidebar-open {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0) scale(1);
        }

        /* ============================================
           SCROLLABLE NAVIGATION
           ============================================ */

        .bdi-sidebar-navigation {
          flex: 1;
          min-height: 0;

          overflow-y: auto;
          overscroll-behavior: contain;

          padding: 18px 12px;

          scrollbar-width: thin;
          scrollbar-color:
            rgba(255,255,255,0.15)
            transparent;
        }

        .bdi-sidebar-close {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 30px;
          height: 30px;

          border: none;
          background: transparent;

          color: rgba(255,255,255,0.65);
          cursor: pointer;
        }

        .bdi-sidebar-close:hover {
          color: #FFFFFF;
          background: rgba(255,255,255,0.08);
        }

        /* ============================================
           VERY SMALL MOBILE SCREENS
           ============================================ */

        @media (max-width: 360px) {

          .bdi-floating-menu {
            right: 12px;

            width: 54px;
            height: 54px;
          }

          .bdi-admin-sidebar {
            right: 10px;
            width: calc(100vw - 20px);
          }

        }

        /* ============================================
           DESKTOP SIDEBAR
           ============================================ */

        @media (min-width: 768px) {

          .bdi-floating-menu,
          .bdi-sidebar-backdrop,
          .bdi-sidebar-close {
            display: none !important;
          }

          .bdi-admin-sidebar,
          .bdi-admin-sidebar.bdi-sidebar-open {
            position: sticky;

            top: 0;
            right: auto;
            bottom: auto;
            left: auto;

            z-index: 30;

            width: 260px;
            height: 100dvh;

            border-radius: 0;
            border: none;

            border-right:
              1px solid rgba(255,255,255,0.1);

            box-shadow: none;

            visibility: visible;
            opacity: 1;
            pointer-events: auto;

            transform: none;
            transition: none;
          }

        }

        @media (min-width: 1024px) {

          .bdi-admin-sidebar,
          .bdi-admin-sidebar.bdi-sidebar-open {
            width: 280px;
          }

        }

        /* ============================================
           REDUCED MOTION
           ============================================ */

        @media (prefers-reduced-motion: reduce) {

          .bdi-admin-sidebar,
          .bdi-floating-menu {
            transition: none;
          }

        }

      `}</style>

    </>
  );
}
