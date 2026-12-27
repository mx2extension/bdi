import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Mail,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ======================================================
// FETCH INVESTMENT PROPOSAL BY DATABASE ID
// ======================================================

async function getProposal(id: string) {
  // The route parameter is called slug, but its actual
  // value is the bigint ID from investment_opportunities.

  if (!/^[1-9]\d{0,18}$/.test(id)) {
    return null;
  }

  if (
    id.length === 19 &&
    id > "9223372036854775807"
  ) {
    return null;
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("investment_opportunities")
    .select("id, title, summary, category, location")
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error(
      `Investment proposal query failed: ${error.message} | Code: ${error.code}`
    );

    throw new Error(
      "Unable to load the investment proposal."
    );
  }

  return data;
}

// ======================================================
// PAGE METADATA
// ======================================================

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const item = await getProposal(slug);

  if (!item) {
    return {
      title: "Investment Proposal Unavailable",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title =
    `${item.title} | Investment Map`;

  const description = (
    item.summary ||
    `Explore the ${item.title} investment proposal from the Bauchi State Development Initiative.`
  )
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  return {
    title,
    description,

    alternates: {
      canonical: `/investment-map/${encodeURIComponent(slug)}`,
    },

    openGraph: {
      title,
      description,
      type: "article",
      images: [],
    },

    twitter: {
      card: "summary",
      title,
      description,
      images: [],
    },
  };
}

// ======================================================
// INVESTMENT PROPOSAL PAGE
// ======================================================

export default async function InvestmentDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const item = await getProposal(slug);

  if (!item) {
    notFound();
  }

  const proposalContent =
    typeof item.summary === "string"
      ? item.summary.trim()
      : "";

  const enquirySubject = encodeURIComponent(
    `Investment enquiry: ${item.title}`
  );

  return (
    <div className="min-h-screen bg-canvas pb-16 sm:pb-20">

      {/* ================================================
          BACK TO INVESTMENT MAP
      ================================================ */}

      <div className="mx-auto max-w-7xl px-5 pb-6 pt-7 sm:px-8 sm:pt-10">

        <Link
          href="/investment-map"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:underline"
        >

          <ArrowLeft className="h-4 w-4" />

          Back to Investment Map

        </Link>

      </div>

      {/* ================================================
          PROPOSAL HEADING
      ================================================ */}

      <header className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="border-b border-gray-200 pb-8 sm:pb-10">

          <p className="mb-5 text-sm font-semibold text-primary">

            Investment Map Series | KING&apos;S VIEW

          </p>

          <h1 className="max-w-5xl break-words font-serif text-3xl font-medium leading-tight text-primary-dark sm:text-4xl lg:text-5xl">

            {item.title}

          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-600">

            {item.category && (

              <span className="font-medium text-primary">

                {item.category}

              </span>

            )}

            {item.location && (

              <span className="inline-flex items-center gap-2">

                <MapPin className="h-4 w-4 text-primary" />

                {item.location}

              </span>

            )}

          </div>

        </div>

      </header>

      {/* ================================================
          PROPOSAL READING AREA
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">

        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">

          {/* ==========================================
              WRITTEN PROPOSAL CONTENT
          ========================================== */}

          <article className="min-w-0">

            <div className="max-w-3xl">

              <h2 className="mb-6 font-serif text-2xl font-medium text-primary-dark sm:text-3xl">

                Investment Proposal

              </h2>

              {proposalContent ? (

                <div className="whitespace-pre-wrap break-words text-base leading-[1.95] text-gray-700 sm:text-[17px]">

                  {proposalContent}

                </div>

              ) : (

                <div className="border border-gray-200 bg-[#fdfbf6] p-6">

                  <p className="text-sm leading-relaxed text-gray-600">

                    Further written information about this
                    proposal will be made available as it
                    is published.

                    Interested organisations and individuals
                    may contact BDI for additional information.

                  </p>

                </div>

              )}

              {/* ======================================
                  PROPOSAL ATTRIBUTION
              ====================================== */}

              <div className="mt-10 border-t border-gray-200 pt-6">

                <p className="text-xs font-medium text-gray-500">

                  Prepared by

                </p>

                <p className="mt-2 font-serif text-2xl font-medium text-primary-dark">

                  Chinemerem King

                </p>

                <p className="mt-2 text-sm text-gray-600">

                  KING&apos;S VIEW — Investment Map Series

                </p>

                <p className="mt-1 text-sm text-gray-600">

                  Bauchi State Development Initiative

                </p>

              </div>

            </div>

          </article>

          {/* ==========================================
              ENQUIRY SIDEBAR
          ========================================== */}

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">

            <div className="bg-primary-dark p-6 text-white sm:p-7">

              <h2 className="font-serif text-2xl leading-snug">

                Interested in this opportunity?

              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/75">

                Contact BDI to discuss this proposal,
                request further information or explore
                potential investment and strategic
                partnership arrangements.

              </p>

              <div className="mt-6 space-y-3">

                {/* Contact Page */}

                <Link
                  href="/contact"
                  className="flex w-full items-center justify-between gap-3 bg-accent px-4 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light"
                >

                  Enquire about this opportunity

                  <ArrowUpRight className="h-4 w-4 shrink-0" />

                </Link>

                {/* Direct Email */}

                <a
                  href={`mailto:info.bdi.invest@gmail.com?subject=${enquirySubject}`}
                  className="flex w-full items-center justify-between gap-3 border border-white/30 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >

                  Email BDI

                  <Mail className="h-4 w-4 shrink-0" />

                </a>

              </div>

            </div>

            {/* ========================================
                ABOUT KING'S VIEW
            ======================================== */}

            <div className="border border-gray-200 bg-[#fdfbf6] p-6">

              <h3 className="font-serif text-xl font-medium text-primary-dark">

                About KING&apos;S VIEW

              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">

                An investment research series exploring
                economic development opportunities,
                enterprise initiatives and strategic
                proposals for Bauchi State.

              </p>

              <Link
                href="/investment-map"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >

                Explore other proposals

                <ArrowUpRight className="h-4 w-4" />

              </Link>

            </div>

          </aside>

        </div>

      </section>

      {/* ================================================
          RESEARCH NOTE
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="border-t border-gray-200 pt-6">

          <p className="max-w-3xl text-xs leading-relaxed text-gray-500">

            This proposal is provided for information,
            research and discussion. Project feasibility,
            implementation and commercial arrangements
            are subject to further assessment and
            applicable approvals.

          </p>

        </div>

      </section>

    </div>
  );
}