import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

import {
  Plus,
  Pencil,
  Briefcase,
  Building2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import CareerActions from "@/components/CareerActions";
import EmployerSubmissions from "@/components/EmployerSubmissions";

export const dynamic = "force-dynamic";

export default async function AdminCareersPage() {
  const supabase = await createClient();

  // Reuse the existing BDI admin login.

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: isAdmin } = await supabase.rpc(
    "bdi_is_career_admin"
  );

  if (!isAdmin) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <h2 className="font-serif text-xl text-red-800">
          Administrator Access Required
        </h2>

        <p className="mt-2 text-sm text-red-700">
          Your existing account is not authorised to manage
          BDI careers. Confirm that your admin email was
          correctly registered in the Supabase SQL.
        </p>
      </div>
    );
  }

  // Fetch existing career records.

  const { data, error } = await supabase
    .from("careers")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  const careers = data || [];

  const internal = careers.filter(
    (job) => job.job_source !== "external"
  );

  const external = careers.filter(
    (job) => job.job_source === "external"
  );

  const published = careers.filter(
    (job) =>
      job.is_published === true &&
      job.review_status === "approved" &&
      (
        !job.application_deadline ||
        new Date(job.application_deadline).getTime() >
          Date.now()
      )
  );

  const publishedExternal = published.filter(
    (job) => job.job_source === "external"
  );

  const stats = [
    {
      label: "BDI Vacancies",
      count: internal.length,
      icon: Briefcase,
    },
    {
      label: "External Vacancies",
      count: external.length,
      icon: Building2,
    },
    {
      label: "Published",
      count: published.length,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-9">

      {/* =========================================
          PAGE HEADER
      ========================================= */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-primary-dark">
            Careers & Opportunities
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Manage BDI vacancies, employer submissions
            and external employment opportunities.
          </p>
        </div>

        <Link
          href="/admin/careers/new"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          <Plus className="h-4 w-4" />
          Add BDI Vacancy
        </Link>
      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Unable to load careers: {error.message}
        </div>
      )}

      {/* =========================================
          DASHBOARD STATISTICS
      ========================================= */}

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5"
            >
              <Icon className="mb-5 h-6 w-6 text-primary" />

              <p className="text-3xl font-semibold text-primary-dark">
                {item.count}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* =========================================
          EMPLOYER SUBMISSIONS
          Approvals, rejections, updates and recovery
      ========================================= */}

      <EmployerSubmissions />

      {/* =========================================
          INTERNAL BDI VACANCIES
      ========================================= */}

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl text-primary-dark">
            BDI Vacancies
          </h2>

          <span className="text-sm text-gray-500">
            {internal.length}{" "}
            {internal.length === 1 ? "position" : "positions"}
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-[#fdfbf6]">
          <table className="w-full min-w-[650px] text-sm">

            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left font-semibold text-gray-700">
                  Position
                </th>

                <th className="p-4 text-left font-semibold text-gray-700">
                  Location
                </th>

                <th className="p-4 text-left font-semibold text-gray-700">
                  Type
                </th>

                <th className="p-4 text-left font-semibold text-gray-700">
                  Status
                </th>

                <th className="p-4 text-right font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {internal.map((job) => (
                <tr
                  key={job.id}
                  className="border-t border-gray-100 transition-colors hover:bg-gray-50/60"
                >
                  <td className="p-4">
                    <span className="block font-medium text-gray-900">
                      {job.title}
                    </span>

                    {job.department && (
                      <span className="mt-1 block text-xs text-gray-500">
                        {job.department}
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-gray-600">
                    {job.location || "Not specified"}
                  </td>

                  <td className="p-4">
                    <span className="block text-gray-600">
                      {job.type}
                    </span>

                    {job.workplace_type && (
                      <span className="mt-1 block text-xs text-gray-500">
                        {job.workplace_type}
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                        published.some(
                          (item) => item.id === job.id
                        )
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {published.some(
                        (item) => item.id === job.id
                      )
                        ? "Published"
                        : job.review_status === "closed"
                          ? "Closed"
                          : job.is_published
                            ? "Not Live"
                            : "Draft"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center justify-end gap-3">

                      <Link
                        href={`/admin/careers/${job.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Link>

                      <CareerActions id={job.id} />

                    </div>
                  </td>
                </tr>
              ))}

              {!internal.length && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center"
                  >
                    <Briefcase className="mx-auto mb-4 h-8 w-8 text-gray-400" />

                    <p className="text-sm text-gray-500">
                      No BDI vacancies found.
                    </p>

                    <Link
                      href="/admin/careers/new"
                      className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
                    >
                      Create a Vacancy
                    </Link>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>

      {/* =========================================
          PUBLISHED EXTERNAL VACANCIES
      ========================================= */}

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl text-primary-dark">
            Published External Vacancies
          </h2>

          <span className="text-sm text-gray-500">
            {publishedExternal.length} live{" "}
            {publishedExternal.length === 1
              ? "vacancy"
              : "vacancies"}
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-[#fdfbf6]">
          <table className="w-full min-w-[650px] text-sm">

            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left font-semibold text-gray-700">
                  Position
                </th>

                <th className="p-4 text-left font-semibold text-gray-700">
                  Employer
                </th>

                <th className="p-4 text-left font-semibold text-gray-700">
                  Location
                </th>

                <th className="p-4 text-left font-semibold text-gray-700">
                  Status
                </th>

                <th className="p-4 text-right font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {publishedExternal.map((job) => (
                <tr
                  key={job.id}
                  className="border-t border-gray-100 transition-colors hover:bg-gray-50/60"
                >
                  <td className="p-4 font-medium text-gray-900">
                    {job.title}
                  </td>

                  <td className="p-4 text-gray-600">
                    {job.employer_name}
                  </td>

                  <td className="p-4 text-gray-600">
                    {job.location}
                  </td>

                  <td className="p-4">
                    <span className="rounded-md bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                      Published
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <Link
                      href={`/careers/${job.id}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                    >
                      View Vacancy
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}

              {!publishedExternal.length && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center"
                  >
                    <Building2 className="mx-auto mb-4 h-8 w-8 text-gray-400" />

                    <p className="text-sm text-gray-500">
                      No external vacancies published yet.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>

    </div>
  );
}