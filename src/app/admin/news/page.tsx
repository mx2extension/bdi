
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import NewsActions from "@/components/NewsActions";

import {
  Plus,
  Pencil,
  Search,
  Newspaper,
  FileText,
  CheckCircle2,
  Star,
  Megaphone,
  ArrowUpRight,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  X,
} from "lucide-react";

export const dynamic = "force-dynamic";

// ======================================================
// CONFIGURATION
// ======================================================

const PAGE_SIZE = 15;

const categories = [
  { value: "economic_development", label: "Economic Development" },
  { value: "investment", label: "Investment" },
  { value: "press_releases", label: "Press Releases" },
  { value: "public_policy", label: "Public Policy" },
  { value: "business_enterprise", label: "Business & Enterprise" },
  { value: "institutional_updates", label: "Institutional Updates" },
  { value: "insights_analysis", label: "Insights & Analysis" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "innovation_technology", label: "Innovation & Technology" },
  { value: "opportunities", label: "Opportunities" },
];

const statuses = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Unpublished Drafts" },
  { value: "featured", label: "Featured Publications" },
  { value: "sponsored", label: "Sponsored Content" },
];

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  image_url: string | null;
  category: string;
  author: string;
  published_at: string | null;
  updated_at: string | null;
  is_published: boolean | null;
  is_featured: boolean;
  is_sponsored: boolean;
  sponsor_name: string | null;
}

interface PageProps {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
}

interface Filters {
  q: string;
  category: string;
  status: string;
  page: number;
}

// ======================================================
// HELPERS
// ======================================================

function firstValue(
  value?: string | string[]
) {
  return Array.isArray(value)
    ? value[0] || ""
    : value || "";
}

function getCategoryLabel(
  category?: string | null
) {
  return (
    categories.find(
      (item) => item.value === category
    )?.label || "Institutional Updates"
  );
}

function formatDate(
  value?: string | null
) {
  if (!value) return "Not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(date);
}

function formatNumber(
  value: number | null
) {
  if (value === null) return "—";

  return new Intl.NumberFormat(
    "en-NG"
  ).format(value);
}

function buildUrl(
  filters: Filters,
  changes: Partial<Filters> = {}
) {
  const next = {
    ...filters,
    ...changes,
  };

  const params = new URLSearchParams();

  if (next.q) {
    params.set("q", next.q);
  }

  if (next.category) {
    params.set("category", next.category);
  }

  if (next.status) {
    params.set("status", next.status);
  }

  if (next.page > 1) {
    params.set("page", String(next.page));
  }

  const query = params.toString();

  return query
    ? `/admin/news?${query}`
    : "/admin/news";
}

// ======================================================
// PUBLICATION LABELS
// ======================================================

function PublicationLabels({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">

      {article.is_featured && (

        <span className="inline-flex items-center gap-1 border border-[#D4AF37]/30 bg-[#FAF6E8] px-2 py-1 text-[10px] font-semibold text-[#8C6D16]">

          <Star className="h-3 w-3" />

          Featured

        </span>

      )}

      {article.is_sponsored && (

        <span className="inline-flex items-center gap-1 border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700">

          <Megaphone className="h-3 w-3" />

          Sponsored

        </span>

      )}

    </div>
  );
}

// ======================================================
// ARTICLE THUMBNAIL
// ======================================================

function ArticleThumbnail({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <div className="relative h-16 w-24 shrink-0 overflow-hidden border border-gray-100 bg-gray-100">

      {article.image_url ? (

        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.image_url}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />

      ) : (

        <div className="flex h-full w-full items-center justify-center">

          <ImageIcon
            className="h-6 w-6 text-gray-300"
            strokeWidth={1.4}
          />

        </div>

      )}

    </div>
  );
}

// ======================================================
// ARTICLE ACTIONS
// ======================================================

