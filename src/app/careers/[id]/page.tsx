import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Briefcase,
  Mail,
  Phone,
  CalendarDays,
  Wifi,
  Building2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { resolveAdvertisements } from "@/lib/advertising";

import AdSlot from "@/components/AdSlot";

import {
  InclusionBadge,
  InclusionDetails,
} from "@/components/careers/InclusionFields";

import { normalizeInclusion } from "@/lib/career-inclusion";

// ======================================================
// FETCH APPROVED OPPORTUNITY
// ======================================================

async function getCareer(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("careers")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .eq("review_status", "approved")
    .single();

  if (error || !data) return null;

  if (data.application_deadline) {
    const deadline = new Date(
      data.application_deadline
    ).getTime();

    if (
      !Number.isFinite(deadline) ||
      deadline <= Date.now()
    ) {
      return null;
    }
  }

  return data;
}

// ======================================================
// HELPERS
// ======================================================

function safeWebUrl(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol)
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function formatDate(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);

  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
}

// ======================================================
// PAGE METADATA
// ======================================================

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const job = await getCareer(id);

  if (!job) {
    return {
      title: "Opportunity unavailable",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${job.title} — Careers`,

    description: (
      job.description ||
      `Explore the ${job.title} opportunity on BDI.`
    ).slice(0, 160),

    alternates: {
      canonical: `/careers/${id}`,
    },
  };
}

// ======================================================
// CAREER DETAILS PAGE
// ======================================================

export default async function CareerDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const job = await getCareer(id);

  if (!job) notFound();

  // ====================================================
  // ADVERTISING
  // ====================================================

  const advertisements = await resolveAdvertisements([
    "opportunities_leaderboard",
  ]);

  const careersAd =
    advertisements.opportunities_leaderboard;

  const hasCareersAd = Boolean(
    careersAd?.enabled &&
      (careersAd.directAd || careersAd.slotId)
  );

  // ====================================================
  // OPPORTUNITY DETAILS
  // ====================================================

  const inclusion = normalizeInclusion(job);

  const employer =
    job.employer_name ||
    (job.job_source === "external"
      ? "External employer"
      : "Bauchi State Development Initiative");

  const deadline = formatDate(
    job.application_deadline
  );

  const employerWebsite = safeWebUrl(
    job.employer_website
  );

  const applicationUrl = safeWebUrl(
    job.application_url
  );

  const applicationEmail =
    typeof job.application_email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      job.application_email.trim()
    )
      ? job.application_email.trim()
      : "";

  const applicationPhone =
    typeof job.application_phone === "string"
      ? job.application_phone.replace(/[^\d+]/g, "")
      : "";

  const hasApplicationMethod = Boolean(
    applicationUrl ||
      applicationEmail ||
      applicationPhone
  );

  const applicationButton =
    "flex w-full items-center justify-between gap-3 rounded-md border border-gray-200 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary";

  return (
    <div className="min-h-screen bg-canvas px-4 pb-16 pt-6 sm:px-6 sm:pt-8">

      <div className="mx-auto max-w-6xl">

        {/* =============================================
            BACK TO OPPORTUNITIES
        ============================================= */}

        <Link
          href="/careers"
          className="mb-6 inline-flex items-center gap-2 text-sm text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          All opportunities
        </Link>

        {/* =============================================
            COMPACT OPPORTUNITY HEADING
        ============================================= */}

        <header className="mb-8 space-y-4">

          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">

            <Building2 className="h-4 w-4 text-primary" />

            {employerWebsite ? (
              <a
                href={employerWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary hover:underline"
              >
                {employer}
              </a>
            ) : (
              <span>{employer}</span>
            )}

          </div>

          <h1 className="max-w-4xl font-serif text-3xl leading-tight text-primary-dark sm:text-5xl">
            {job.title}
          </h1>

          <InclusionBadge value={inclusion} />

          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-600">

            {job.location && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {job.location}
              </span>
            )}

            {job.type && (
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                {job.type}
              </span>
            )}

            {job.workplace_type && (
              <span className="inline-flex items-center gap-2">
                <Wifi className="h-4 w-4 text-primary" />
                {job.workplace_type}
              </span>
            )}

            {deadline && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-primary" />
                Closes {deadline}
              </span>
            )}

          </div>

        </header>

        {/* =============================================
            OPPORTUNITY CONTENT
        ============================================= */}

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">

          <article className="min-w-0 space-y-6">

            {/* Job Description */}

            <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">

              <h2 className="mb-4 font-serif text-2xl text-primary-dark">
                About the opportunity
              </h2>

              <p className="whitespace-pre-wrap break-words leading-relaxed text-gray-700">
                {job.description ||
                  "Contact the employer for further information."}
              </p>

            </section>

            {/* Requirements */}

            {Array.isArray(job.requirements) &&
              job.requirements.length > 0 && (

                <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">

                  <h2 className="mb-4 font-serif text-2xl text-primary-dark">
                    Requirements
                  </h2>

                  <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-gray-700">

                    {job.requirements.map(
                      (requirement: string, index: number) => (
                        <li key={index}>
                          {requirement}
                        </li>
                      )
                    )}

                  </ul>

                </section>

              )}

            {/* Disability Inclusion */}

            <InclusionDetails value={inclusion} />

            {/* Application Instructions */}

            {job.application_instructions && (

              <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7">

                <h2 className="mb-4 font-serif text-2xl text-primary-dark">
                  How to apply
                </h2>

                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-700">
                  {job.application_instructions}
                </p>

              </section>

            )}

          </article>

          {/* =============================================
              APPLICATION SIDEBAR
          ============================================= */}

          <aside className="space-y-5 lg:sticky lg:top-28">

            <section className="space-y-4 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5">

              <h2 className="font-serif text-xl text-primary-dark">
                Apply for this opportunity
              </h2>

              {deadline && (
                <p className="text-sm text-gray-600">
                  Application deadline: {deadline}
                </p>
              )}

              {/* Online Application */}

              {applicationUrl && (
                <a
                  href={applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
                >
                  Apply online

                  <ArrowUpRight className="h-4 w-4" />

                </a>
              )}

              {/* Email Application */}

              {applicationEmail && (
                <a
                  href={`mailto:${encodeURIComponent(
                    applicationEmail
                  ).replace(/%40/g, "@")}`}
                  className={applicationButton}
                >
                  Apply by email

                  <Mail className="h-4 w-4" />

                </a>
              )}

              {/* Telephone Application */}

              {applicationPhone && (
                <a
                  href={`tel:${applicationPhone}`}
                  className={applicationButton}
                >
                  Contact employer

                  <Phone className="h-4 w-4" />

                </a>
              )}

              {/* BDI Opportunities Without Application Details */}

              {!hasApplicationMethod &&
                job.job_source !== "external" && (

                  <Link
                    href="/contact"
                    className={applicationButton}
                  >
                    Contact BDI

                    <ArrowUpRight className="h-4 w-4" />

                  </Link>

                )}

              {/* External Opportunities Without Application Details */}

              {!hasApplicationMethod &&
                job.job_source === "external" && (

                  <p className="text-sm text-gray-600">
                    Please refer to the application instructions
                    or employer&apos;s website.
                  </p>

                )}

              {/* Accessibility Information */}

              {inclusion.disability_inclusive && (

                <p className="rounded-md bg-primary/5 p-3 text-xs leading-relaxed text-primary-dark">
                  Applicants with disabilities may contact the
                  employer to discuss accessibility arrangements
                  during recruitment and employment.
                </p>

              )}

            </section>

            {/* Applicant Safety Notice */}

            <p className="px-1 text-xs leading-relaxed text-gray-500">
              Verify employer information before applying.
              Never pay recruitment fees or provide sensitive
              financial information to an unverified employer.
            </p>

          </aside>

        </div>

        {/* =============================================
            DYNAMIC ADVERTISEMENT
        ============================================= */}

        {hasCareersAd && careersAd && (

          <div className="mt-8 empty:hidden">

            <AdSlot {...careersAd} />

          </div>

        )}

      </div>

    </div>
  );
}