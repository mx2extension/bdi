import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import InvestmentMapGrid from "./InvestmentMapGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Investment Map Series | KING'S VIEW",

  description:
    "Explore research-driven investment proposals, economic opportunities and strategic development frameworks for Bauchi State.",
};

// ======================================================
// INVESTMENT MAP SERIES
// ======================================================

export default async function InvestmentMapPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("investment_opportunities")
    .select("id, title, category, location")
    .eq("is_published", true)
    .order("sort_order");

  const opportunities = data || [];

  return (
    <div className="min-h-screen bg-canvas pb-16 sm:pb-20">

      {/* ================================================
          INVESTMENT MAP HEADING
      ================================================ */}

      <header className="mx-auto max-w-7xl px-5 pb-8 pt-7 sm:px-8 sm:pb-10 sm:pt-10">

        <Link
          href="/investments"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >

          <ArrowLeft className="h-4 w-4" />

          Investment overview

        </Link>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <div className="max-w-4xl">

            <h1 className="font-serif text-4xl font-medium leading-tight text-primary-dark sm:text-5xl lg:text-6xl">
              Investment Map Series
            </h1>

            <p className="mt-3 font-serif text-xl font-medium text-primary sm:text-2xl">
              KING&apos;S VIEW
            </p>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">

              A collection of research-driven investment
              proposals and development opportunities identified
              through the Bauchi State Development Initiative.

              Explore our perspectives on enterprise,
              economic growth and strategic development
              across Bauchi State.

            </p>

          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >

            Investment enquiries

            <ArrowUpRight className="h-4 w-4" />

          </Link>

        </div>

      </header>

      {/* ================================================
          INVESTMENT PROPOSAL DIRECTORY
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">

          <h2 className="font-serif text-2xl font-medium text-primary-dark sm:text-3xl">
            Investment Proposals
          </h2>

          {!error && (

            <p className="text-sm text-gray-600">

              <span className="font-semibold text-primary-dark">
                {opportunities.length}
              </span>

              {" "}

              {opportunities.length === 1
                ? "published proposal"
                : "published proposals"}

            </p>

          )}

        </div>

        {error ? (

          <div
            role="alert"
            className="border border-gray-200 bg-[#fdfbf6] p-10 text-center"
          >

            <h3 className="font-serif text-xl text-primary-dark">
              Investment proposals temporarily unavailable
            </h3>

            <p className="mt-3 text-sm text-gray-600">
              Please refresh the page or check back shortly.
            </p>

          </div>

        ) : (

          <InvestmentMapGrid
            opportunities={opportunities}
          />

        )}

      </section>

      {/* ================================================
          ABOUT THE INVESTMENT MAP SERIES
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16">

        <div className="grid gap-8 border border-gray-200 bg-[#fdfbf6] p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">

          <div>

            <h2 className="font-serif text-2xl font-medium text-primary-dark sm:text-3xl">
              About the Investment Map Series
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">

              Through KING&apos;S VIEW, BDI identifies and
              explores potential investment opportunities,
              economic development concepts and strategic
              initiatives relevant to Bauchi State.

            </p>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">

              These proposals are intended to encourage
              informed discussion, institutional collaboration
              and further exploration by interested investors,
              enterprises and development partners.

            </p>

          </div>

          <div className="lg:border-l lg:border-gray-200 lg:pl-8">

            <h3 className="font-serif text-xl font-medium text-primary-dark">
              Interested in an opportunity?
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">

              Contact BDI to discuss a published proposal,
              request further information or explore potential
              collaboration.

            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >

              Contact BDI

              <ArrowUpRight className="h-4 w-4" />

            </Link>

          </div>

        </div>

        <p className="mt-5 max-w-4xl text-xs leading-relaxed text-gray-500">

          Published proposals are provided for research,
          information and discussion. Their feasibility and
          implementation are subject to further assessment,
          applicable approvals and commercial arrangements.

        </p>

      </section>

    </div>
  );
}