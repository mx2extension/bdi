"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Wheat,
  Pickaxe,
  Mountain,
  Zap,
  Sun,
  Building2,
  Cpu,
  Factory,
  HeartPulse,
  GraduationCap,
  Truck,
  Droplets,
  House,
  Briefcase,
} from "lucide-react";

// ======================================================
// INVESTMENT PROPOSAL TYPE
// ======================================================

interface InvestmentOpportunity {
  id: string | number;
  title: string;
  category?: string | null;
  location?: string | null;
}

// ======================================================
// SECTOR COLOUR IDENTITIES
// ======================================================

function getCategoryColor(
  category?: string | null
): string {
  const value = (category || "").toLowerCase();

  if (
    value.includes("agric") ||
    value.includes("farming") ||
    value.includes("livestock")
  ) {
    return "#3F5E34";
  }

  if (
    value.includes("mineral") ||
    value.includes("mining")
  ) {
    return "#70503D";
  }

  if (
    value.includes("tourism") ||
    value.includes("hospitality")
  ) {
    return "#235C60";
  }

  if (
    value.includes("energy") ||
    value.includes("power") ||
    value.includes("solar")
  ) {
    return "#805B16";
  }

  if (
    value.includes("infrastructure") ||
    value.includes("transport") ||
    value.includes("housing") ||
    value.includes("logistics") ||
    value.includes("water")
  ) {
    return "#354B62";
  }

  if (
    value.includes("technology") ||
    value.includes("innovation") ||
    value.includes("digital")
  ) {
    return "#454364";
  }

  if (
    value.includes("manufacturing") ||
    value.includes("industrial")
  ) {
    return "#514A40";
  }

  if (value.includes("health")) {
    return "#376B62";
  }

  if (value.includes("education")) {
    return "#465B76";
  }

  return "#0F4C3A";
}

// ======================================================
// CONTEXTUAL PROPOSAL ICONS
// ======================================================

function matchIcon(value: string) {
  const text = value.toLowerCase();

  // Solar energy

  if (
    text.includes("solar") ||
    text.includes("photovoltaic")
  ) {
    return Sun;
  }

  // Water resources

  if (
    text.includes("water") ||
    text.includes("irrigation") ||
    text.includes("sanitation")
  ) {
    return Droplets;
  }

  // Transportation and logistics

  if (
    text.includes("transport") ||
    text.includes("logistics") ||
    text.includes("freight")
  ) {
    return Truck;
  }

  // Housing and real estate

  if (
    text.includes("housing") ||
    text.includes("real estate") ||
    text.includes("residential")
  ) {
    return House;
  }

  // Agriculture

  if (
    text.includes("agric") ||
    text.includes("farming") ||
    text.includes("livestock") ||
    text.includes("food processing") ||
    text.includes("agro")
  ) {
    return Wheat;
  }

  // Solid minerals and mining

  if (
    text.includes("mineral") ||
    text.includes("mining") ||
    text.includes("quarry") ||
    text.includes("limestone")
  ) {
    return Pickaxe;
  }

  // Tourism and hospitality

  if (
    text.includes("tourism") ||
    text.includes("hospitality") ||
    text.includes("resort") ||
    text.includes("heritage")
  ) {
    return Mountain;
  }

  // Energy

  if (
    text.includes("energy") ||
    text.includes("power") ||
    text.includes("electricity")
  ) {
    return Zap;
  }

  // Technology and innovation

  if (
    text.includes("technology") ||
    text.includes("digital") ||
    text.includes("innovation") ||
    text.includes("software")
  ) {
    return Cpu;
  }

  // Manufacturing

  if (
    text.includes("manufacturing") ||
    text.includes("industrial") ||
    text.includes("factory")
  ) {
    return Factory;
  }

  // Healthcare

  if (
    text.includes("health") ||
    text.includes("hospital") ||
    text.includes("medical")
  ) {
    return HeartPulse;
  }

  // Education

  if (
    text.includes("education") ||
    text.includes("school") ||
    text.includes("training")
  ) {
    return GraduationCap;
  }

  // Infrastructure

  if (
    text.includes("infrastructure") ||
    text.includes("construction") ||
    text.includes("urban")
  ) {
    return Building2;
  }

  return null;
}

// ======================================================
// SELECT PROPOSAL ICON
// ======================================================

function getProposalIcon(
  title: string,
  category?: string | null
) {
  return (
    matchIcon(title) ||
    matchIcon(category || "") ||
    Briefcase
  );
}

function getCategory(
  value?: string | null
): string {
  return value?.trim() || "";
}

// ======================================================
// INVESTMENT PROPOSAL GRID
// ======================================================

