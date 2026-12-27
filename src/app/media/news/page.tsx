
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Search,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  Mail,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { resolveAdvertisements } from "@/lib/advertising";
import AdSlot from "@/components/AdSlot";

// =========================================================
// CONFIGURATION
// =========================================================

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://mx2bdi.com"
).replace(/\/+$/, "");

const pagePath = "/media/news";

const pageSize = 9;

const heroImage =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1782101239/2_slt7ei.jpg";

const fallbackImage =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80";

const categories = [
  {
    value: "economic_development",
    label: "Economic Development",
  },
  {
    value: "investment",
    label: "Investment",
  },
  {
    value: "press_releases",
    label: "Press Releases",
  },
  {
    value: "public_policy",
    label: "Public Policy",
  },
  {
    value: "business_enterprise",
    label: "Business & Enterprise",
  },
  {
    value: "institutional_updates",
    label: "Institutional Updates",
  },
  {
    value: "insights_analysis",
    label: "Insights & Analysis",
  },
  {
    value: "infrastructure",
    label: "Infrastructure",
  },
  {
    value: "innovation_technology",
    label: "Innovation & Technology",
  },
  {
    value: "opportunities",
    label: "Opportunities",
  },
];

// =========================================================
// TYPES
// =========================================================

interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  published_at: string | null;
  category: string;
  author: string;
  is_featured: boolean;
  is_sponsored: boolean;
  sponsor_name: string | null;
}

interface NewsFilters {
  q: string;
  category: string;
  year: string;
  page: number;
}

type PageProps = {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    year?: string | string[];
    page?: string | string[];
  }>;
};

const articleFields = `
  id,
  slug,
  title,
  excerpt,
  image_url,
  published_at,
  category,
  author,
  is_featured,
  is_sponsored,
  sponsor_name
`;

// =========================================================
// HELPERS
// =========================================================

function firstValue(
  value?: string | string[]
) {
  return Array.isArray(value)
    ? value[0] || ""
    : value || "";
}

function getCategoryLabel(category: string) {
  return (
    categories.find(
      (item) => item.value === category
    )?.label || "Institutional Updates"
  );
}

function formatDate(
  value?: string | null,
  short = false
) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: short ? "short" : "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(date);
}

function normalizeFilters(
  params: Awaited<PageProps["searchParams"]>
): NewsFilters {
  const q = firstValue(params.q)
    .trim()
    .slice(0, 100);

  const requestedCategory =
    firstValue(params.category);

  const category = categories.some(
    (item) => item.value === requestedCategory
  )
    ? requestedCategory
    : "";

  const requestedYear =
    firstValue(params.year);

  const currentYear = new Date().getFullYear();

  const year =
    /^\d{4}$/.test(requestedYear) &&
    Number(requestedYear) >= 1900 &&
    Number(requestedYear) <= currentYear
      ? requestedYear
      : "";

  const requestedPage = Number(
    firstValue(params.page) || "1"
  );

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? Math.min(requestedPage, 10000)
      : 1;

  return {
    q,
    category,
    year,
    page,
  };
}

function buildUrl(
  filters: NewsFilters,
  changes: Partial<NewsFilters> = {}
) {
  const values = {
    ...filters,
    ...changes,
  };

  const params = new URLSearchParams();

  if (values.q) {
    params.set("q", values.q);
  }

  if (values.category) {
    params.set("category", values.category);
  }

  if (values.year) {
    params.set("year", values.year);
  }

  if (values.page > 1) {
    params.set("page", String(values.page));
  }

  const query = params.toString();

  return query
    ? `${pagePath}?${query}`
    : pagePath;
}

