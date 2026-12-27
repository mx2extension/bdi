"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";

import {
  Search,
  SlidersHorizontal,
  MapPin,
  Briefcase,
  Clock,
  ChevronRight,
  Accessibility,
  Wifi,
} from "lucide-react";

import { InclusionBadge } from "./InclusionFields";

interface Career {
  id: string;
  title: string;
  description?: string | null;
  location?: string | null;
  type?: string | null;
  department?: string | null;
  requirements?: string[] | null;

  employer_name?: string | null;
  job_source?: string | null;
  workplace_type?: string | null;

  application_deadline?: string | null;
  published_at?: string | null;
  created_at: string | null;

  disability_inclusive?: boolean | null;
  disability_categories?: string[] | null;
  accessibility_notes?: string | null;
}

function uniqueValues(
  values: (string | null | undefined)[]
) {
  return Array.from(
    new Set(
      values.filter(
        (value): value is string =>
          typeof value === "string" &&
          value.trim().length > 0
      )
    )
  ).sort((a, b) => a.localeCompare(b));
}

function getWorkplace(job: Career) {
  if (job.workplace_type) return job.workplace_type;

  const type = job.type?.toLowerCase() || "";

  if (type.includes("hybrid")) return "Hybrid";

  if (
    type.includes("remote") ||
    type.includes("virtual")
  ) {
    return "Remote";
  }

  return "";
}

function dateValue(value?: string | null) {
  if (!value) return 0;

  const date = new Date(value).getTime();

  return Number.isFinite(date) ? date : 0;
}