export default function InvestmentMapGrid({
  opportunities,
}: {
  opportunities: InvestmentOpportunity[];
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const categories = Array.from(
    new Set(
      opportunities
        .map((item) => getCategory(item.category))
        .filter(Boolean)
    )
  );

  const activeCategory =
    selectedCategory &&
    categories.includes(selectedCategory)
      ? selectedCategory
      : null;

  const filteredOpportunities = activeCategory
    ? opportunities.filter(
        (item) =>
          getCategory(item.category) === activeCategory
      )
    : opportunities;

  return (
    <div className="min-w-0">

      {/* ================================================
          COMPACT SECTOR FILTERS
      ================================================ */}

      <div className="mb-6 overflow-x-auto pb-2">

        <div className="flex w-max min-w-full items-center gap-2 md:w-full md:flex-wrap">

          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            aria-pressed={activeCategory === null}
            className={`shrink-0 whitespace-nowrap border px-4 py-3 text-sm font-semibold transition-colors ${
              activeCategory === null
                ? "border-primary bg-primary text-white"
                : "border-gray-200 bg-[#fdfbf6] text-primary-dark hover:border-primary"
            }`}
          >
            All sectors
          </button>

          {categories.map((category) => {

            const isActive =
              activeCategory === category;

            const categoryColor =
              getCategoryColor(category);

            return (

              <button
                key={category}
                type="button"
                onClick={() =>
                  setSelectedCategory(category)
                }
                aria-pressed={isActive}
                style={{
                  backgroundColor: isActive
                    ? categoryColor
                    : undefined,

                  borderColor: isActive
                    ? categoryColor
                    : undefined,
                }}
                className={`shrink-0 whitespace-nowrap border px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "border-gray-200 bg-[#fdfbf6] text-gray-700 hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </button>

            );
          })}

        </div>

      </div>

      {/* ================================================
          FILTER RESULTS
      ================================================ */}

      {activeCategory && (

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <p
            aria-live="polite"
            className="text-sm text-gray-600"
          >

            <span className="font-semibold text-primary-dark">
              {filteredOpportunities.length}
            </span>

            {" "}

            {filteredOpportunities.length === 1
              ? "proposal"
              : "proposals"}

            {" in "}

            <span className="font-medium text-primary-dark">
              {activeCategory}
            </span>

          </p>

          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className="text-sm font-semibold text-primary hover:underline"
          >
            View all sectors
          </button>

        </div>

      )}

      {/* ================================================
          INVESTMENT PROPOSAL CARDS
      ================================================ */}

      {filteredOpportunities.length > 0 ? (

        <div className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

          {filteredOpportunities.map((item) => {

            const proposalUrl =
              `/investment-map/${encodeURIComponent(
                String(item.id)
              )}`;

            const category =
              getCategory(item.category);

            const categoryColor =
              getCategoryColor(
                category || item.title
              );

            const ProposalIcon =
              getProposalIcon(
                item.title,
                category
              );

            return (

              <article
                key={item.id}
                style={{
                  backgroundColor: categoryColor,
                }}
                className="group flex min-h-[260px] min-w-0 flex-col justify-between p-6 text-white transition-shadow duration-300 hover:shadow-md sm:p-7"
              >

                <div>

                  {/* Proposal Icon and Category */}

                  <div className="mb-5 flex items-center justify-between gap-4">

                    <ProposalIcon
                      aria-hidden="true"
                      className="h-9 w-9 shrink-0 text-white"
                      strokeWidth={1.25}
                    />

                    {category && (

                      <p className="text-right text-xs font-medium text-[#F5F1E8]">
                        {category}
                      </p>

                    )}

                  </div>

                  {/* Proposal Title */}

                  <h3 className="font-serif text-2xl font-medium leading-snug text-white">

                    <Link
                      href={proposalUrl}
                      className="hover:underline hover:underline-offset-4"
                    >
                      {item.title}
                    </Link>

                  </h3>

                  {/* Proposal Location */}

                  {item.location && (

                    <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#F5F1E8]">

                      <MapPin className="mt-0.5 h-4 w-4 shrink-0" />

                      <span>
                        {item.location}
                      </span>

                    </div>

                  )}

                </div>

                {/* Proposal Actions */}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">

                  <Link
                    href={proposalUrl}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
                  >

                    Read proposal

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border border-white/60 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
                  >

                    Enquire

                    <ArrowUpRight className="h-3.5 w-3.5" />

                  </Link>

                </div>

              </article>

            );
          })}

        </div>

      ) : (

        <div className="border border-gray-200 bg-[#fdfbf6] px-6 py-12 text-center">

          <h3 className="font-serif text-xl text-primary-dark">
            No proposals available
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600">

            {activeCategory
              ? "There are currently no published proposals in this sector."
              : "Investment proposals will appear here as they are published."}

          </p>

          {activeCategory && (

            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="mt-5 text-sm font-semibold text-primary hover:underline"
            >
              Explore all sectors
            </button>

          )}

        </div>

      )}

    </div>
  );
}