// =========================================================
// DYNAMIC SEO
// =========================================================

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const filters = normalizeFilters(
    await searchParams
  );

  const title = filters.category
    ? `${getCategoryLabel(filters.category)} — News & Insights`
    : "News & Insights";

  const description =
    "Economic development news, investment updates, public policy, institutional announcements and research-informed perspectives from the Bauchi State Development Initiative.";

  const canonical = `${siteUrl}${buildUrl(
    {
      ...filters,
      q: "",
    }
  )}`;

  return {
    title,

    description,

    alternates: {
      canonical,
    },

    robots: {
      index: !filters.q,
      follow: true,
    },

    openGraph: {
      title: `${title} | BDI`,
      description,
      url: canonical,
      type: "website",
      locale: "en_NG",
      images: [heroImage],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [heroImage],
    },
  };
}

// =========================================================
// PUBLICATION CLASSIFICATION
// =========================================================

function ArticleCategory({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">

      <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">

        {getCategoryLabel(article.category)}

      </span>

      {article.is_sponsored && (

        <span className="border border-[#D4AF37]/40 bg-[#FAF6E8] px-2 py-1 text-[10px] font-semibold text-[#8C6D16]">

          Sponsored Content

        </span>

      )}

    </div>
  );
}

function ArticleDate({
  article,
}: {
  article: NewsArticle;
}) {
  const date = formatDate(
    article.published_at
  );

  if (!date) return null;

  return (
    <time
      dateTime={article.published_at || undefined}
      className="text-[11px] text-ink-muted"
    >
      {date}
    </time>
  );
}

// =========================================================
// FEATURED PUBLICATION
// =========================================================