function formatDate(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function JobFilters({
  careers,
}: {
  careers: Career[];
}) {
  const panelId = useId();

  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [inclusiveOnly, setInclusiveOnly] = useState(false);

  const [typeFilter, setTypeFilter] = useState("all");

  const [locationFilter, setLocationFilter] =
    useState("all");

  const [departmentFilter, setDepartmentFilter] =
    useState("all");

  const [workplaceFilter, setWorkplaceFilter] =
    useState("all");

  const [sort, setSort] = useState("newest");

  const types = useMemo(
    () => uniqueValues(careers.map((job) => job.type)),
    [careers]
  );

  const locations = useMemo(
    () => uniqueValues(careers.map((job) => job.location)),
    [careers]
  );

  const departments = useMemo(
    () => uniqueValues(careers.map((job) => job.department)),
    [careers]
  );

  const workplaces = useMemo(
    () => uniqueValues(careers.map(getWorkplace)),
    [careers]
  );

  const activeCount = [
    typeFilter,
    locationFilter,
    departmentFilter,
    workplaceFilter,
  ].filter((value) => value !== "all").length;

  const filtered = useMemo(() => {
    let jobs = [...careers];

    const query = search.trim().toLowerCase();

    if (query) {
      jobs = jobs.filter((job) =>
        [
          job.title,
          job.description,
          job.employer_name,
          job.location,
          job.department,
          job.type,
          getWorkplace(job),
          ...(job.requirements || []),
          ...(job.disability_categories || []),
          job.accessibility_notes,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (inclusiveOnly) {
      jobs = jobs.filter(
        (job) => job.disability_inclusive === true
      );
    }

    if (typeFilter !== "all") {
      jobs = jobs.filter((job) => job.type === typeFilter);
    }

    if (locationFilter !== "all") {
      jobs = jobs.filter(
        (job) => job.location === locationFilter
      );
    }

    if (departmentFilter !== "all") {
      jobs = jobs.filter(
        (job) => job.department === departmentFilter
      );
    }

    if (workplaceFilter !== "all") {
      jobs = jobs.filter(
        (job) => getWorkplace(job) === workplaceFilter
      );
    }

    switch (sort) {
      case "oldest":
        jobs.sort(
          (a, b) =>
            dateValue(a.published_at || a.created_at) -
            dateValue(b.published_at || b.created_at)
        );
        break;

      case "az":
        jobs.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "za":
        jobs.sort((a, b) => b.title.localeCompare(a.title));
        break;

      default:
        jobs.sort(
          (a, b) =>
            dateValue(b.published_at || b.created_at) -
            dateValue(a.published_at || a.created_at)
        );
    }

    return jobs;
  }, [
    careers,
    search,
    inclusiveOnly,
    typeFilter,
    locationFilter,
    departmentFilter,
    workplaceFilter,
    sort,
  ]);

  const hasFilters =
    Boolean(search.trim()) ||
    inclusiveOnly ||
    activeCount > 0 ||
    sort !== "newest";

  const clearFilters = () => {
    setSearch("");
    setInclusiveOnly(false);
    setTypeFilter("all");
    setLocationFilter("all");
    setDepartmentFilter("all");
    setWorkplaceFilter("all");
    setSort("newest");
  };

  const filterFields = [
    {
      label: "Employment type",
      value: typeFilter,
      setValue: setTypeFilter,
      options: types,
    },
    {
      label: "Location",
      value: locationFilter,
      setValue: setLocationFilter,
      options: locations,
    },
    {
      label: "Department",
      value: departmentFilter,
      setValue: setDepartmentFilter,
      options: departments,
    },
    {
      label: "Workplace",
      value: workplaceFilter,
      setValue: setWorkplaceFilter,
      options: workplaces,
    },
  ];

  const selectClass =
    "w-full min-w-0 rounded-md border border-gray-200 bg-[#fdfbf6] px-3 py-3 text-sm outline-none focus:border-primary";

  return (
    <div className="min-w-0">
      {/* Search and mobile filter toggle */}

      <section className="mb-4 rounded-lg border border-gray-200 bg-[#fdfbf6] p-3 sm:p-5">
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              aria-label="Search opportunities"
              placeholder="Search jobs or employers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-canvas py-3 pl-10 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls={panelId}
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-md border px-3 py-3 text-sm font-semibold lg:hidden ${
              filtersOpen || activeCount
                ? "border-primary bg-primary text-white"
                : "border-gray-200 text-primary"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />

            Filters

            {activeCount > 0 && (
              <span>({activeCount})</span>
            )}
          </button>
        </div>

        {/* Prominent inclusion filter */}

        <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-primary-dark">
          <input
            type="checkbox"
            checked={inclusiveOnly}
            onChange={(e) =>
              setInclusiveOnly(e.target.checked)
            }
            className="h-4 w-4 shrink-0 accent-primary"
          />

          <Accessibility className="h-4 w-4 shrink-0 text-primary" />

          Disability-inclusive opportunities only
        </label>

        {/* Collapsible filters */}

        <div
          id={panelId}
          className={`${
            filtersOpen ? "grid" : "hidden"
          } mt-4 grid-cols-2 gap-3 border-t border-gray-200 pt-4 lg:grid lg:grid-cols-5`}
        >
          {filterFields.map((field) => (
            <label key={field.label} className="min-w-0">
              <span className="mb-2 block text-xs font-semibold text-gray-600">
                {field.label}
              </span>

              <select
                value={field.value}
                onChange={(e) =>
                  field.setValue(e.target.value)
                }
                className={selectClass}
              >
                <option value="all">All</option>

                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          ))}

          <label className="col-span-2 lg:col-span-1">
            <span className="mb-2 block text-xs font-semibold text-gray-600">
              Sort by
            </span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className={selectClass}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="az">Title A–Z</option>
              <option value="za">Title Z–A</option>
            </select>
          </label>

          <div className="col-span-2 flex gap-2 lg:hidden">
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-md border border-gray-200 px-4 py-3 text-sm"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="flex-1 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white"
            >
              Show {filtered.length} jobs
            </button>
          </div>
        </div>
      </section>

      {/* Results count */}

      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="text-sm text-gray-600" aria-live="polite">
          <strong className="text-primary-dark">
            {filtered.length}
          </strong>{" "}
          {filtered.length === 1
            ? "position found"
            : "positions found"}
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Opportunity cards */}

      {filtered.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {filtered.map((job) => {
            const employer =
              job.employer_name ||
              (job.job_source === "external"
                ? "External employer"
                : "Bauchi State Development Initiative");

            const workplace = getWorkplace(job);

            const initials =
              job.job_source !== "external"
                ? "BDI"
                : employer
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase();

            const posted = formatDate(
              job.published_at || job.created_at
            );

            const deadline = formatDate(
              job.application_deadline
            );

            return (
              <Link
                key={job.id}
                href={`/careers/${job.id}`}
                className="group flex h-full min-w-0 flex-col rounded-lg border border-gray-200 bg-[#fdfbf6] transition-colors hover:border-primary"
              >
                <div className="flex-1 space-y-3 p-4 sm:p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-bold text-white">
                      {initials}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-gray-700">
                        {employer}
                      </p>

                      {job.department && (
                        <p className="mt-1 truncate text-xs text-gray-500">
                          {job.department}
                        </p>
                      )}
                    </div>
                  </div>

                  <h2 className="break-words font-serif text-xl leading-snug text-primary-dark group-hover:text-primary">
                    {job.title}
                  </h2>

                  {/* Public inclusion badge */}

                  {job.disability_inclusive && (
                    <InclusionBadge value={job} />
                  )}

                  <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-gray-600">
                    {job.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                    )}

                    {job.type && (
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" />
                        {job.type}
                      </span>
                    )}

                    {workplace && (
                      <span className="inline-flex items-center gap-1">
                        <Wifi className="h-3.5 w-3.5" />
                        {workplace}
                      </span>
                    )}
                  </div>

                  {job.description && (
                    <p className="hidden text-sm leading-relaxed text-gray-600 sm:line-clamp-2">
                      {job.description}
                    </p>
                  )}

                  {deadline && (
                    <p className="text-xs text-gray-600">
                      Closes: {deadline}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-gray-200 px-4 py-3 sm:px-5">
                  {posted ? (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3.5 w-3.5" />
                      {posted}
                    </span>
                  ) : (
                    <span />
                  )}

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    View opportunity
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-10 text-center">
          <Search className="mx-auto mb-4 h-6 w-6 text-gray-400" />

          <h2 className="font-serif text-xl text-primary-dark">
            No matching opportunities
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            {inclusiveOnly
              ? "No disability-inclusive vacancies match your current filters."
              : "Try adjusting your search or check back for new opportunities."}
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 text-sm font-semibold text-primary underline"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}