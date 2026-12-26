"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";

import {
  MapPin,
  Briefcase,
  Search,
  Clock,
  ChevronRight,
  SlidersHorizontal,
  Wifi,
  X,
} from "lucide-react";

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
}

function uniqueValues(values: (string | null | undefined)[]) {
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
  if (job.workplace_type) {
    return job.workplace_type;
  }

  const type = job.type?.toLowerCase() || "";

  if (type.includes("hybrid")) return "Hybrid";
  if (type.includes("remote")) return "Remote";
  if (type.includes("virtual")) return "Remote";

  return "";
}

function getDateValue(value?: string | null) {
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
  const filterPanelId = useId();

  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [typeFilter, setTypeFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [workplaceFilter, setWorkplaceFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  // Available filter options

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

  // Active filters

  const activeFilterCount = [
    typeFilter,
    locationFilter,
    departmentFilter,
    workplaceFilter,
  ].filter((value) => value !== "all").length;

  const hasActiveFilters =
    search.trim().length > 0 ||
    activeFilterCount > 0 ||
    sort !== "newest";

  // Search and filtering

  const filtered = useMemo(() => {
    let result = [...careers];

    const query = search.toLowerCase().trim();

    if (query) {
      result = result.filter((job) => {
        const searchableText = [
          job.title,
          job.description,
          job.department,
          job.employer_name,
          job.location,
          job.type,
          job.workplace_type,
          ...(job.requirements || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      });
    }

    if (typeFilter !== "all") {
      result = result.filter(
        (job) => job.type === typeFilter
      );
    }

    if (locationFilter !== "all") {
      result = result.filter(
        (job) => job.location === locationFilter
      );
    }

    if (departmentFilter !== "all") {
      result = result.filter(
        (job) => job.department === departmentFilter
      );
    }

    if (workplaceFilter !== "all") {
      result = result.filter(
        (job) => getWorkplace(job) === workplaceFilter
      );
    }

    switch (sort) {
      case "oldest":
        result.sort(
          (a, b) =>
            getDateValue(a.published_at || a.created_at) -
            getDateValue(b.published_at || b.created_at)
        );
        break;

      case "az":
        result.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "za":
        result.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
        break;

      default:
        result.sort(
          (a, b) =>
            getDateValue(b.published_at || b.created_at) -
            getDateValue(a.published_at || a.created_at)
        );
    }

    return result;
  }, [
    careers,
    search,
    typeFilter,
    locationFilter,
    departmentFilter,
    workplaceFilter,
    sort,
  ]);

  // Reset filters

  const clearFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setLocationFilter("all");
    setDepartmentFilter("all");
    setWorkplaceFilter("all");
    setSort("newest");
  };

  const selectClass =
    "min-w-0 w-full rounded-md border border-gray-200 bg-[#fdfbf6] px-3 py-3 text-sm text-gray-700 outline-none focus:border-primary";

  const labelClass =
    "mb-1.5 block text-xs font-semibold text-gray-600";

  return (
    <div className="min-w-0">

      {/* Search and filters */}

      <section className="mb-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-3 sm:p-5">

        <div className="flex items-center gap-2">

          {/* Search is always visible */}

          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              aria-label="Search job opportunities"
              placeholder="Search jobs or employers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-[#f7f5ef] py-3 pl-10 pr-10 text-sm outline-none focus:border-primary"
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Mobile filter toggle */}

          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls={filterPanelId}
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-md border px-3 py-3 text-sm font-semibold transition-colors lg:hidden ${
              filtersOpen || activeFilterCount > 0
                ? "border-primary bg-primary text-white"
                : "border-gray-200 text-primary"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />

            Filters

            {activeFilterCount > 0 && (
              <span className="text-xs">
                ({activeFilterCount})
              </span>
            )}
          </button>
        </div>

        {/* Collapsible mobile filters.
            Desktop filters remain visible. */}

        <div
          id={filterPanelId}
          className={`${
            filtersOpen ? "grid" : "hidden"
          } mt-4 grid-cols-2 gap-3 border-t border-gray-200 pt-4 lg:grid lg:grid-cols-5`}
        >
          <label className="min-w-0">
            <span className={labelClass}>
              Employment type
            </span>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className={selectClass}
            >
              <option value="all">All types</option>

              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="min-w-0">
            <span className={labelClass}>Location</span>

            <select
              value={locationFilter}
              onChange={(e) =>
                setLocationFilter(e.target.value)
              }
              className={selectClass}
            >
              <option value="all">All locations</option>

              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </label>

          <label className="min-w-0">
            <span className={labelClass}>Department</span>

            <select
              value={departmentFilter}
              onChange={(e) =>
                setDepartmentFilter(e.target.value)
              }
              className={selectClass}
            >
              <option value="all">All departments</option>

              {departments.map((department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              ))}
            </select>
          </label>

          <label className="min-w-0">
            <span className={labelClass}>Workplace</span>

            <select
              value={workplaceFilter}
              onChange={(e) =>
                setWorkplaceFilter(e.target.value)
              }
              className={selectClass}
            >
              <option value="all">All workplaces</option>

              {workplaces.map((workplace) => (
                <option key={workplace} value={workplace}>
                  {workplace}
                </option>
              ))}
            </select>
          </label>

          <label className="col-span-2 min-w-0 lg:col-span-1">
            <span className={labelClass}>Sort by</span>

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

          {/* Mobile show results button */}

          <div className="col-span-2 flex gap-3 pt-2 lg:hidden">
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-md border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="flex-1 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white"
            >
              Show {filtered.length}{" "}
              {filtered.length === 1 ? "job" : "jobs"}
            </button>
          </div>
        </div>
      </section>

      {/* Results summary */}

      <div className="mb-4 flex items-center justify-between gap-3">

        <p
          className="text-sm text-gray-600"
          aria-live="polite"
        >
          <span className="font-semibold text-primary-dark">
            {filtered.length}
          </span>{" "}
          {filtered.length === 1
            ? "position found"
            : "positions found"}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Available jobs */}

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">

          {filtered.map((job) => {
            const employer =
              job.employer_name ||
              (job.job_source === "external"
                ? "External employer"
                : "Bauchi State Development Initiative");

            const workplace = getWorkplace(job);

            const date = formatDate(
              job.published_at || job.created_at
            );

            const deadline = formatDate(
              job.application_deadline
            );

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

            return (
              <Link
                key={job.id}
                href={`/careers/${job.id}`}
                className="group flex h-full min-w-0 flex-col rounded-lg border border-gray-200 bg-[#fdfbf6] transition-colors hover:border-primary"
              >
                <div className="flex-1 p-4 sm:p-5">

                  {/* Employer identity */}

                  <div className="mb-3 flex items-center gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-white">
                      {initials}
                    </div>

                    <div className="min-w-0">

                      <p className="truncate text-xs font-medium text-gray-600">
                        {employer}
                      </p>

                      {job.department && (
                        <p className="mt-0.5 truncate text-xs text-gray-500">
                          {job.department}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Position title */}

                  <h2 className="mb-3 break-words font-serif text-xl leading-snug text-primary-dark transition-colors group-hover:text-primary">
                    {job.title}
                  </h2>

                  {/* Job information */}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-600">

                    {job.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {job.location}
                      </span>
                    )}

                    {job.type && (
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        {job.type}
                      </span>
                    )}

                    {workplace && (
                      <span className="inline-flex items-center gap-1">
                        <Wifi className="h-3.5 w-3.5 shrink-0" />
                        {workplace}
                      </span>
                    )}
                  </div>

                  {/* Description preview on larger screens */}

                  {job.description && (
                    <p className="mt-4 hidden text-sm leading-relaxed text-gray-600 sm:line-clamp-2">
                      {job.description}
                    </p>
                  )}

                  {deadline && (
                    <p className="mt-3 text-xs text-gray-600">
                      Closes: {deadline}
                    </p>
                  )}
                </div>

                {/* Job card footer */}

                <div className="flex items-center justify-between gap-2 border-t border-gray-200 px-4 py-3 sm:px-5">

                  {date ? (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3 shrink-0" />
                      {date}
                    </span>
                  ) : (
                    <span />
                  )}

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    View opportunity
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] px-5 py-12 text-center">

          <Search className="mx-auto mb-4 h-7 w-7 text-gray-400" />

          <h2 className="font-serif text-xl text-primary-dark">
            No positions found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {hasActiveFilters
              ? "Try adjusting your search or filters."
              : "Please check back for new opportunities."}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 text-sm font-semibold text-primary hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}