function ArticleLinks({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">

      {article.is_published && (

        <Link
          href={`/media/news/${article.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          title="View public article"
          aria-label={`View ${article.title}`}
          className="inline-flex h-9 w-9 items-center justify-center border border-gray-200 bg-white text-gray-500 transition-colors hover:border-primary hover:text-primary"
        >

          <ArrowUpRight className="h-4 w-4" />

        </Link>

      )}

      <Link
        href={`/admin/news/${article.id}`}
        className="inline-flex items-center justify-center gap-2 border border-primary px-3 py-2.5 text-[11px] font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
      >

        <Pencil className="h-3.5 w-3.5" />

        Edit

      </Link>

    </div>
  );
}

// ======================================================
// ADMIN PUBLICATION MANAGEMENT
// ======================================================

export default async function AdminNewsPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;

  const rawCategory =
    firstValue(params.category);

  const rawStatus =
    firstValue(params.status);

  const requestedPage = Number(
    firstValue(params.page) || "1"
  );

  const filters: Filters = {
    q: firstValue(params.q)
      .trim()
      .slice(0, 100),

    category: categories.some(
      (item) => item.value === rawCategory
    )
      ? rawCategory
      : "",

    status: statuses.some(
      (item) => item.value === rawStatus
    )
      ? rawStatus
      : "",

    page:
      Number.isSafeInteger(requestedPage) &&
      requestedPage > 0
        ? Math.min(requestedPage, 10000)
        : 1,
  };

  const supabase = await createClient();

  // ====================================================
  // PUBLICATION QUERY
  // ====================================================

  let articlesQuery = supabase
    .from("news")
    .select(
      `
        id,
        title,
        slug,
        excerpt,
        image_url,
        category,
        author,
        published_at,
        updated_at,
        is_published,
        is_featured,
        is_sponsored,
        sponsor_name
      `,
      { count: "exact" }
    );

  // CATEGORY FILTER

  if (filters.category) {
    articlesQuery = articlesQuery.eq(
      "category",
      filters.category
    );
  }

  // PUBLICATION STATUS FILTER

  switch (filters.status) {
    case "published":
      articlesQuery = articlesQuery.eq(
        "is_published",
        true
      );
      break;

    case "draft":
      articlesQuery = articlesQuery.or(
        "is_published.eq.false,is_published.is.null"
      );
      break;

    case "featured":
      articlesQuery = articlesQuery
        .eq("is_featured", true)
        .eq("is_sponsored", false);
      break;

    case "sponsored":
      articlesQuery = articlesQuery.eq(
        "is_sponsored",
        true
      );
      break;
  }

  // SEARCH

  const safeSearch = filters.q
    .replace(/[(),."\\%_*]/g, " ")
    .trim();

  if (safeSearch) {
    articlesQuery = articlesQuery.or(
      `title.ilike.%${safeSearch}%,excerpt.ilike.%${safeSearch}%,author.ilike.%${safeSearch}%`
    );
  }

  // PAGINATION

  const from =
    (filters.page - 1) * PAGE_SIZE;

  const to =
    from + PAGE_SIZE - 1;

  articlesQuery = articlesQuery
    .order("published_at", {
      ascending: false,
      nullsFirst: false,
    })
    .order("id", {
      ascending: false,
    })
    .range(from, to);

  // ====================================================
  // DASHBOARD STATISTICS
  // ====================================================

  const [
    articlesResult,
    totalResult,
    publishedResult,
    draftsResult,
    featuredResult,
    sponsoredResult,
  ] = await Promise.all([

    articlesQuery,

    supabase
      .from("news")
      .select("id", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("news")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_published", true),

    supabase
      .from("news")
      .select("id", {
        count: "exact",
        head: true,
      })
      .or(
        "is_published.eq.false,is_published.is.null"
      ),

    supabase
      .from("news")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_featured", true)
      .eq("is_sponsored", false),

    supabase
      .from("news")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("is_sponsored", true),

  ]);

  const articles =
    (articlesResult.data || []) as NewsArticle[];

  const totalFiltered =
    articlesResult.count || 0;

  const totalPages = Math.max(
    1,
    Math.ceil(totalFiltered / PAGE_SIZE)
  );

  const hasFilters = Boolean(
    filters.q ||
    filters.category ||
    filters.status
  );

  const hasStatisticsError = [
    totalResult,
    publishedResult,
    draftsResult,
    featuredResult,
    sponsoredResult,
  ].some((result) => Boolean(result.error));

  const statistics = [
    {
      label: "All Publications",
      value: totalResult.error
        ? null
        : totalResult.count,
      icon: Newspaper,
      status: "",
      description: "Entire editorial archive",
      color: "text-primary bg-[#EAF3EE]",
    },
    {
      label: "Published",
      value: publishedResult.error
        ? null
        : publishedResult.count,
      icon: CheckCircle2,
      status: "published",
      description: "Visible on the website",
      color: "text-green-700 bg-green-50",
    },
    {
      label: "Drafts",
      value: draftsResult.error
        ? null
        : draftsResult.count,
      icon: FileText,
      status: "draft",
      description: "Unpublished content",
      color: "text-gray-600 bg-gray-100",
    },
    {
      label: "Featured",
      value: featuredResult.error
        ? null
        : featuredResult.count,
      icon: Star,
      status: "featured",
      description: "Editorial priority",
      color: "text-[#8C6D16] bg-[#FAF6E8]",
    },
    {
      label: "Sponsored",
      value: sponsoredResult.error
        ? null
        : sponsoredResult.count,
      icon: Megaphone,
      status: "sponsored",
      description: "Commercial publications",
      color: "text-blue-700 bg-blue-50",
    },
  ];

  const paginationStart = Math.max(
    1,
    Math.min(
      filters.page - 2,
      totalPages - 4
    )
  );

  const paginationEnd = Math.min(
    totalPages,
    paginationStart + 4
  );

  const pageNumbers = Array.from(
    {
      length:
        paginationEnd - paginationStart + 1,
    },
    (_, index) =>
      paginationStart + index
  );

  return (
    <div className="min-w-0 pb-24 md:pb-8">

      {/* ============================================
          PAGE HEADER
          ============================================ */}

      <header className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

        <div>

          <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary">
            BDI Editorial Workspace
          </p>

          <h1 className="font-serif text-3xl font-semibold text-gray-900 sm:text-4xl">
            Publication Management
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">
            Manage institutional announcements,
            economic news, investment insights,
            editorial publications and sponsored content.
          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <Link
            href="/media/news"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-gray-200 bg-white px-4 py-3 text-xs font-semibold text-gray-700 transition-colors hover:border-primary hover:text-primary"
          >

            View News Centre

            <ArrowUpRight className="h-4 w-4" />

          </Link>

          <Link
            href="/admin/news/new"
            className="inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
          >

            <Plus className="h-4 w-4" />

            Create Publication

          </Link>

        </div>

      </header>

      {/* ============================================
          PUBLICATION OVERVIEW
          ============================================ */}

      <section
        aria-label="Publication overview"
        className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-5"
      >

        {statistics.map((stat) => (

          <Link
            key={stat.label}
            href={buildUrl(filters, {
              q: "",
              category: "",
              status: stat.status,
              page: 1,
            })}
            className={`group min-w-0 border bg-white p-4 transition-colors sm:p-5 ${
              filters.status === stat.status
                ? "border-primary"
                : "border-gray-200 hover:border-primary"
            }`}
          >

            <div className="mb-5 flex items-center justify-between gap-2">

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center ${stat.color}`}
              >

                <stat.icon
                  className="h-5 w-5"
                  strokeWidth={1.7}
                />

              </div>

              <ArrowUpRight className="h-4 w-4 text-gray-300 transition-colors group-hover:text-primary" />

            </div>

            <p className="font-serif text-3xl font-semibold tabular-nums text-gray-900">

              {formatNumber(stat.value)}

            </p>

            <h2 className="mt-2 text-xs font-semibold text-gray-800">

              {stat.label}

            </h2>

            <p className="mt-1 text-[10px] leading-relaxed text-gray-400">

              {stat.description}

            </p>

          </Link>

        ))}

      </section>

      {hasStatisticsError && (

        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-800"
        >

          <AlertCircle className="h-4 w-4 shrink-0" />

          Some publication statistics could not be loaded.
          Check your database connection and permissions.

        </div>

      )}

      {/* ============================================
          SEARCH AND FILTERS
          ============================================ */}

      <section className="mb-6 border border-gray-200 bg-white p-4 sm:p-6">

        <div className="mb-5">

          <h2 className="font-serif text-xl font-semibold text-gray-900">
            Publication Archive
          </h2>

          <p className="mt-2 text-xs text-gray-500">
            Find and manage publications by subject,
            author or editorial status.
          </p>

        </div>

        <form
          action="/admin/news"
          method="GET"
          className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
        >

          {/* SEARCH INPUT */}

          <div className="min-w-0">

            <label
              htmlFor="publication-search"
              className="mb-2 block text-xs font-semibold text-gray-700"
            >
              Search publications
            </label>

            <div className="relative">

              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                id="publication-search"
                type="search"
                name="q"
                defaultValue={filters.q}
                maxLength={100}
                placeholder="Headline, author or keyword..."
                className="h-11 w-full min-w-0 border border-gray-200 bg-white pl-10 pr-3 text-xs text-gray-800 outline-none focus:border-primary"
              />

            </div>

          </div>

          {/* CATEGORY FILTER */}

          <div className="min-w-0">

            <label
              htmlFor="publication-category"
              className="mb-2 block text-xs font-semibold text-gray-700"
            >
              Category
            </label>

            <select
              id="publication-category"
              name="category"
              defaultValue={filters.category}
              className="h-11 w-full min-w-0 border border-gray-200 bg-white px-3 text-xs text-gray-800 outline-none focus:border-primary"
            >

              <option value="">
                All Categories
              </option>

              {categories.map((category) => (

                <option
                  key={category.value}
                  value={category.value}
                >

                  {category.label}

                </option>

              ))}

            </select>

          </div>

          {/* STATUS FILTER */}

          <div className="min-w-0">

            <label
              htmlFor="publication-status"
              className="mb-2 block text-xs font-semibold text-gray-700"
            >
              Editorial status
            </label>

            <select
              id="publication-status"
              name="status"
              defaultValue={filters.status}
              className="h-11 w-full min-w-0 border border-gray-200 bg-white px-3 text-xs text-gray-800 outline-none focus:border-primary"
            >

              <option value="">
                All Statuses
              </option>

              {statuses.map((status) => (

                <option
                  key={status.value}
                  value={status.value}
                >

                  {status.label}

                </option>

              ))}

            </select>

          </div>

          {/* FILTER BUTTONS */}

          <div className="flex items-end gap-2">

            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-primary px-5 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
            >

              <Search className="h-4 w-4" />

              Filter

            </button>

            {hasFilters && (

              <Link
                href="/admin/news"
                title="Clear filters"
                aria-label="Clear filters"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-gray-200 text-gray-500 hover:border-primary hover:text-primary"
              >

                <X className="h-4 w-4" />

              </Link>

            )}

          </div>

        </form>

        {/* ACTIVE FILTERS */}

        {hasFilters && (

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">

            <span className="text-[11px] text-gray-500">
              Active filters:
            </span>

            {filters.q && (

              <Link
                href={buildUrl(filters, {
                  q: "",
                  page: 1,
                })}
                className="inline-flex max-w-full items-center gap-2 bg-gray-100 px-3 py-1.5 text-[11px] text-gray-700"
              >

                <span className="break-all">
                  {filters.q}
                </span>

                <X className="h-3 w-3 shrink-0" />

              </Link>

            )}

            {filters.category && (

              <Link
                href={buildUrl(filters, {
                  category: "",
                  page: 1,
                })}
                className="inline-flex items-center gap-2 bg-[#EAF3EE] px-3 py-1.5 text-[11px] text-primary"
              >

                {getCategoryLabel(filters.category)}

                <X className="h-3 w-3" />

              </Link>

            )}

            {filters.status && (

              <Link
                href={buildUrl(filters, {
                  status: "",
                  page: 1,
                })}
                className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1.5 text-[11px] text-gray-700"
              >

                {
                  statuses.find(
                    (status) =>
                      status.value === filters.status
                  )?.label
                }

                <X className="h-3 w-3" />

              </Link>

            )}

          </div>

        )}

      </section>

      {/* ============================================
          DATABASE ERROR
          ============================================ */}

      {articlesResult.error ? (

        <section className="border border-red-200 bg-white p-8">

          <AlertCircle className="mb-4 h-7 w-7 text-red-600" />

          <h2 className="font-serif text-xl font-semibold text-gray-900">
            Unable to load publications
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-red-600">

            {articlesResult.error.message}

          </p>

          <Link
            href="/admin/news"
            className="mt-5 inline-flex text-xs font-semibold text-primary underline"
          >
            Reload publication archive
          </Link>

        </section>

      ) : articles.length > 0 ? (

        <>

          {/* ========================================
              RESULTS SUMMARY
              ======================================== */}

          <div className="flex flex-wrap items-center justify-between gap-3 border border-b-0 border-gray-200 bg-white px-5 py-4">

            <p className="text-xs text-gray-500">

              Showing{" "}

              <span className="font-semibold text-gray-900">

                {from + 1}–
                {Math.min(
                  from + articles.length,
                  totalFiltered
                )}

              </span>

              {" "}of{" "}

              <span className="font-semibold text-gray-900">

                {formatNumber(totalFiltered)}

              </span>

              {" "}publications

            </p>

            <span className="text-[11px] text-gray-400">

              Latest publication date first

            </span>

          </div>

          {/* ========================================
              DESKTOP PUBLICATION TABLE
              ======================================== */}

          <div className="hidden overflow-x-auto border border-gray-200 bg-white xl:block">

            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="border-b border-gray-200 bg-gray-50">

                <tr>

                  <th
                    scope="col"
                    className="px-5 py-4 text-[10px] font-semibold uppercase tracking-wider text-gray-600"
                  >
                    Publication
                  </th>

                  <th
                    scope="col"
                    className="px-4 py-4 text-[10px] font-semibold uppercase tracking-wider text-gray-600"
                  >
                    Category
                  </th>

                  <th
                    scope="col"
                    className="px-4 py-4 text-[10px] font-semibold uppercase tracking-wider text-gray-600"
                  >
                    Publication Date
                  </th>

                  <th
                    scope="col"
                    className="px-4 py-4 text-[10px] font-semibold uppercase tracking-wider text-gray-600"
                  >
                    Status
                  </th>

                  <th
                    scope="col"
                    className="px-5 py-4 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-600"
                  >
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {articles.map((article) => (

                  <tr
                    key={article.id}
                    className="transition-colors hover:bg-gray-50/70"
                  >

                    {/* ARTICLE INFORMATION */}

                    <td className="min-w-[280px] px-5 py-5 align-top">

                      <div className="flex items-start gap-4">

                        <ArticleThumbnail
                          article={article}
                        />

                        <div className="min-w-0">

                          <Link
                            href={`/admin/news/${article.id}`}
                            className="line-clamp-2 text-sm font-semibold leading-relaxed text-gray-900 hover:text-primary"
                          >

                            {article.title}

                          </Link>

                          <p className="mt-1 text-[11px] text-gray-500">

                            {article.author ||
                              "BDI Editorial Team"}

                          </p>

                          <p className="mt-1 max-w-[240px] truncate text-[10px] text-gray-400">

                            /{article.slug}

                          </p>

                          {(article.is_featured ||
                            article.is_sponsored) && (

                            <div className="mt-3">

                              <PublicationLabels
                                article={article}
                              />

                            </div>

                          )}

                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}

                    <td className="px-4 py-5 align-top">

                      <Link
                        href={buildUrl(filters, {
                          category: article.category,
                          page: 1,
                        })}
                        className="inline-block bg-[#EAF3EE] px-2.5 py-1.5 text-[10px] font-semibold leading-relaxed text-primary hover:bg-primary hover:text-white"
                      >

                        {getCategoryLabel(
                          article.category
                        )}

                      </Link>

                      {article.is_sponsored &&
                        article.sponsor_name && (

                          <p className="mt-2 max-w-[150px] break-words text-[10px] leading-relaxed text-gray-500">

                            Sponsor:{" "}
                            {article.sponsor_name}

                          </p>

                        )}

                    </td>

                    {/* PUBLICATION DATE */}

                    <td className="whitespace-nowrap px-4 py-5 align-top">

                      <p className="text-xs font-medium text-gray-700">

                        {formatDate(
                          article.published_at
                        )}

                      </p>

                      {article.updated_at && (

                        <p className="mt-2 text-[10px] text-gray-400">

                          Updated:{" "}
                          {formatDate(
                            article.updated_at
                          )}

                        </p>

                      )}

                    </td>

                    {/* PUBLICATION STATUS */}

                    <td className="px-4 py-5 align-top">

                      <NewsActions
                        id={article.id}
                        isPublished={
                          Boolean(article.is_published)
                        }
                      />

                    </td>

                    {/* ACTIONS */}

                    <td className="px-5 py-5 align-top">

                      <ArticleLinks
                        article={article}
                      />

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* ========================================
              MOBILE AND TABLET PUBLICATION CARDS
              ======================================== */}

          <div className="grid gap-3 border border-gray-200 bg-gray-50 p-3 sm:grid-cols-2 sm:p-4 xl:hidden">

            {articles.map((article) => (

              <article
                key={article.id}
                className="min-w-0 border border-gray-200 bg-white p-4"
              >

                <div className="flex items-start gap-3">

                  <ArticleThumbnail
                    article={article}
                  />

                  <div className="min-w-0 flex-1">

                    <Link
                      href={`/admin/news/${article.id}`}
                      className="line-clamp-3 text-sm font-semibold leading-relaxed text-gray-900 hover:text-primary"
                    >

                      {article.title}

                    </Link>

                    <p className="mt-2 text-[11px] text-gray-500">

                      {article.author ||
                        "BDI Editorial Team"}

                    </p>

                  </div>

                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">

                  <Link
                    href={buildUrl(filters, {
                      category: article.category,
                      page: 1,
                    })}
                    className="bg-[#EAF3EE] px-2.5 py-1.5 text-[10px] font-semibold text-primary"
                  >

                    {getCategoryLabel(
                      article.category
                    )}

                  </Link>

                  <PublicationLabels
                    article={article}
                  />

                </div>

                {article.is_sponsored &&
                  article.sponsor_name && (

                    <p className="mt-3 break-words text-[11px] text-gray-500">

                      Sponsor:{" "}
                      {article.sponsor_name}

                    </p>

                  )}

                <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">

                  <div className="flex items-center justify-between gap-3 text-[11px]">

                    <span className="text-gray-500">
                      Publication date
                    </span>

                    <span className="font-medium text-gray-700">

                      {formatDate(
                        article.published_at
                      )}

                    </span>

                  </div>

                  {article.updated_at && (

                    <div className="flex items-center justify-between gap-3 text-[11px]">

                      <span className="text-gray-500">
                        Last updated
                      </span>

                      <span className="text-gray-700">

                        {formatDate(
                          article.updated_at
                        )}

                      </span>

                    </div>

                  )}

                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

                  <NewsActions
                    id={article.id}
                    isPublished={
                      Boolean(article.is_published)
                    }
                  />

                  <ArticleLinks
                    article={article}
                  />

                </div>

              </article>

            ))}

          </div>

          {/* ========================================
              PAGINATION
              ======================================== */}

          {totalPages > 1 && (

            <nav
              aria-label="Publication archive pagination"
              className="flex flex-wrap items-center justify-between gap-4 border border-t-0 border-gray-200 bg-white p-4 sm:p-5"
            >

              <p className="text-xs text-gray-500">

                Page {filters.page} of {totalPages}

              </p>

              <div className="flex flex-wrap items-center gap-1.5">

                {/* PREVIOUS PAGE */}

                {filters.page > 1 ? (

                  <Link
                    href={buildUrl(filters, {
                      page: filters.page - 1,
                    })}
                    aria-label="Previous page"
                    className="inline-flex h-9 w-9 items-center justify-center border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                  >

                    <ChevronLeft className="h-4 w-4" />

                  </Link>

                ) : (

                  <span
                    aria-disabled="true"
                    className="inline-flex h-9 w-9 items-center justify-center border border-gray-100 text-gray-300"
                  >

                    <ChevronLeft className="h-4 w-4" />

                  </span>

                )}

                {/* PAGE NUMBERS */}

                {pageNumbers.map((page) => (

                  <Link
                    key={page}
                    href={buildUrl(filters, {
                      page,
                    })}
                    aria-current={
                      page === filters.page
                        ? "page"
                        : undefined
                    }
                    className={`inline-flex h-9 min-w-9 items-center justify-center border px-2 text-xs font-semibold ${
                      page === filters.page
                        ? "border-primary bg-primary text-white"
                        : "border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                    }`}
                  >

                    {page}

                  </Link>

                ))}

                {/* NEXT PAGE */}

                {filters.page < totalPages ? (

                  <Link
                    href={buildUrl(filters, {
                      page: filters.page + 1,
                    })}
                    aria-label="Next page"
                    className="inline-flex h-9 w-9 items-center justify-center border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                  >

                    <ChevronRight className="h-4 w-4" />

                  </Link>

                ) : (

                  <span
                    aria-disabled="true"
                    className="inline-flex h-9 w-9 items-center justify-center border border-gray-100 text-gray-300"
                  >

                    <ChevronRight className="h-4 w-4" />

                  </span>

                )}

              </div>

            </nav>

          )}

        </>

      ) : (

        /* ==========================================
           EMPTY STATE
           ========================================== */

        <section className="border border-gray-200 bg-white px-6 py-16 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center bg-[#EAF3EE]">

            <Newspaper
              className="h-8 w-8 text-primary"
              strokeWidth={1.4}
            />

          </div>

          <h2 className="font-serif text-2xl font-semibold text-gray-900">

            {hasFilters
              ? "No matching publications"
              : totalFiltered > 0
                ? "No publications on this page"
                : "No publications yet"}

          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-500">

            {hasFilters
              ? "Try a different keyword, category or editorial status."
              : totalFiltered > 0
                ? "Return to the first page of the publication archive."
                : "Create your first publication to begin building the BDI news and editorial archive."}

          </p>

          {hasFilters || totalFiltered > 0 ? (

            <Link
              href="/admin/news"
              className="mt-6 inline-flex items-center gap-2 border border-primary px-5 py-3 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
            >

              <X className="h-4 w-4" />

              Reset Archive

            </Link>

          ) : (

            <Link
              href="/admin/news/new"
              className="mt-6 inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-semibold text-white hover:bg-primary-dark"
            >

              <Plus className="h-4 w-4" />

              Create First Publication

            </Link>

          )}

        </section>

      )}

      {/* ============================================
          EDITORIAL GUIDANCE
          ============================================ */}

      <section className="mt-8 border border-gray-200 bg-white p-5 sm:p-6">

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

          <div className="flex items-start gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EAF3EE]">

              <FileText className="h-5 w-5 text-primary" />

            </div>

            <div>

              <h2 className="font-serif text-lg font-semibold text-gray-900">
                Editorial Classification
              </h2>

              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-500">

                Assign each publication to its most
                relevant category. Maintain accurate
                headlines, credible sources, appropriate
                photograph credits and clear commercial
                disclosures for sponsored content.

              </p>

            </div>

          </div>

          <Link
            href="/media/news"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-primary hover:underline"
          >

            Explore Public News Centre

            <ArrowUpRight className="h-4 w-4" />

          </Link>

        </div>

      </section>

    </div>
  );
}
