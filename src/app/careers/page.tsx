import type { Metadata } from "next";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { resolveAdvertisements } from "@/lib/advertising";

import JobFilters from "@/components/careers/JobFilters";
import AdSlot from "@/components/AdSlot";

import {
  Plus,
  KeyRound,
  Target,
  TrendingUp,
  Shield,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers & Employment Opportunities",
  description:
    "Explore employment, professional and career opportunities across Bauchi State, Nigeria and beyond through the Bauchi State Development Initiative.",
};

export default async function CareersPage() {
  const supabase = await createClient();

  const [careersRes, advertisements] = await Promise.all([
    supabase
      .from("careers")
      .select("*")
      .eq("is_published", true)
      .eq("review_status", "approved")
      .order("created_at", {
        ascending: false,
      }),

    resolveAdvertisements([
      "opportunities_leaderboard",
    ]),
  ]);

  const { data, error } = careersRes;

  const careers = (data || []).filter(
    (job) =>
      !job.application_deadline ||
      new Date(job.application_deadline).getTime() >
        Date.now()
  );

  const careersAd =
    advertisements.opportunities_leaderboard;

  const hasCareersAd = Boolean(
    careersAd?.enabled &&
      (careersAd.directAd || careersAd.slotId)
  );

  return (
    <div className="min-h-screen bg-[#f7f5ef] pb-16 pt-6 sm:pt-8">

      {/* =========================================
          CAREERS HEADING
      ========================================= */}

      <section className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <div>
            <h1 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl lg:text-5xl">
              Careers & Opportunities
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Discover employment opportunities from BDI
              and organisations across Bauchi, Nigeria
              and beyond.
            </p>
          </div>

          {/* Employer Controls */}

          <div className="flex flex-wrap items-center gap-3">

            <Link
              href="/careers/post-job"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <Plus className="h-4 w-4" />
              Post a Vacancy
            </Link>

            <Link
              href="/careers/manage-job"
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-white"
            >
              <KeyRound className="h-4 w-4" />
              Manage Vacancy
            </Link>

          </div>
        </div>

        {/* =========================================
            JOB SEARCH AND LISTINGS
        ========================================= */}

        {error ? (
          <div
            role="alert"
            className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-12 text-center"
          >
            <h2 className="font-serif text-xl text-primary-dark">
              Opportunities temporarily unavailable
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Please refresh the page or check back shortly.
            </p>
          </div>
        ) : (
          <JobFilters careers={careers} />
        )}

        {/* =========================================
            DYNAMIC ADVERTISEMENT
        ========================================= */}

        {hasCareersAd && careersAd && (
          <div className="mt-8 empty:hidden">
            <AdSlot {...careersAd} />
          </div>
        )}

      </section>

      {/* =========================================
          WORKING AT BDI
      ========================================= */}

      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">

        <div className="mb-7">
          <h2 className="font-serif text-2xl text-primary-dark sm:text-3xl">
            Working at BDI
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Contribute to sustainable economic development
            and meaningful change in Bauchi State.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">

          {[
            {
              icon: Target,
              title: "Meaningful Impact",
              description:
                "Contribute to initiatives that support economic development and improve opportunities for communities.",
            },
            {
              icon: TrendingUp,
              title: "Professional Growth",
              description:
                "Develop your skills through practical experience, collaboration and development-focused work.",
            },
            {
              icon: Shield,
              title: "Supportive Environment",
              description:
                "Work with people committed to responsible leadership and sustainable development.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-6"
              >
                <Icon className="mb-4 h-6 w-6 text-primary" />

                <h3 className="font-serif text-xl text-primary-dark">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </article>
            );
          })}

        </div>
      </section>

      {/* =========================================
          BDI TALENT NETWORK
      ========================================= */}

      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">

        <div className="flex flex-col justify-between gap-6 rounded-lg bg-primary-dark p-7 text-white sm:p-9 lg:flex-row lg:items-center">

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl">
              Join the BDI talent network
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
              Interested in working directly with BDI?
              Contact our team to express your interest
              in future opportunities.
            </p>
          </div>

          <a
            href="mailto:info.bdi.invest@gmail.com?subject=Join%20BDI%20Talent%20Network"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light"
          >
            Express Interest
            <ArrowRight className="h-4 w-4" />
          </a>

        </div>
      </section>

    </div>
  );
}