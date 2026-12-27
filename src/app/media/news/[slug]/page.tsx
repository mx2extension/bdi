
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Share2,
  Globe,
  MessageCircle,
  Mail,
  Newspaper,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { createBuildClient } from "@/lib/supabase/build";
import { resolveAdvertisements } from "@/lib/advertising";

import AdSlot from "@/components/AdSlot";

// =========================================================
// BDI — EDITORIAL CONFIGURATION
// =========================================================

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://mx2bdi.com"
).replace(/\/+$/, "");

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

export const dynamicParams = true;

// =========================================================
// TYPES
// =========================================================

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

interface RelatedArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  published_at: string | null;
  category: string;
  is_sponsored: boolean;
  sponsor_name: string | null;
}

const relatedFields = `
  id,
  slug,
  title,
  excerpt,
  image_url,
  published_at,
  category,
  is_sponsored,
  sponsor_name
`;

// =========================================================
// EDITORIAL HELPERS
// =========================================================

function getCategoryLabel(category?: string) {
  return (
    categories.find(
      (item) => item.value === category
    )?.label || "Institutional Updates"
  );
}

function getCategoryUrl(category?: string) {
  const validCategory = categories.find(
    (item) => item.value === category
  );

  return validCategory
    ? `/media/news?category=${encodeURIComponent(
        validCategory.value
      )}`
    : "/media/news";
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

function stripHtml(value?: string | null) {
  if (!value) return "";

  return value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getReadingTime(
  content?: string | null
) {
  const text = stripHtml(content);

  if (!text) return 0;

  const wordCount = text
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(
    1,
    Math.ceil(wordCount / 220)
  );
}

function getDescription(
  excerpt?: string | null,
  content?: string | null
) {
  const text =
    stripHtml(excerpt) ||
    stripHtml(content);

  if (!text) {
    return "Read the latest news, economic developments and institutional updates from the Bauchi State Development Initiative.";
  }

  if (text.length <= 160) {
    return text;
  }

  const shortened = text.slice(0, 157);
  const lastSpace = shortened.lastIndexOf(" ");

  return (
    shortened.slice(
      0,
      lastSpace > 100
        ? lastSpace
        : shortened.length
    ) + "..."
  );
}

// =========================================================
// STATIC PARAMETERS
// =========================================================

export async function generateStaticParams() {
  try {
    const supabase = createBuildClient();

    const { data: articles } = await supabase
      .from("news")
      .select("slug")
      .eq("is_published", true);

    return (articles || [])
      .filter((article) => article.slug)
      .map((article) => ({
        slug: article.slug,
      }));
  } catch {
    return [];
  }
}

// =========================================================
// ARTICLE METADATA
// =========================================================

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: article } = await supabase
    .from("news")
    .select(`
      title,
      excerpt,
      content,
      image_url,
      published_at,
      updated_at,
      author,
      category,
      tags,
      seo_title,
      seo_description
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!article) {
    return {
      title: "Publication Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const articleUrl =
    `${siteUrl}/media/news/${encodeURIComponent(slug)}`;

  const title =
    article.seo_title?.trim() ||
    article.title;

  const description =
    article.seo_description?.trim() ||
    getDescription(
      article.excerpt,
      article.content
    );

  const image =
    article.image_url || fallbackImage;

  const author =
    article.author || "BDI Editorial Team";

  return {
    title,

    description,

    authors: [
      {
        name: author,
      },
    ],

    publisher:
      "Bauchi State Development Initiative",

    keywords: Array.isArray(article.tags)
      ? article.tags
      : undefined,

    alternates: {
      canonical: articleUrl,
    },

    openGraph: {
      title,
      description,
      url: articleUrl,
      siteName:
        "Bauchi State Development Initiative",
      type: "article",
      locale: "en_NG",

      publishedTime:
        article.published_at || undefined,

      modifiedTime:
        article.updated_at ||
        article.published_at ||
        undefined,

      authors: [author],

      section: getCategoryLabel(
        article.category
      ),

      tags: Array.isArray(article.tags)
        ? article.tags
        : undefined,

      images: [
        {
          url: image,
          alt: article.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    robots: {
      index: true,
      follow: true,

      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

// =========================================================
// RELATED PUBLICATION CARD
// =========================================================

function RelatedPublication({
  article,
}: {
  article: RelatedArticle;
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
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />

        </div>

        <div className="flex flex-1 flex-col pt-5">

          <div className="flex flex-wrap items-center gap-2">

            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">

              {getCategoryLabel(
                article.category
              )}

            </span>

            {article.is_sponsored && (

              <span className="bg-[#FAF6E8] px-2 py-1 text-[10px] font-semibold text-[#8C6D16]">

                Sponsored Content

              </span>

            )}

          </div>

          <h3 className="mt-3 break-words font-serif text-xl font-semibold leading-snug text-primary-dark transition-colors group-hover:text-primary sm:text-2xl">

            {article.title}

          </h3>

          {article.excerpt && (

            <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-ink-secondary">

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

            <div className="flex items-center justify-between gap-3">

              <time
                dateTime={
                  article.published_at ||
                  undefined
                }
                className="text-[11px] text-ink-muted"
              >

                {formatDate(
                  article.published_at,
                  true
                )}

              </time>

              <ArrowUpRight className="h-4 w-4 text-primary" />

            </div>

          </div>

        </div>

      </Link>

    </article>
  );
}

// =========================================================
// INDIVIDUAL NEWS PUBLICATION
// =========================================================

export default async function NewsDetail({
  params,
}: PageProps) {
  const { slug } = await params;

  const supabase = await createClient();

  // Only published articles are publicly accessible.

  const { data: article } = await supabase
    .from("news")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!article) {
    notFound();
  }

  // =======================================================
  // RELATED PUBLICATIONS AND ADVERTISING
  // =======================================================

  const [
    relatedCategoryRes,
    latestRes,
    advertisements,
  ] = await Promise.all([

    supabase
      .from("news")
      .select(relatedFields)
      .eq("is_published", true)
      .eq("category", article.category)
      .neq("slug", slug)
      .order("published_at", {
        ascending: false,
        nullsFirst: false,
      })
      .limit(3),

    supabase
      .from("news")
      .select(relatedFields)
      .eq("is_published", true)
      .eq("is_sponsored", false)
      .neq("slug", slug)
      .order("published_at", {
        ascending: false,
        nullsFirst: false,
      })
      .limit(6),

    resolveAdvertisements([
      "article_in_content",
      "article_sidebar",
    ]),

  ]);

  const categoryRelated =
    (relatedCategoryRes.data ||
      []) as RelatedArticle[];

  const latest =
    (latestRes.data ||
      []) as RelatedArticle[];

  const relatedMap = new Map<
    string,
    RelatedArticle
  >();

  for (const item of [
    ...categoryRelated,
    ...latest,
  ]) {
    if (!relatedMap.has(item.id)) {
      relatedMap.set(item.id, item);
    }
  }

  const related = Array.from(
    relatedMap.values()
  ).slice(0, 3);

  const latestHeadlines =
    latest.slice(0, 4);

  const inContentAd =
    advertisements.article_in_content;

  const sidebarAd =
    advertisements.article_sidebar;

  // Keep sponsored publications free from
  // additional third-party advertising.

  const hasInContentAd = Boolean(
    !article.is_sponsored &&
      inContentAd?.enabled &&
      (inContentAd.directAd ||
        inContentAd.slotId)
  );

  const hasSidebarAd = Boolean(
    !article.is_sponsored &&
      sidebarAd?.enabled &&
      (sidebarAd.directAd ||
        sidebarAd.slotId)
  );

  // =======================================================
  // PUBLICATION DETAILS
  // =======================================================

  const articleUrl =
    `${siteUrl}/media/news/${encodeURIComponent(
      article.slug
    )}`;

  const encodedUrl =
    encodeURIComponent(articleUrl);

  const encodedTitle =
    encodeURIComponent(article.title);

  const author =
    article.author || "BDI Editorial Team";

  const categoryLabel =
    getCategoryLabel(article.category);

  const categoryUrl =
    getCategoryUrl(article.category);

  const publishedDate =
    formatDate(article.published_at);

  const updatedDate =
    formatDate(article.updated_at);

  const readingTime =
    getReadingTime(article.content);

  const tags: string[] = Array.isArray(
    article.tags
  )
    ? Array.from(
        new Set<string>(
          article.tags
            .filter(
              (tag: unknown): tag is string =>
                typeof tag === "string"
            )
            .map((tag: string) => tag.trim())
            .filter(Boolean)
        )
      )
    : [];

  const showUpdatedDate = Boolean(
    updatedDate &&
      publishedDate &&
      updatedDate !== publishedDate &&
      new Date(article.updated_at).getTime() >
        new Date(article.published_at).getTime()
  );

  // =======================================================
  // STRUCTURED DATA
  // =======================================================

  const jsonLd = {
    "@context": "https://schema.org",

    "@type":
      article.category === "insights_analysis"
        ? "Article"
        : "NewsArticle",

    "@id": `${articleUrl}#article`,

    url: articleUrl,

    headline: article.title,

    description: getDescription(
      article.excerpt,
      article.content
    ),

    image: article.image_url
      ? [article.image_url]
      : undefined,

    datePublished:
      article.published_at || undefined,

    dateModified:
      article.updated_at ||
      article.published_at ||
      undefined,

    author: {
      "@type":
        author === "BDI Editorial Team"
          ? "Organization"
          : "Person",

      name: author,
    },

    publisher: {
      "@id": `${siteUrl}/#organization`,
    },

    articleSection: categoryLabel,

    keywords:
      tags.length > 0
        ? tags.join(", ")
        : undefined,

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },

    isAccessibleForFree: true,

    inLanguage: "en-NG",

    ...(article.is_sponsored &&
    article.sponsor_name
      ? {
          sponsor: {
            "@type": "Organization",
            name: article.sponsor_name,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "News & Insights",
        item: `${siteUrl}/media/news`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryLabel,
        item: `${siteUrl}${categoryUrl}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <div className="min-w-0 bg-white">

      {/* Structured Data */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLd
          ).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* =============================================
          01. PUBLICATION BREADCRUMBS
          ============================================= */}

      <div className="border-b border-line bg-[#F7F8F5]">

        <div className="site-container py-4">

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] text-ink-muted"
          >

            <Link
              href="/"
              className="transition-colors hover:text-primary"
            >

              Home

            </Link>

            <span aria-hidden="true">/</span>

            <Link
              href="/media/news"
              className="transition-colors hover:text-primary"
            >

              News & Insights

            </Link>

            <span aria-hidden="true">/</span>

            <Link
              href={categoryUrl}
              className="transition-colors hover:text-primary"
            >

              {categoryLabel}

            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="font-medium text-primary"
            >

              Publication

            </span>

          </nav>

        </div>

      </div>

      {/* =============================================
          02. PUBLICATION HEADER
          ============================================= */}

      <header className="site-container pt-9 sm:pt-12 lg:pt-16">

        <div className="mx-auto max-w-5xl">

          <Link
            href="/media/news"
            className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-primary"
          >

            <ArrowLeft className="h-4 w-4" />

            Back to News & Insights

          </Link>

          {/* Publication Classification */}

          <div className="mb-5 flex flex-wrap items-center gap-3">

            <Link
              href={categoryUrl}
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
            >

              {categoryLabel}

            </Link>

            {article.is_sponsored && (

              <span className="border border-[#D4AF37]/40 bg-[#FAF6E8] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#8C6D16]">

                Sponsored Content

              </span>

            )}

          </div>

          {/* Publication Headline */}

          <h1 className="max-w-5xl break-words font-serif text-[32px] font-semibold leading-[1.15] tracking-tight text-primary-dark sm:text-[44px] lg:text-[56px]">

            {article.title}

          </h1>

          {/* Editorial Summary */}

          {article.excerpt && (

            <p className="mt-6 max-w-4xl text-base leading-[1.8] text-ink-secondary sm:text-lg lg:text-[21px]">

              {article.excerpt}

            </p>

          )}

          {/* Author and Publication Information */}

          <div className="mt-8 border-y border-line py-5">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div className="flex min-w-0 items-center gap-3">

                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-line bg-white">

                  <Image
                    src="https://res.cloudinary.com/drnrbfltr/image/upload/v1781946164/file_00000000917071f492d4f57a5487aa02_btpy4b.png"
                    alt=""
                    width={38}
                    height={38}
                    unoptimized
                    className="h-auto w-9 object-contain"
                  />

                </div>

                <div className="min-w-0">

                  <p className="break-words text-[13px] font-semibold text-primary-dark">

                    {author}

                  </p>

                  <p className="mt-1 text-[10px] text-ink-muted">

                    Bauchi State Development Initiative

                  </p>

                </div>

              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] text-ink-muted">

                {publishedDate && (

                  <div className="flex items-center gap-2">

                    <CalendarDays
                      className="h-4 w-4"
                      strokeWidth={1.5}
                    />

                    <time
                      dateTime={
                        article.published_at
                      }
                    >

                      {publishedDate}

                    </time>

                  </div>

                )}

                {readingTime > 0 && (

                  <div className="flex items-center gap-2">

                    <Clock3
                      className="h-4 w-4"
                      strokeWidth={1.5}
                    />

                    <span>

                      {readingTime} min read

                    </span>

                  </div>

                )}

              </div>

            </div>

            {showUpdatedDate && (

              <p className="mt-4 text-[10px] text-ink-muted">

                Last updated:{" "}

                <time
                  dateTime={article.updated_at}
                >

                  {updatedDate}

                </time>

              </p>

            )}

          </div>

          {/* Sponsored Publication Disclosure */}

          {article.is_sponsored && (

            <div className="mt-6 border border-[#D4AF37]/30 bg-[#FAF6E8] p-5">

              <p className="text-xs font-semibold text-[#8C6D16]">

                Sponsored Publication

              </p>

              <p className="mt-2 text-xs leading-[1.8] text-ink-secondary">

                {article.sponsor_name
                  ? `This publication is sponsored by ${article.sponsor_name}.`
                  : "This publication is sponsored content."}

                {" "}It is identified separately from
                BDI&apos;s independent editorial
                publications.

              </p>

            </div>

          )}

        </div>

      </header>

      {/* =============================================
          03. FEATURED PHOTOGRAPH
          ============================================= */}

      {article.image_url && (

        <div className="site-container pt-8 sm:pt-10">

          <figure className="mx-auto max-w-5xl">

            <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted sm:aspect-[16/9]">

              <Image
                src={article.image_url}
                alt={
                  article.image_caption ||
                  article.title
                }
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />

            </div>

            {(article.image_caption ||
              article.image_credit) && (

              <figcaption className="flex flex-col justify-between gap-2 border-b border-line py-3 text-[11px] leading-relaxed text-ink-muted sm:flex-row">

                {article.image_caption && (

                  <span className="max-w-3xl">

                    {article.image_caption}

                  </span>

                )}

                {article.image_credit && (

                  <span className="shrink-0">

                    Photo:{" "}

                    {article.image_credit}

                  </span>

                )}

              </figcaption>

            )}

          </figure>

        </div>

      )}

      {/* =============================================
          04. ARTICLE READING EXPERIENCE
          ============================================= */}

      <section className="site-container py-10 sm:py-14 lg:py-16">

        <div className="mx-auto grid max-w-6xl min-w-0 gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">

          {/* MAIN ARTICLE */}

          <article className="min-w-0">

            <div
              className="
                article-content
                max-w-none
                break-words
                text-[16px]
                leading-[1.95]
                text-[#26372F]
                sm:text-[17px]

                [&_h1]:mb-5
                [&_h1]:mt-10
                [&_h1]:font-serif
                [&_h1]:text-3xl
                [&_h1]:font-semibold
                [&_h1]:leading-tight
                [&_h1]:text-primary-dark

                [&_h2]:mb-5
                [&_h2]:mt-10
                [&_h2]:font-serif
                [&_h2]:text-2xl
                [&_h2]:font-semibold
                [&_h2]:leading-tight
                [&_h2]:text-primary-dark
                sm:[&_h2]:text-[28px]

                [&_h3]:mb-4
                [&_h3]:mt-8
                [&_h3]:font-serif
                [&_h3]:text-xl
                [&_h3]:font-semibold
                [&_h3]:leading-snug
                [&_h3]:text-primary-dark

                [&_h4]:mb-3
                [&_h4]:mt-6
                [&_h4]:font-semibold
                [&_h4]:text-primary-dark

                [&_p]:mb-6

                [&_strong]:font-semibold
                [&_strong]:text-ink

                [&_a]:break-words
                [&_a]:font-medium
                [&_a]:text-primary
                [&_a]:underline
                [&_a]:underline-offset-4

                [&_img]:my-7
                [&_img]:h-auto
                [&_img]:max-w-full

                [&_figure]:my-8
                [&_figcaption]:mt-3
                [&_figcaption]:text-xs
                [&_figcaption]:leading-relaxed
                [&_figcaption]:text-ink-muted

                [&_ul]:my-6
                [&_ul]:list-disc
                [&_ul]:pl-6

                [&_ol]:my-6
                [&_ol]:list-decimal
                [&_ol]:pl-6

                [&_li]:mb-3

                [&_blockquote]:my-9
                [&_blockquote]:border-l-2
                [&_blockquote]:border-[#D4AF37]
                [&_blockquote]:bg-[#F7F8F5]
                [&_blockquote]:p-6
                [&_blockquote]:font-serif
                [&_blockquote]:text-xl
                [&_blockquote]:leading-relaxed
                [&_blockquote]:text-primary-dark
                [&_blockquote_p]:mb-0

                [&_hr]:my-10
                [&_hr]:border-line

                [&_iframe]:max-w-full
                [&_video]:max-w-full

                [&_pre]:my-6
                [&_pre]:overflow-x-auto
                [&_pre]:bg-[#F7F8F5]
                [&_pre]:p-5

                [&_table]:my-8
                [&_table]:block
                [&_table]:max-w-full
                [&_table]:overflow-x-auto
                [&_table]:text-sm

                [&_th]:border
                [&_th]:border-line
                [&_th]:bg-primary-soft
                [&_th]:p-3
                [&_th]:text-left
                [&_th]:font-semibold

                [&_td]:border
                [&_td]:border-line
                [&_td]:p-3
              "
              dangerouslySetInnerHTML={{
                __html:
                  article.content ||
                  "<p>Full publication content is not currently available.</p>",
              }}
            />

            {/* =====================================
                ARTICLE ADVERTISEMENT

                Positioned after the editorial body
                rather than interrupting paragraphs.
                ===================================== */}

            {hasInContentAd &&
              inContentAd && (

                <AdSlot
                  {...inContentAd}
                  className="my-8"
                />

              )}

            {/* =====================================
                PUBLICATION SUBJECTS
                ===================================== */}

            {tags.length > 0 && (

              <div className="mt-10 border-t border-line pt-6">

                <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">

                  Publication Subjects

                </h2>

                <div className="flex flex-wrap gap-2">

                  {tags.map((tag) => (

                    <span
                      key={tag}
                      className="border border-line bg-[#F7F8F5] px-3 py-2 text-xs font-medium text-primary"
                    >

                      {tag}

                    </span>

                  ))}

                </div>

              </div>

            )}

            {/* =====================================
                SOCIAL SHARING
                ===================================== */}

            <div className="mt-10 border-y border-line py-6">

              <div className="flex flex-wrap items-center justify-between gap-5">

                <div>

                  <h2 className="text-xs font-semibold uppercase tracking-wide text-primary-dark">

                    Share this publication

                  </h2>

                  <p className="mt-2 text-[11px] text-ink-muted">

                    Extend the conversation.

                  </p>

                </div>

                <div className="flex flex-wrap items-center gap-2">

                  <Link
                    href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="inline-flex items-center gap-2 border border-line px-3 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary"
                  >

                    <Share2 className="h-4 w-4" />

                    X

                  </Link>

                  <Link
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="inline-flex items-center gap-2 border border-line px-3 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary"
                  >

                    <Globe className="h-4 w-4" />

                    LinkedIn

                  </Link>

                  <Link
                    href={`https://api.whatsapp.com/send?text=${encodedTitle}%20-%20${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on WhatsApp"
                    className="inline-flex items-center gap-2 border border-line px-3 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary"
                  >

                    <MessageCircle className="h-4 w-4" />

                    WhatsApp

                  </Link>

                  <a
                    href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
                    aria-label="Share by email"
                    className="inline-flex items-center gap-2 border border-line px-3 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-primary hover:text-primary"
                  >

                    <Mail className="h-4 w-4" />

                    Email

                  </a>

                </div>

              </div>

            </div>

            {/* =====================================
                INSTITUTIONAL PUBLISHER
                ===================================== */}

            <div className="mt-8 border border-line bg-[#F7F8F5] p-6 sm:p-8">

              <div className="flex flex-col items-start gap-5 sm:flex-row">

                <div className="relative flex h-16 w-20 shrink-0 items-center justify-center border border-line bg-white">

                  <Image
                    src="https://res.cloudinary.com/drnrbfltr/image/upload/v1781946164/file_00000000917071f492d4f57a5487aa02_btpy4b.png"
                    alt="BDI"
                    width={72}
                    height={48}
                    unoptimized
                    className="h-auto w-16 object-contain"
                  />

                </div>

                <div className="min-w-0">

                  <p className="eyebrow mb-3">

                    Published by

                  </p>

                  <h2 className="font-serif text-xl font-semibold text-primary-dark">

                    Bauchi State Development Initiative

                  </h2>

                  <p className="mt-3 text-xs leading-[1.9] text-ink-secondary sm:text-sm">

                    BDI is an independent development
                    initiative advancing economic
                    transformation, investment,
                    enterprise, research, innovation
                    and strategic partnerships across
                    Bauchi State, Nigeria.

                  </p>

                  <Link
                    href="/about/bdi"
                    className="editorial-link mt-5"
                  >

                    About our institution

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              </div>

            </div>

            {/* Editorial Contact */}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[11px] text-ink-muted">

              <span>

                For editorial enquiries or corrections:

              </span>

              <Link
                href="/contact"
                className="font-semibold text-primary hover:underline"
              >

                Contact BDI

              </Link>

            </div>

          </article>

          {/* =======================================
              05. PERMANENT EDITORIAL SIDEBAR
              ======================================= */}

          <aside
            aria-label="Editorial resources"
            className="min-w-0 space-y-8 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
          >

            {/* Latest Headlines */}

            <div>

              <div className="mb-5 flex items-center justify-between border-b border-line pb-4">

                <h2 className="font-serif text-xl font-semibold text-primary-dark">

                  Latest Headlines

                </h2>

                <Newspaper
                  className="h-5 w-5 text-primary"
                  strokeWidth={1.5}
                />

              </div>

              {latestHeadlines.length > 0 ? (

                <div className="divide-y divide-line">

                  {latestHeadlines.map(
                    (item) => (

                      <article
                        key={item.id}
                        className="group py-5 first:pt-0"
                      >

                        <Link
                          href={`/media/news/${item.slug}`}
                          className="block"
                        >

                          <p className="text-[10px] font-semibold uppercase tracking-wide text-primary">

                            {getCategoryLabel(
                              item.category
                            )}

                          </p>

                          <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-primary">

                            {item.title}

                          </h3>

                          <div className="mt-3 flex items-center justify-between gap-2">

                            <time
                              dateTime={
                                item.published_at ||
                                undefined
                              }
                              className="text-[10px] text-ink-muted"
                            >

                              {formatDate(
                                item.published_at,
                                true
                              )}

                            </time>

                            <ArrowUpRight className="h-3.5 w-3.5 text-primary" />

                          </div>

                        </Link>

                      </article>

                    )
                  )}

                </div>

              ) : (

                <p className="text-xs leading-relaxed text-ink-muted">

                  Further editorial updates will
                  appear as they are published.

                </p>

              )}

              <Link
                href="/media/news"
                className="editorial-link mt-5"
              >

                All publications

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

            {/* Desktop Advertisement */}

            {hasSidebarAd && sidebarAd && (

              <div className="hidden lg:block empty:hidden">

                <AdSlot {...sidebarAd} />

              </div>

            )}

            {/* Newsletter */}

            <div className="bg-[#092E22] p-6 text-white">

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

              <p className="mt-4 text-xs leading-[1.9] text-white/75">

                Stay informed about economic
                development, investment,
                enterprise and emerging
                opportunities across Bauchi State.

              </p>

              <a
                href="#bdi-newsletter"
                className="mt-6 inline-flex items-center gap-2 border border-white/30 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >

                Subscribe

                <ArrowRight className="h-4 w-4" />

              </a>

            </div>

            {/* Publication Categories */}

            <div className="border border-line p-5">

              <h2 className="mb-4 border-b border-line pb-4 font-serif text-xl font-semibold text-primary-dark">

                Explore by Subject

              </h2>

              <nav
                aria-label="Publication subjects"
                className="divide-y divide-line"
              >

                {categories.map((category) => (

                  <Link
                    key={category.value}
                    href={getCategoryUrl(
                      category.value
                    )}
                    className={`group flex items-center justify-between gap-3 py-3 text-xs leading-relaxed ${
                      category.value ===
                      article.category
                        ? "font-semibold text-primary"
                        : "text-ink-secondary hover:text-primary"
                    }`}
                  >

                    {category.label}

                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-primary" />

                  </Link>

                ))}

              </nav>

            </div>

            {/* Commercial Partnerships */}

            <div className="border border-line bg-[#F7F8F5] p-6">

              <p className="eyebrow mb-3">

                Commercial Partnerships

              </p>

              <h2 className="font-serif text-xl font-semibold text-primary-dark">

                Advertise with BDI

              </h2>

              <p className="mt-3 text-xs leading-[1.8] text-ink-secondary">

                Explore advertising,
                institutional sponsorship and
                commercial publishing opportunities.

              </p>

              <Link
                href="/advertise"
                className="editorial-link mt-5"
              >

                Learn more

                <ArrowUpRight className="h-4 w-4" />

              </Link>

            </div>

          </aside>

        </div>

      </section>

      {/* =============================================
          06. RELATED PUBLICATIONS
          ============================================= */}

      {related.length > 0 && (

        <section className="section-space border-t border-line bg-[#F7F8F5]">

          <div className="site-container">

            <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6">

              <div>

                <p className="eyebrow mb-3">

                  Continue Reading

                </p>

                <h2 className="font-serif text-3xl font-semibold tracking-tight text-primary-dark sm:text-4xl">

                  Related Publications

                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">

                  Explore further developments,
                  institutional updates and
                  perspectives from BDI.

                </p>

              </div>

              <Link
                href={categoryUrl}
                className="editorial-link"
              >

                Explore {categoryLabel}

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

            <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">

              {related.map((item) => (

                <RelatedPublication
                  key={item.id}
                  article={item}
                />

              ))}

            </div>

          </div>

        </section>

      )}

      {/* =============================================
          07. EDITORIAL INFORMATION
          ============================================= */}

      <section className="border-t border-line bg-white">

        <div className="site-container py-8 sm:py-10">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div className="max-w-3xl">

              <p className="text-xs font-semibold text-primary-dark">

                BDI News & Insights

              </p>

              <p className="mt-2 text-[11px] leading-[1.8] text-ink-muted">

                BDI is an independent development
                initiative and is not an official
                government news service.
                Sponsored publications are
                identified separately from
                independent editorial content.

              </p>

            </div>

            <Link
              href="/media/news"
              className="editorial-link shrink-0"
            >

              <ArrowLeft className="h-4 w-4" />

              Back to all publications

            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}