function FeaturedArticle({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <article className="group min-w-0">

      <Link
        href={`/media/news/${article.slug}`}
        className="block"
      >

        <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">

          <Image
            src={
              article.image_url ||
              fallbackImage
            }
            alt={article.title}
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />

        </div>

        <div className="pt-5 sm:pt-6">

          <ArticleCategory article={article} />

          <h2 className="mt-3 break-words font-serif text-[27px] font-semibold leading-tight tracking-tight text-primary-dark transition-colors group-hover:text-primary sm:text-[34px] lg:text-[40px]">

            {article.title}

          </h2>

          {article.excerpt && (

            <p className="mt-4 line-clamp-3 max-w-3xl text-sm leading-[1.8] text-ink-secondary sm:text-[15px]">

              {article.excerpt}

            </p>

          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">

            <ArticleDate article={article} />

            <span className="h-1 w-1 rounded-full bg-ink-muted" />

            <span className="text-[11px] text-ink-muted">

              {article.author ||
                "BDI Editorial Team"}

            </span>

          </div>

          {article.is_sponsored &&
            article.sponsor_name && (

              <p className="mt-3 text-xs text-ink-muted">

                Sponsored by{" "}
                {article.sponsor_name}

              </p>

            )}

          <span className="editorial-link mt-5">

            Read full publication

            <ArrowRight className="h-4 w-4" />

          </span>

        </div>

      </Link>

    </article>
  );
}

// =========================================================
// NEWS ARCHIVE CARD
// =========================================================

function ArchiveArticle({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <article className="group min-w-0 border-b border-line pb-6">

      <Link
        href={`/media/news/${article.slug}`}
        className="flex h-full flex-col"
      >

        <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">

          <Image
            src={
              article.image_url ||
              fallbackImage
            }
            alt={article.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

        </div>

        <div className="flex flex-1 flex-col pt-5">

          <ArticleCategory article={article} />

          <h3 className="mt-3 break-words font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-primary sm:text-[22px]">

            {article.title}

          </h3>

          {article.excerpt && (

            <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-ink-secondary">

              {article.excerpt}

            </p>

          )}

          {article.is_sponsored &&
            article.sponsor_name && (

              <p className="mt-3 text-[11px] text-ink-muted">

                Sponsored by{" "}
                {article.sponsor_name}

              </p>

            )}

          <div className="mt-auto pt-5">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <ArticleDate article={article} />

              <ArrowUpRight
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />

            </div>

          </div>

        </div>

      </Link>

    </article>
  );
}

// =========================================================
// NEWS CENTRE
// =========================================================

export default async function NewsPage({
  searchParams,
}: PageProps) {
  const filters = normalizeFilters(
    await searchParams
  );

  const supabase = await createClient();

  const hasFilters = Boolean(
    filters.q ||
      filters.category ||
      filters.year
  );

  const showFeatured =
    !hasFilters && filters.page === 1;

  // =======================================================
  // BUILD PUBLICATION QUERY
  // =======================================================

  let archiveQuery = supabase
    .from("news")
    .select(articleFields, {
      count: "exact",
    })
    .eq("is_published", true);

  if (filters.category) {
    archiveQuery = archiveQuery.eq(
      "category",
      filters.category
    );
  }

  if (filters.year) {
    const nextYear =
      Number(filters.year) + 1;

    archiveQuery = archiveQuery
      .gte(
        "published_at",
        `${filters.year}-01-01T00:00:00+01:00`
      )
      .lt(
        "published_at",
        `${nextYear}-01-01T00:00:00+01:00`
      );
  }

  if (filters.q) {
    // Remove PostgREST filter syntax and
    // wildcard characters from user input.

    const safeSearch = filters.q
      .replace(/[(),."\\%_*]/g, " ")
      .trim();

    if (safeSearch) {
      archiveQuery = archiveQuery.or(
        `title.ilike.%${safeSearch}%,excerpt.ilike.%${safeSearch}%`
      );
    }
  }

  const from =
    (filters.page - 1) * pageSize;

  const to = from + pageSize - 1;

  // =======================================================
  // RETRIEVE CONTENT AND ADVERTISEMENTS
  // =======================================================

  const [
    archiveRes,
    featuredRes,
    latestRes,
    advertisements,
    oldestRes,
  ] = await Promise.all([

    archiveQuery
      .order("published_at", {
        ascending: false,
        nullsFirst: false,
      })
      .order("id", {
        ascending: false,
      })
      .range(from, to),

    supabase
      .from("news")
      .select(articleFields)
      .eq("is_published", true)
      .eq("is_featured", true)
      .eq("is_sponsored", false)
      .order("published_at", {
        ascending: false,
        nullsFirst: false,
      })
      .limit(1),

    supabase
      .from("news")
      .select(articleFields)
      .eq("is_published", true)
      .eq("is_sponsored", false)
      .order("published_at", {
        ascending: false,
        nullsFirst: false,
      })
      .limit(6),

    resolveAdvertisements([
      "news_leaderboard",
      "news_sidebar",
    ]),

    supabase
      .from("news")
      .select("published_at")
      .eq("is_published", true)
      .not("published_at", "is", null)
      .order("published_at", {
        ascending: true,
      })
      .limit(1),

  ]);

  const articles =
    (archiveRes.data || []) as NewsArticle[];

  const latest =
    (latestRes.data || []) as NewsArticle[];

  const featured =
    (featuredRes.data?.[0] as
      | NewsArticle
      | undefined) ||
    latest[0];

  const latestHeadlines = latest
    .filter(
      (article) =>
        article.id !== featured?.id
    )
    .slice(0, 4);

  const totalArticles =
    archiveRes.count || 0;

  const totalPages = Math.max(
    1,
    Math.ceil(totalArticles / pageSize)
  );

  const currentYear =
    new Date().getFullYear();

  const oldestDate =
    oldestRes.data?.[0]?.published_at;

  const parsedOldestYear = oldestDate
    ? new Date(oldestDate).getFullYear()
    : currentYear;

  const oldestYear =
    Number.isFinite(parsedOldestYear)
      ? Math.max(
          1900,
          Math.min(
            parsedOldestYear,
            currentYear
          )
        )
      : currentYear;

  const years = Array.from(
    {
      length:
        currentYear - oldestYear + 1,
    },
    (_, index) => currentYear - index
  );

  const leaderboard =
    advertisements.news_leaderboard;

  const sidebarAd =
    advertisements.news_sidebar;

  const hasLeaderboard = Boolean(
    leaderboard?.enabled &&
      (leaderboard.directAd ||
        leaderboard.slotId)
  );

  const hasSidebarAd = Boolean(
    sidebarAd?.enabled &&
      (sidebarAd.directAd ||
        sidebarAd.slotId)
  );

  // =======================================================
  // STRUCTURED DATA
  // =======================================================

  const jsonLd = {
    "@context": "https://schema.org",

    "@type": "CollectionPage",

    "@id": `${siteUrl}${pagePath}#webpage`,

    url: `${siteUrl}${buildUrl(filters)}`,

    name: "BDI News & Insights",

    description:
      "Economic development news, investment updates and institutional publications from the Bauchi State Development Initiative.",

    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },

    publisher: {
      "@id": `${siteUrl}/#organization`,
    },

    inLanguage: "en-NG",
  };

  return (
    <div className="bg-white">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLd
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* =============================================
          01. INSTITUTIONAL PAGE HEADING
          ============================================= */}

      <section className="border-b border-line bg-[#F7F8F5]">

        <div className="site-container py-9 sm:py-12 lg:py-16">

          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted"
          >

            <Link
              href="/"
              className="hover:text-primary"
            >
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <span>Media Centre</span>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="text-primary"
            >
              News & Insights
            </span>

          </nav>

          <div className="max-w-4xl">

            <p className="eyebrow mb-4">

              BDI Media Centre

            </p>

            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-primary-dark sm:text-5xl lg:text-[60px]">

              News & Insights

            </h1>

            <p className="mt-5 max-w-3xl text-sm leading-[1.8] text-ink-secondary sm:text-base">

              Economic developments, investment
              intelligence, institutional announcements
              and perspectives shaping the future
              of Bauchi State.

            </p>

          </div>

        </div>

      </section>

      {/* =============================================
          02. PUBLICATION CATEGORY NAVIGATION
          ============================================= */}

      <section className="border-b border-line bg-white">

        <div className="site-container">

          <nav
            aria-label="Publication categories"
            className="flex gap-6 overflow-x-auto whitespace-nowrap"
          >

            <Link
              href={pagePath}
              aria-current={
                !filters.category
                  ? "page"
                  : undefined
              }
              className={`shrink-0 border-b-2 py-5 text-xs font-semibold transition-colors ${
                !filters.category
                  ? "border-primary text-primary"
                  : "border-transparent text-ink-muted hover:text-primary"
              }`}
            >

              All Publications

            </Link>

            {categories.map((category) => (

              <Link
                key={category.value}
                href={buildUrl(filters, {
                  category: category.value,
                  page: 1,
                })}
                aria-current={
                  filters.category ===
                  category.value
                    ? "page"
                    : undefined
                }
                className={`shrink-0 border-b-2 py-5 text-xs font-semibold transition-colors ${
                  filters.category ===
                  category.value
                    ? "border-primary text-primary"
                    : "border-transparent text-ink-muted hover:text-primary"
                }`}
              >

                {category.label}

              </Link>

            ))}

          </nav>

        </div>

      </section>

      {/* =============================================
          03. SEARCH AND FILTERS
          ============================================= */}

      <section className="border-b border-line bg-white">

        <div className="site-container py-5">

          <form
            action={pagePath}
            method="GET"
            className="grid gap-3 md:grid-cols-[minmax(0,1fr)_230px_150px_auto]"
          >

            <div className="relative min-w-0">

              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />

              <input
                type="search"
                name="q"
                defaultValue={filters.q}
                maxLength={100}
                placeholder="Search news and publications..."
                aria-label="Search publications"
                className="h-12 w-full border border-line bg-white pl-11 pr-4 text-sm text-ink outline-none focus:border-primary"
              />

            </div>

            <select
              name="category"
              defaultValue={filters.category}
              aria-label="Filter by category"
              className="h-12 min-w-0 border border-line bg-white px-3 text-xs text-ink outline-none focus:border-primary"
            >

              <option value="">
                All categories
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

            <select
              name="year"
              defaultValue={filters.year}
              aria-label="Filter by publication year"
              className="h-12 border border-line bg-white px-3 text-xs text-ink outline-none focus:border-primary"
            >

              <option value="">
                All years
              </option>

              {years.map((year) => (

                <option
                  key={year}
                  value={year}
                >
                  {year}
                </option>

              ))}

            </select>

            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 bg-[#0F4C3A] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#092E22]"
            >

              <Search className="h-4 w-4" />

              Search

            </button>

          </form>

          {hasFilters && (

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

              <p className="text-xs text-ink-muted">

                Showing results

                {filters.q && (
                  <> for “{filters.q}”</>
                )}

                {filters.category && (
                  <>
                    {" "}in{" "}
                    {getCategoryLabel(
                      filters.category
                    )}
                  </>
                )}

                {filters.year && (
                  <> from {filters.year}</>
                )}

              </p>

              <Link
                href={pagePath}
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary"
              >

                <X className="h-3.5 w-3.5" />

                Clear filters

              </Link>

            </div>

          )}

        </div>

      </section>

      {/* =============================================
          04. FEATURED EDITORIAL SECTION
          ============================================= */}

      {showFeatured && featured && (

        <section className="border-b border-line bg-white">

          <div className="site-container py-10 sm:py-14">

            <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)] lg:gap-12">

              <div className="min-w-0">

                <div className="mb-5 flex items-center justify-between">

                  <p className="eyebrow">

                    Featured Publication

                  </p>

                  <span className="text-[10px] uppercase tracking-wide text-ink-muted">

                    BDI Editorial

                  </span>

                </div>

                <FeaturedArticle
                  article={featured}
                />

              </div>

              <aside className="min-w-0 lg:border-l lg:border-line lg:pl-10">

                <div className="mb-5 flex items-center justify-between border-b border-line pb-4">

                  <h2 className="font-serif text-2xl font-semibold text-primary-dark">

                    Latest Headlines

                  </h2>

                  <Newspaper
                    className="h-5 w-5 text-primary"
                    strokeWidth={1.5}
                  />

                </div>

                <div className="divide-y divide-line">

                  {latestHeadlines.map(
                    (article) => (

                      <article
                        key={article.id}
                        className="group py-5 first:pt-0"
                      >

                        <Link
                          href={`/media/news/${article.slug}`}
                          className="block"
                        >

                          <ArticleCategory
                            article={article}
                          />

                          <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-primary sm:text-xl">

                            {article.title}

                          </h3>

                          <div className="mt-3 flex items-center justify-between gap-3">

                            <ArticleDate
                              article={article}
                            />

                            <ArrowUpRight className="h-4 w-4 text-primary" />

                          </div>

                        </Link>

                      </article>

                    )
                  )}

                  {latestHeadlines.length === 0 && (

                    <p className="py-5 text-sm leading-relaxed text-ink-muted">

                      Additional editorial updates
                      will appear here as they are
                      published.

                    </p>

                  )}

                </div>

                <div className="mt-6 border-t border-line pt-5">

                  <Link
                    href="#publication-archive"
                    className="editorial-link"
                  >

                    Explore all publications

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              </aside>

            </div>

          </div>

        </section>

      )}

      {/* =============================================
          05. LEADERBOARD ADVERTISEMENT
          ============================================= */}

      {hasLeaderboard &&
        leaderboard &&
        totalArticles > 0 && (

          <div className="site-container">

            <AdSlot {...leaderboard} />

          </div>

        )}

      {/* =============================================
          06. PUBLICATION ARCHIVE
          ============================================= */}

      <section
        id="publication-archive"
        className="section-space bg-[#F7F8F5]"
      >

        <div className="site-container">

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">

            <div>

              <p className="eyebrow mb-3">

                Publication Archive

              </p>

              <h2 className="font-serif text-3xl font-semibold tracking-tight text-primary-dark sm:text-4xl">

                {filters.category
                  ? getCategoryLabel(
                      filters.category
                    )
                  : filters.q
                    ? "Search Results"
                    : "All Publications"}

              </h2>

            </div>

            <span className="text-xs text-ink-muted">

              {totalArticles.toLocaleString(
                "en-NG"
              )}{" "}

              {totalArticles === 1
                ? "publication"
                : "publications"}

            </span>

          </div>

          <div className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-12">

            {/* MAIN PUBLICATIONS */}

            <div className="min-w-0">

              {archiveRes.error ? (

                <div className="border border-line bg-white px-6 py-14 text-center">

                  <Newspaper className="mx-auto mb-5 h-9 w-9 text-primary" />

                  <h3 className="font-serif text-2xl font-semibold text-primary-dark">

                    Publications temporarily unavailable

                  </h3>

                  <p className="mt-3 text-sm text-ink-muted">

                    Please try again shortly.

                  </p>

                  <Link
                    href={buildUrl(filters)}
                    className="btn btn-primary mt-6"
                  >

                    Try again

                  </Link>

                </div>

              ) : articles.length > 0 ? (

                <div className="grid min-w-0 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">

                  {articles.map((article) => (

                    <ArchiveArticle
                      key={article.id}
                      article={article}
                    />

                  ))}

                </div>

              ) : (

                <div className="border border-line bg-white px-6 py-16 text-center">

                  <Search
                    className="mx-auto mb-5 h-10 w-10 text-primary"
                    strokeWidth={1.4}
                  />

                  <h3 className="font-serif text-2xl font-semibold text-primary-dark">

                    No publications found

                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">

                    {hasFilters
                      ? "Try a different search term or adjust your publication filters."
                      : "Published articles will appear here as they become available."}

                  </p>

                  <Link
                    href={pagePath}
                    className="btn btn-primary mt-6"
                  >

                    View all publications

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              )}

              {/* =====================================
                  PAGINATION
                  ===================================== */}

              {!archiveRes.error &&
                totalPages > 1 && (

                  <nav
                    aria-label="Publication pagination"
                    className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6"
                  >

                    <p className="text-xs text-ink-muted">

                      Page {filters.page} of{" "}
                      {totalPages}

                    </p>

                    <div className="flex flex-wrap items-center gap-2">

                      {filters.page > 1 && (

                        <Link
                          href={buildUrl(
                            filters,
                            {
                              page:
                                filters.page - 1,
                            }
                          )}
                          aria-label="Previous page"
                          className="flex h-10 w-10 items-center justify-center border border-line bg-white text-primary hover:border-primary"
                        >

                          <ChevronLeft className="h-4 w-4" />

                        </Link>

                      )}

                      {Array.from(
                        {
                          length: Math.min(
                            totalPages,
                            5
                          ),
                        },
                        (_, index) => {
                          const start =
                            Math.max(
                              1,
                              Math.min(
                                filters.page - 2,
                                totalPages - 4
                              )
                            );

                          return start + index;
                        }
                      ).map((page) => (

                        <Link
                          key={page}
                          href={buildUrl(
                            filters,
                            { page }
                          )}
                          aria-current={
                            filters.page === page
                              ? "page"
                              : undefined
                          }
                          className={`flex h-10 min-w-10 items-center justify-center border px-3 text-xs font-semibold ${
                            filters.page === page
                              ? "border-primary bg-[#0F4C3A] text-white"
                              : "border-line bg-white text-ink-secondary hover:border-primary hover:text-primary"
                          }`}
                        >

                          {page}

                        </Link>

                      ))}

                      {filters.page <
                        totalPages && (

                          <Link
                            href={buildUrl(
                              filters,
                              {
                                page:
                                  filters.page + 1,
                              }
                            )}
                            aria-label="Next page"
                            className="flex h-10 w-10 items-center justify-center border border-line bg-white text-primary hover:border-primary"
                          >

                            <ChevronRight className="h-4 w-4" />

                          </Link>

                        )}

                    </div>

                  </nav>

                )}

            </div>

            {/* =======================================
                PERMANENT EDITORIAL SIDEBAR
                ======================================= */}

            <aside
              aria-label="Publication resources"
              className="min-w-0 space-y-7"
            >

              {/* Publication Categories */}

              <div className="border border-line bg-white p-6">

                <h2 className="mb-5 border-b border-line pb-4 font-serif text-xl font-semibold text-primary-dark">

                  Explore by Subject

                </h2>

                <nav
                  aria-label="Publication subjects"
                  className="divide-y divide-line"
                >

                  {categories.map(
                    (category) => (

                      <Link
                        key={category.value}
                        href={buildUrl(
                          filters,
                          {
                            category:
                              category.value,
                            page: 1,
                          }
                        )}
                        className={`group flex items-center justify-between gap-3 py-3 text-xs leading-relaxed ${
                          filters.category ===
                          category.value
                            ? "font-semibold text-primary"
                            : "text-ink-secondary hover:text-primary"
                        }`}
                      >

                        {category.label}

                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-primary" />

                      </Link>

                    )
                  )}

                </nav>

              </div>

              {/* Desktop Advertisement */}

              {hasSidebarAd &&
                sidebarAd &&
                articles.length > 0 && (

                  <div className="hidden xl:block empty:hidden">

                    <AdSlot {...sidebarAd} />

                  </div>

                )}

              {/* Newsletter */}

              <div className="bg-[#092E22] p-7 text-white">

                <Mail
                  className="mb-5 h-7 w-7 text-[#F3E5AB]"
                  strokeWidth={1.4}
                />

                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F3E5AB]">

                  BDI Newsletter

                </p>

                <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight">

                  The Bauchi Development Brief

                </h2>

                <p className="mt-4 text-xs leading-[1.8] text-white/75">

                  Receive economic insights,
                  development news, investment
                  updates and institutional
                  announcements.

                </p>

                <a
                  href="#bdi-newsletter"
                  className="mt-6 inline-flex items-center gap-2 border border-white/30 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >

                  Subscribe

                  <ArrowRight className="h-4 w-4" />

                </a>

              </div>

              {/* Media Relations */}

              <div className="border border-line bg-white p-6">

                <p className="eyebrow mb-3">

                  Media Relations

                </p>

                <h2 className="font-serif text-xl font-semibold text-primary-dark">

                  Press & Media Enquiries

                </h2>

                <p className="mt-3 text-xs leading-[1.8] text-ink-secondary">

                  Contact BDI for official statements,
                  institutional information and
                  media-related enquiries.

                </p>

                <Link
                  href="/contact"
                  className="editorial-link mt-5"
                >

                  Contact BDI

                  <ArrowUpRight className="h-4 w-4" />

                </Link>

              </div>

              {/* Commercial Partnerships */}

              <div className="border border-line bg-white p-6">

                <p className="eyebrow mb-3">

                  Commercial Partnerships

                </p>

                <h2 className="font-serif text-xl font-semibold text-primary-dark">

                  Advertise with BDI

                </h2>

                <p className="mt-3 text-xs leading-[1.8] text-ink-secondary">

                  Explore advertising, sponsored
                  publications and institutional
                  sponsorship opportunities.

                </p>

                <Link
                  href="/advertise"
                  className="editorial-link mt-5"
                >

                  Advertising opportunities

                  <ArrowUpRight className="h-4 w-4" />

                </Link>

              </div>

            </aside>

          </div>

        </div>

      </section>

      {/* =============================================
          07. INSTITUTIONAL EDITORIAL STATEMENT
          ============================================= */}

      <section className="border-t border-line bg-white">

        <div className="site-container py-10 sm:py-12">

          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">

            <div className="max-w-3xl">

              <p className="eyebrow mb-3">

                Our Editorial Approach

              </p>

              <h2 className="font-serif text-2xl font-semibold text-primary-dark">

                Information for informed development.

              </h2>

              <p className="mt-3 text-xs leading-[1.9] text-ink-secondary sm:text-sm">

                The BDI News Centre provides information
                on economic development, investment,
                enterprise and institutional activities.
                Sponsored publications are identified
                separately from independent editorial
                content. BDI is an independent development
                initiative and is not an official
                government news service.

              </p>

            </div>

            <Link
              href="/about/bdi"
              className="btn btn-secondary"
            >

              About BDI

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}
