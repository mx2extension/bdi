
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

import {
  Newspaper,
  Image,
  Briefcase,
  Heart,
  Users,
  FileText,
  Mail,
  MapPin,
  Monitor,
  Megaphone,
  ArrowUpRight,
  Plus,
  LayoutDashboard,
  Globe2,
  AlertCircle,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const now = new Date().toISOString();

  // ====================================================
  // FETCH DASHBOARD STATISTICS
  // ====================================================

  const [
    newsCount,
    heroCount,
    projectCount,
    impactCount,
    careerCount,
    newsletterCount,
    submissionCount,
    galleryCount,
    investmentMapCount,
    advertisingCount,
    advertisingEnquiryCount,
    activeAdvertisingCount,
    newAdvertisingEnquiryCount,
  ] = await Promise.all([
    supabase
      .from("news")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("hero_slides")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("projects")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("impact_stories")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("careers")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("newsletter_subscriptions")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("contact_submissions")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("gallery")
      .select("id", { count: "exact", head: true }),

    // INVESTMENT MAP — CORRECT SUPABASE TABLE
    supabase
      .from("investment_opportunities")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("advertising_campaigns")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("advertising_enquiries")
      .select("id", { count: "exact", head: true }),

    supabase
      .from("advertising_campaigns")
      .select("id", { count: "exact", head: true })
      .eq("status", "active")
      .eq("is_active", true)
      .or(`starts_at.is.null,starts_at.lte.${now}`)
      .or(`ends_at.is.null,ends_at.gt.${now}`),

    supabase
      .from("advertising_enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  // ====================================================
  // CONTENT MANAGEMENT
  // ====================================================

  const contentCards = [
    {
      title: "News Articles",
      count: newsCount.count,
      error: newsCount.error,
      href: "/admin/news",
      icon: Newspaper,
      description:
        "Manage news and editorial publications.",
    },
    {
      title: "Hero Slides",
      count: heroCount.count,
      error: heroCount.error,
      href: "/admin/hero",
      icon: Image,
      description:
        "Manage homepage featured content.",
    },
    {
      title: "Projects",
      count: projectCount.count,
      error: projectCount.error,
      href: "/admin/projects",
      icon: Briefcase,
      description:
        "Manage development projects.",
    },
    {
      title: "Impact Stories",
      count: impactCount.count,
      error: impactCount.error,
      href: "/admin/impact",
      icon: Heart,
      description:
        "Manage development impact stories.",
    },
    {
      title: "Careers",
      count: careerCount.count,
      error: careerCount.error,
      href: "/admin/careers",
      icon: Users,
      description:
        "Manage career opportunities.",
    },
    {
      title: "Gallery",
      count: galleryCount.count,
      error: galleryCount.error,
      href: "/admin/gallery",
      icon: Image,
      description:
        "Manage photographs and visual content.",
    },
    {
      title: "Investment Map",
      count: investmentMapCount.count,
      error: investmentMapCount.error,
      href: "/admin/investment-map",
      icon: MapPin,
      description:
        "Manage mapped investment opportunities.",
    },
  ];

  // ====================================================
  // COMMUNICATIONS & ENGAGEMENT
  // ====================================================

  const communicationCards = [
    {
      title: "Newsletter Subscribers",
      count: newsletterCount.count,
      error: newsletterCount.error,
      href: "/admin/newsletter",
      icon: Mail,
      description:
        "Manage newsletter subscriptions.",
    },
    {
      title: "Contact Submissions",
      count: submissionCount.count,
      error: submissionCount.error,
      href: "/admin/submissions",
      icon: FileText,
      description:
        "Review incoming website enquiries.",
    },
  ];

  // ====================================================
  // ADVERTISING MANAGEMENT
  // ====================================================

  const advertisingCards = [
    {
      title: "Advertising Campaigns",
      count: advertisingCount.count,
      error: advertisingCount.error,
      href: "/admin/advertising",
      icon: Monitor,
      description:
        "Manage advertisements, placements and campaign schedules.",
    },
    {
      title: "Advertising Enquiries",
      count: advertisingEnquiryCount.count,
      error: advertisingEnquiryCount.error,
      href: "/admin/advertising/enquiries",
      icon: Megaphone,
      description:
        "Review commercial enquiries and sponsorship requests.",
    },
  ];

  // ====================================================
  // OVERVIEW STATISTICS
  // ====================================================

  const overviewCards = [
    {
      title: "Total Content Records",
      count:
        newsCount.error ||
        projectCount.error ||
        impactCount.error
          ? null
          : (newsCount.count ?? 0) +
            (projectCount.count ?? 0) +
            (impactCount.count ?? 0),
      icon: Newspaper,
    },
    {
      title: "Newsletter Subscribers",
      count: newsletterCount.error
        ? null
        : newsletterCount.count,
      icon: Mail,
    },
    {
      title: "Visible Active Campaigns",
      count: activeAdvertisingCount.error
        ? null
        : activeAdvertisingCount.count,
      icon: Monitor,
    },
    {
      title: "New Advertising Enquiries",
      count: newAdvertisingEnquiryCount.error
        ? null
        : newAdvertisingEnquiryCount.count,
      icon: Megaphone,
    },
  ];

  const advertisingAccessUnavailable = Boolean(
    advertisingCount.error ||
    advertisingEnquiryCount.error ||
    activeAdvertisingCount.error ||
    newAdvertisingEnquiryCount.error
  );

  function formatCount(count: number | null) {
    return count === null
      ? "—"
      : count.toLocaleString("en-NG");
  }

  return (
    <div className="space-y-10 pb-12 pt-8">

      {/* ==============================================
          DASHBOARD HEADER
          ============================================== */}

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

        <div>

          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">

            <LayoutDashboard size={15} />

            BDI Administration

          </div>

          <h1 className="font-serif text-3xl font-semibold text-gray-900 md:text-4xl">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your website, publications,
            communications and commercial activities.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-gray-200 bg-white px-4 py-3 text-xs font-semibold text-gray-700 transition hover:border-primary hover:text-primary"
          >

            <Globe2 size={15} />

            View Website

            <ArrowUpRight size={13} />

          </Link>

          <Link
            href="/admin/news/new"
            className="inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-xs font-semibold text-white transition hover:bg-primary-dark"
          >

            <Plus size={16} />

            Add Content

          </Link>

        </div>

      </div>

      {/* ==============================================
          OVERVIEW STATISTICS
          ============================================== */}

      <section
        aria-label="Dashboard overview"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >

        {overviewCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="border border-gray-200 bg-white p-6"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-10 w-10 items-center justify-center bg-[#EAF3EE] text-primary">

                  <Icon
                    size={20}
                    strokeWidth={1.6}
                  />

                </div>

                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Overview
                </span>

              </div>

              <p className="mt-6 text-3xl font-semibold tabular-nums text-gray-900">

                {formatCount(card.count)}

              </p>

              <p className="mt-2 text-xs font-medium text-gray-500">

                {card.title}

              </p>

            </div>
          );
        })}

      </section>

      {/* ==============================================
          CONTENT MANAGEMENT
          ============================================== */}

      <section>

        <div className="mb-5">

          <h2 className="font-serif text-2xl font-semibold text-gray-900">
            Content Management
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage the information published
            across the BDI platform.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {contentCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group border border-gray-200 bg-white p-6 transition hover:border-primary"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center bg-[#EAF3EE] text-primary">

                    <Icon
                      size={22}
                      strokeWidth={1.6}
                    />

                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-gray-400 transition group-hover:text-primary"
                  />

                </div>

                <p className="mt-5 text-3xl font-semibold tabular-nums text-gray-900">

                  {card.error
                    ? "—"
                    : formatCount(card.count)}

                </p>

                <h3 className="mt-2 text-sm font-semibold text-gray-900">

                  {card.title}

                </h3>

                <p className="mt-2 text-xs leading-relaxed text-gray-500">

                  {card.description}

                </p>

                {card.error && (
                  <p className="mt-3 text-xs text-amber-700">
                    Count unavailable
                  </p>
                )}

              </Link>
            );
          })}

        </div>

      </section>

      {/* ==============================================
          COMMUNICATIONS & ENGAGEMENT
          ============================================== */}

      <section>

        <div className="mb-5">

          <h2 className="font-serif text-2xl font-semibold text-gray-900">
            Communications & Engagement
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage subscriptions and incoming
            communications.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {communicationCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group flex items-start gap-5 border border-gray-200 bg-white p-6 transition hover:border-primary"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#EAF3EE] text-primary">

                  <Icon
                    size={23}
                    strokeWidth={1.6}
                  />

                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-3xl font-semibold tabular-nums text-gray-900">

                    {card.error
                      ? "—"
                      : formatCount(card.count)}

                  </p>

                  <h3 className="mt-2 text-sm font-semibold text-gray-900">

                    {card.title}

                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-gray-500">

                    {card.description}

                  </p>

                  {card.error && (
                    <p className="mt-3 text-xs text-amber-700">
                      Count unavailable
                    </p>
                  )}

                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-gray-400 transition group-hover:text-primary"
                />

              </Link>
            );
          })}

        </div>

      </section>

      {/* ==============================================
          ADVERTISING & MONETISATION
          ============================================== */}

      <section>

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>

            <h2 className="font-serif text-2xl font-semibold text-gray-900">
              Advertising & Monetisation
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage commercial partnerships,
              advertising campaigns and enquiries.
            </p>

          </div>

          <Link
            href="/advertise"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
          >

            View Advertising Page

            <ArrowUpRight size={15} />

          </Link>

        </div>

        {advertisingAccessUnavailable && (

          <div className="mb-5 flex items-start gap-3 border border-amber-200 bg-amber-50 p-4">

            <AlertCircle
              size={18}
              className="shrink-0 text-amber-700"
            />

            <div>

              <p className="text-sm font-semibold text-amber-900">
                Advertising access requires configuration
              </p>

              <p className="mt-1 text-xs leading-relaxed text-amber-800">
                Some advertising records cannot
                currently be retrieved. Verify
                database permissions and
                administrative access.
              </p>

            </div>

          </div>

        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {advertisingCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group border border-[#285C49] bg-[#092E22] p-7 text-white transition hover:bg-[#0F4C3A]"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center border border-white/15 bg-white/5 text-[#D4AF37]">

                    <Icon
                      size={24}
                      strokeWidth={1.6}
                    />

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-white/50 transition group-hover:text-[#D4AF37]"
                  />

                </div>

                <p className="mt-6 text-4xl font-semibold tabular-nums text-white">

                  {card.error
                    ? "—"
                    : formatCount(card.count)}

                </p>

                <h3 className="mt-3 text-base font-semibold">

                  {card.title}

                </h3>

                <p className="mt-2 text-xs leading-relaxed text-white/65">

                  {card.description}

                </p>

                <div className="mt-6 border-t border-white/10 pt-4">

                  <span className="text-xs font-medium text-[#D4AF37]">

                    Manage records

                  </span>

                </div>

              </Link>
            );
          })}

        </div>

      </section>

      {/* ==============================================
          ADMIN FOOTER
          ============================================== */}

      <div className="border-t border-gray-200 pt-5">

        <p className="text-xs text-gray-400">
          BDI Administration Portal · Bauchi State
          Development Initiative
        </p>

      </div>

    </div>
  );
}
