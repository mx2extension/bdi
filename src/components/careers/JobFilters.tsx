"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarDays,
  MapPin,
  Search,
  Wifi,
} from "lucide-react";

interface Career {
  id: string;
  title: string;
  description?: string | null;
  employer_name?: string | null;
  location?: string | null;
  department?: string | null;
  type?: string | null;
  workplace_type?: string | null;
  job_source?: string | null;
  application_deadline?: string | null;
  published_at?: string | null;
  created_at?: string | null;
}

const selectClass =
  "min-w-0 w-full rounded-md border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none focus:border-primary";

export default function JobFilters({
  careers,
}: {
  careers: Career[];
}) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [location, setLocation] = useState("all");
  const [department, setDepartment] = useState("all");
  const [workplace, setWorkplace] = useState("all");
  const [sort, setSort] = useState("newest");

  const types = useMemo(
    () =>
      Array.from(
        new Set(careers.map((job) => job.type).filter(Boolean))
      ) as string[],
    [careers]
  );

  const locations = useMemo(
    () =>
      Array.from(
        new Set(
          careers.map((job) => job.location).filter(Boolean)
        )
      ) as string[],
    [careers]
  );

  const departments = useMemo(
    () =>
      Array.from(
        new Set(
          careers.map((job) => job.department).filter(Boolean)
        )
      ) as string[],
    [careers]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return careers
      .filter((job) => {
        const searchable = [
          job.title,
          job.description,
          job.employer_name,
          job.location,
          job.department,
          job.type,
          job.workplace_type,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return (
          (!query || searchable.includes(query)) &&

          (type === "all" || job.type === type) &&

          (location === "all" || job.location === location) &&

          (department === "all" ||
            job.department === department) &&

          (workplace === "all" ||
            (job.workplace_type || "On-site") === workplace)
        );
      })
      .sort((a, b) => {
        if (sort === "az") {
          return a.title.localeCompare(b.title);
        }

        const first = new Date(
          a.published_at || a.created_at || 0
        ).getTime();

        const second = new Date(
          b.published_at || b.created_at || 0
        ).getTime();

        return sort === "oldest"
          ? first - second
          : second - first;
      });
  }, [
    careers,
    search,
    type,
    location,
    department,
    workplace,
    sort,
  ]);

  const hasFilters =
    search !== "" ||
    type !== "all" ||
    location !== "all" ||
    department !== "all" ||
    workplace !== "all";

  function clearFilters() {
    setSearch("");
    setType("all");
    setLocation("all");
    setDepartment("all");
    setWorkplace("all");
    setSort("newest");
  }

  return (
    <div className="space-y-6">

      {/* JOB SEARCH */}

      <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-5">

        <div className="relative">

          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            type="search"
            aria-label="Search employment opportunities"
            placeholder="Search job titles, employers or locations"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none focus:border-primary"
          />

        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">

          <select
            aria-label="Employment type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={selectClass}
          >
            <option value="all">All Employment Types</option>

            {types.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Job location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={selectClass}
          >
            <option value="all">All Locations</option>

            {locations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className={selectClass}
          >
            <option value="all">All Departments</option>

            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            aria-label="Workplace arrangement"
            value={workplace}
            onChange={(e) => setWorkplace(e.target.value)}
            className={selectClass}
          >
            <option value="all">All Workplaces</option>
            <option value="On-site">On-site</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            aria-label="Sort job opportunities"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={selectClass}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="az">Alphabetical</option>
          </select>

        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

          <p className="text-sm text-gray-600">
            <strong className="text-primary-dark">
              {filtered.length}
            </strong>{" "}

            {filtered.length === 1
              ? "opportunity"
              : "opportunities"}{" "}

            available
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Clear Filters
            </button>
          )}

        </div>
      </section>

      {/* JOB LISTINGS */}

      {filtered.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

          {filtered.map((job) => {
            const employer =
              job.employer_name ||
              "Bauchi State Development Initiative";

            return (
              <Link
                key={job.id}
                href={`/careers/${job.id}`}
                className="group flex min-w-0 flex-col rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 transition-colors hover:border-primary sm:p-6"
              >
                {/* Employer information */}

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#e7ece4] text-primary">

                    {job.job_source === "external" ? (
                      <Building2 className="h-5 w-5" />
                    ) : (
                      <span className="text-xs font-bold">
                        BDI
                      </span>
                    )}

                  </div>

                  <div className="min-w-0">
                    <p className="break-words text-sm font-medium text-gray-700">
                      {employer}
                    </p>

                    {job.department && (
                      <p className="mt-1 text-xs text-gray-500">
                        {job.department}
                      </p>
                    )}
                  </div>

                </div>

                {/* Job information */}

                <h2 className="mb-3 break-words font-serif text-xl leading-snug text-primary-dark">
                  {job.title}
                </h2>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600">

                  {job.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                  )}

                  {job.type && (
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {job.type}
                    </span>
                  )}

                  {job.workplace_type && (
                    <span className="inline-flex items-center gap-1.5">
                      <Wifi className="h-3.5 w-3.5" />
                      {job.workplace_type}
                    </span>
                  )}

                </div>

                {job.description && (
                  <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-gray-500">
                    {job.description}
                  </p>
                )}

                <div className="mt-auto pt-5">

                  {job.application_deadline && (
                    <p className="mb-4 flex items-center gap-2 text-xs text-gray-500">

                      <CalendarDays className="h-3.5 w-3.5" />

                      Closes{" "}
                      {new Date(
                        job.application_deadline
                      ).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}

                    </p>
                  )}

                  <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4">

                    <span className="text-xs text-gray-500">
                      {job.job_source === "external"
                        ? "External Employer"
                        : "BDI Opportunity"}
                    </span>

                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View Job

                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>

                  </div>
                </div>

              </Link>
            );
          })}

        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] px-5 py-14 text-center">

          <Search className="mx-auto mb-4 h-8 w-8 text-gray-400" />

          <h3 className="font-serif text-xl text-primary-dark">
            No Opportunities Found
          </h3>

          <p className="mt-3 text-sm text-gray-500">
            {hasFilters
              ? "Try adjusting your search or filters."
              : "Check back for new employment opportunities."}
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 text-sm font-semibold text-primary hover:underline"
            >
              Clear All Filters
            </button>
          )}

        </div>
      )}

    </div>
  );
}