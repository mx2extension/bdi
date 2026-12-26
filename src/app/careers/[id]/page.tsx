import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  Wifi,
} from "lucide-react";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

async function getJob(id: string) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("careers")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .eq("review_status", "approved")
    .maybeSingle();

  if (
    data?.application_deadline &&
    new Date(data.application_deadline).getTime() <=
      Date.now()
  ) {
    return null;
  }

  return data;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) {
    return {
      title: "Vacancy Unavailable",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: job.title,
    description: job.description?.slice(0, 155),
  };
}

function safeWebsite(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export default async function CareerDetailPage({
  params,
}: Props) {
  const { id } = await params;
  const job = await getJob(id);

  if (!job) notFound();

  const employer =
    job.employer_name ||
    "Bauchi State Development Initiative";

  const isExternal = job.job_source === "external";

  const employerWebsite = safeWebsite(
    job.employer_website
  );

  const applicationWebsite = safeWebsite(
    job.application_url
  );

  const hasApplicationContact =
    applicationWebsite ||
    job.application_email ||
    job.application_phone;

  return (
    <div className="min-h-screen bg-[#f7f5ef] pb-16 pt-32 sm:pt-36">

      <div className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* BACK NAVIGATION */}

        <Link
          href="/careers"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          All Employment Opportunities
        </Link>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">

          {/* MAIN JOB CONTENT */}

          <article className="min-w-0 rounded-lg border border-gray-200 bg-[#fdfbf6] p-6 sm:p-8">

            {/* COMPACT EMPLOYER AND JOB TITLE */}

            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#e7ece4] text-primary">

                {isExternal ? (
                  <Building2 className="h-5 w-5" />
                ) : (
                  <span className="text-xs font-bold">
                    BDI
                  </span>
                )}

              </div>

              <div className="min-w-0">
                <p className="break-words text-sm font-semibold text-gray-700">
                  {employer}
                </p>

                {job.department && (
                  <p className="mt-1 text-xs text-gray-500">
                    {job.department}
                  </p>
                )}
              </div>

            </div>

            <h1 className="break-words font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
              {job.title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-600">

              {job.location && (
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
              )}

              {job.type && (
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  {job.type}
                </span>
              )}

              {job.workplace_type && (
                <span className="inline-flex items-center gap-2">
                  <Wifi className="h-4 w-4" />
                  {job.workplace_type}
                </span>
              )}

            </div>

            {/* QUICK APPLICATION ON MOBILE */}

            {hasApplicationContact && (
              <a
                href="#apply"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white lg:hidden"
              >
                Apply for this position
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {/* JOB DESCRIPTION */}

            <section className="mt-8 border-t border-gray-200 pt-7">

              <h2 className="mb-4 font-serif text-2xl text-primary-dark">
                Job Description
              </h2>

              <p className="whitespace-pre-wrap break-words text-sm leading-8 text-gray-700 sm:text-base">
                {job.description ||
                  "Contact the employer for more information."}
              </p>

            </section>

            {/* REQUIREMENTS */}

            {Array.isArray(job.requirements) &&
              job.requirements.filter(Boolean).length > 0 && (
                <section className="mt-9">

                  <h2 className="mb-5 font-serif text-2xl text-primary-dark">
                    Requirements
                  </h2>

                  <ul className="list-outside list-disc space-y-3 pl-5 text-sm leading-relaxed text-gray-700 sm:text-base">

                    {job.requirements
                      .filter(Boolean)
                      .map(
                        (
                          requirement: string,
                          index: number
                        ) => (
                          <li key={index}>
                            {requirement}
                          </li>
                        )
                      )}

                  </ul>

                </section>
              )}

            {/* APPLICATION INSTRUCTIONS */}

            {job.application_instructions && (
              <section className="mt-9">

                <h2 className="mb-4 font-serif text-2xl text-primary-dark">
                  How to Apply
                </h2>

                <p className="whitespace-pre-wrap break-words text-sm leading-8 text-gray-700 sm:text-base">
                  {job.application_instructions}
                </p>

              </section>
            )}

          </article>

          {/* APPLICATION SIDEBAR */}

          <aside
            id="apply"
            className="min-w-0 scroll-mt-32 space-y-5 lg:sticky lg:top-28"
          >

            <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-6">

              <h2 className="font-serif text-2xl text-primary-dark">
                Apply for this job
              </h2>

              {job.application_deadline && (
                <div className="mt-5 flex items-start gap-3 rounded-md bg-[#eeeee5] p-4">

                  <CalendarDays className="h-5 w-5 shrink-0 text-primary" />

                  <div>
                    <p className="text-xs text-gray-500">
                      Application Deadline
                    </p>

                    <p className="mt-1 text-sm font-semibold text-primary-dark">
                      {new Date(
                        job.application_deadline
                      ).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {isExternal
                  ? "Applications are handled directly by the recruiting organisation."
                  : "Contact BDI for information about applying for this position."}
              </p>

              <div className="mt-5 space-y-3">

                {applicationWebsite && (
                  <a
                    href={applicationWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-md bg-primary px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Apply Online

                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                )}

                {job.application_email && (
                  <a
                    href={`mailto:${job.application_email}`}
                    className="flex items-center justify-between gap-3 rounded-md border border-gray-300 px-4 py-3.5 text-sm font-medium text-primary hover:bg-gray-50"
                  >
                    Apply by Email
                    <Mail className="h-4 w-4 shrink-0" />
                  </a>
                )}

                {job.application_phone && (
                  <a
                    href={`tel:${job.application_phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center justify-between gap-3 rounded-md border border-gray-300 px-4 py-3.5 text-sm font-medium text-primary hover:bg-gray-50"
                  >
                    Contact Employer
                    <Phone className="h-4 w-4 shrink-0" />
                  </a>
                )}

                {!isExternal && !hasApplicationContact && (
                  <Link
                    href="/contact"
                    className="flex items-center justify-between gap-3 rounded-md bg-primary px-4 py-3.5 text-sm font-semibold text-white"
                  >
                    Enquire about this position

                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}

              </div>

            </section>

            {/* EMPLOYER INFORMATION */}

            <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-6">

              <h2 className="font-serif text-xl text-primary-dark">
                Employer
              </h2>

              <p className="mt-3 break-words text-sm font-medium text-gray-800">
                {employer}
              </p>

              {employerWebsite && (
                <a
                  href={employerWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  Visit Employer Website

                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

            </section>

            {/* APPLICANT SAFETY */}

            {isExternal && (
              <div className="rounded-md bg-[#eeeee5] p-4 text-xs leading-relaxed text-gray-600">

                BDI provides employment information and
                opportunities. Always verify employers
                independently and report suspicious vacancies
                through our{" "}

                <Link
                  href="/contact"
                  className="font-semibold text-primary underline"
                >
                  contact page
                </Link>

                .

              </div>
            )}

          </aside>

        </div>
      </div>
    </div>
  );
}