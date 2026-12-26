
import Link from "next/link";
import Image from "next/image";

import { createClient } from "@/lib/supabase/server";

import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Building2,
  Lightbulb,
  Newspaper,
  MapPin,
  Handshake,
  CalendarDays,
  Globe2,
} from "lucide-react";

import HeroSlider from "@/components/HeroSlider";
import SectorTreeDiagram from "@/components/SectorTreeDiagram";
import AdSlot from "@/components/AdSlot";
import { resolveAdvertisements } from "@/lib/advertising";

// =========================================================
// BDI — HOMEPAGE CONFIGURATION
// =========================================================

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://mx2bdi.com";

const mandateImage =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1783920838/729b4485-708a-4014-b4f1-5aeb36ee77d7_rq7y8y.png";

const fallbackImage =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80";

// =========================================================
// QUICK ACCESS DIRECTORY
// =========================================================

const quickLinks = [
  {
    title: "Investment",
    description:
      "Explore sectors and economic opportunities.",
    href: "/investments",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Development Projects",
    description:
      "Discover initiatives shaping Bauchi's future.",
    href: "/projects",
    icon: Building2,
  },
  {
    title: "Innovation & Enterprise",
    description:
      "Explore innovation and enterprise development.",
    href: "/innovation",
    icon: Lightbulb,
  },
  {
    title: "News & Updates",
    description:
      "Stay informed about development activities.",
    href: "/media/news",
    icon: Newspaper,
  },
];

// =========================================================
// INSTITUTIONAL ENGAGEMENT
// =========================================================

const engagementLinks = [
  {
    title: "Invest in Bauchi",
    description:
      "Discover investment opportunities across strategic economic sectors.",
    href: "/investments",
    icon: ChartNoAxesCombined,
    action: "Explore investments",
  },
  {
    title: "Partner with BDI",
    description:
      "Collaborate with us to advance sustainable economic and institutional development.",
    href: "/contact",
    icon: Handshake,
    action: "Explore partnerships",
  },
  {
    title: "Discover Bauchi",
    description:
      "Explore the state's economic landscape, resources and investment locations.",
    href: "/investment-map",
    icon: MapPin,
    action: "View investment map",
  },
];

// =========================================================
// DATE FORMATTER
// =========================================================

function formatDate(value?: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(date);
}

// =========================================================
// SECTION HEADING
// =========================================================

function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  action?: string;
}) {
  return (
    <div
      className="
        mb-8 flex flex-col
        justify-between gap-5
        sm:mb-10
        lg:flex-row lg:items-end
      "
    >
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            {eyebrow}
          </p>
        )}

        <h2
          className="
            font-serif text-[28px]
            font-semibold leading-tight
            tracking-tight text-primary-dark
            sm:text-[34px]
            lg:text-[38px]
          "
        >
          {title}
        </h2>

        {description && (
          <p
            className="
              mt-3 max-w-2xl
              text-sm leading-relaxed
              text-ink-secondary
            "
          >
            {description}
          </p>
        )}
      </div>

      {href && action && (
        <Link
          href={href}
          className="
            editorial-link
            shrink-0 self-start
            lg:self-auto
          "
        >
          {action}

          <ArrowRight
            className="h-4 w-4"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}

// =========================================================
// HOMEPAGE
// =========================================================

export default async function Home() {
  const supabase = await createClient();

  // =======================================================
  // EXISTING SUPABASE CONTENT
  //
  // All original tables and publishing filters retained.
  // =======================================================

  const [
    slidesRes,
    statsRes,
    sectorsRes,
    impactRes,
    newsRes,
    projectsRes,
    advertisements,
  ] = await Promise.all([
    supabase
      .from("hero_slides")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),

    supabase
      .from("stats")
      .select("*")
      .order("sort_order"),

    supabase
      .from("investment_sectors")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),

    supabase
      .from("impact_stories")
      .select("*")
      .order("sort_order"),

    supabase
      .from("news")
      .select("*")
      .eq("is_published", true)
      .order("published_at", {
        ascending: false,
      })
      .limit(3),

    supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("created_at", {
        ascending: false,
      })
      .limit(3),

    resolveAdvertisements(["home_leaderboard", "home_in_content"]),
  ]);

  const slides = slidesRes.data || [];
  const stats = statsRes.data || [];
  const sectors = sectorsRes.data || [];
  const impacts = impactRes.data || [];
  const news = newsRes.data || [];
  const projects = projectsRes.data || [];

  const featuredNews = news[0];
  const additionalNews = news.slice(1);

  // =======================================================
  // HOMEPAGE STRUCTURED DATA
  //
  // Organization and WebSite schemas are already
  // provided by the global root layout.
  // =======================================================

  const jsonLd = {
    "@context": "https://schema.org",

    "@type": "WebPage",

    "@id": `${siteUrl}/#webpage`,

    url: siteUrl,

    name: "Bauchi State Development Initiative",

    description:
      "Explore economic development, investment opportunities, enterprise, innovation, development projects and institutional updates across Bauchi State, Nigeria.",

    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },

    about: {
      "@id": `${siteUrl}/#organization`,
    },

    publisher: {
      "@id": `${siteUrl}/#organization`,
    },

    inLanguage: "en-NG",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* =================================================
          01. HERO SECTION

          Existing dynamic hero slider preserved.
          ================================================= */}

      {slides.length > 0 ? (
        <HeroSlider slides={slides} />
      ) : (
        <section
          className="
            relative isolate
            overflow-hidden
            bg-primary-dark
            py-20 text-white
            md:py-28 lg:py-36
          "
        >
          <div className="absolute inset-0 -z-10">
            <Image
              src={mandateImage}
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover opacity-20"
            />
          </div>

          <div className="site-container">
            <div className="max-w-3xl">
              <p
                className="
                  mb-5 text-xs font-semibold
                  uppercase tracking-[0.15em]
                  text-accent-light
                "
              >
                Bauchi State Development Initiative
              </p>

              <h1
                className="
                  font-serif text-4xl
                  font-semibold leading-tight
                  tracking-tight
                  sm:text-5xl lg:text-7xl
                "
              >
                Building a prosperous Bauchi.
              </h1>

              <p
                className="
                  mt-6 max-w-xl
                  text-base leading-relaxed
                  text-white/80 md:text-lg
                "
              >
                Advancing economic development,
                investment, enterprise, innovation
                and strategic partnerships across
                Bauchi State.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/investments"
                  className="btn btn-accent"
                >
                  Explore investments
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/about/bdi"
                  className="
                    inline-flex items-center
                    justify-center gap-2
                    border border-white/30
                    px-5 py-3
                    text-sm font-medium
                    text-white hover:bg-white/10
                  "
                >
                  Discover BDI
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          02. QUICK ACCESS DIRECTORY
          ================================================= */}

      <section
        aria-label="Explore BDI"
        className="
          border-b border-line
          bg-white
        "
      >
        <div
          className="
            site-container
            grid grid-cols-2
            lg:grid-cols-4
          "
        >
          {quickLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  group relative flex
                  min-w-0 flex-col
                  items-start gap-3
                  px-3 py-6
                  transition-colors
                  hover:bg-primary-soft
                  sm:px-5 sm:py-7
                  lg:px-6
                  ${
                    index % 2 === 0
                      ? "border-r border-line"
                      : ""
                  }
                  ${
                    index < 2
                      ? "border-b border-line lg:border-b-0"
                      : ""
                  }
                  ${
                    index === 1
                      ? "lg:border-r lg:border-line"
                      : ""
                  }
                `}
              >
                <div
                  className="
                    flex w-full
                    items-center justify-between
                    gap-2
                  "
                >
                  <Icon
                    className="
                      h-6 w-6 text-primary
                      sm:h-7 sm:w-7
                    "
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <ArrowUpRight
                    className="
                      h-4 w-4 shrink-0
                      text-ink-muted
                      transition-colors
                      group-hover:text-primary
                    "
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h2
                    className="
                      text-[13px]
                      font-semibold
                      leading-snug text-ink
                      sm:text-[15px]
                      group-hover:text-primary
                    "
                  >
                    {item.title}
                  </h2>

                  <p
                    className="
                      mt-2 text-[11px]
                      leading-relaxed
                      text-ink-muted
                      sm:text-[12px]
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =================================================
          03. LATEST NEWS & DEVELOPMENT

          News is positioned higher to support
          recurring readership and organic discovery.
          ================================================= */}

      <section
        aria-labelledby="latest-news-heading"
        className="section-space bg-white"
      >
        <div className="site-container">
          <div
            className="
              mb-8 flex flex-col
              justify-between gap-5
              sm:mb-10
              lg:flex-row lg:items-end
            "
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                News & Insights
              </p>

              <h2
                id="latest-news-heading"
                className="
                  font-serif text-[28px]
                  font-semibold leading-tight
                  tracking-tight text-primary-dark
                  sm:text-[34px]
                  lg:text-[38px]
                "
              >
                Development in focus
              </h2>

              <p
                className="
                  mt-3 max-w-xl
                  text-sm leading-relaxed
                  text-ink-secondary
                "
              >
                Follow the latest developments,
                institutional engagements and
                economic updates from BDI.
              </p>
            </div>

            <Link
              href="/media/news"
              className="
                editorial-link
                shrink-0 self-start
                lg:self-auto
              "
            >
              View all news
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredNews ? (
            <div
              className="
                grid gap-6
                lg:grid-cols-[1.15fr_0.85fr]
                lg:gap-8
              "
            >
              {/* Featured news article */}

              <article
                className="
                  group overflow-hidden
                  border border-line
                  bg-white
                "
              >
                <Link
                  href={`/media/news/${featuredNews.slug}`}
                  className="block"
                >
                  <div
                    className="
                      relative aspect-[16/9]
                      overflow-hidden
                      bg-surface-muted
                    "
                  >
                    <Image
                      src={
                        featuredNews.image_url ||
                        fallbackImage
                      }
                      alt={featuredNews.title}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-[1.025]
                      "
                    />

                    <span
                      className="
                        absolute bottom-0 left-0
                        bg-primary-dark
                        px-4 py-2
                        text-[10px]
                        font-semibold
                        uppercase tracking-wide
                        text-white
                      "
                    >
                      Latest update
                    </span>
                  </div>

                  <div className="p-5 sm:p-7">
                    {formatDate(
                      featuredNews.published_at
                    ) && (
                      <div
                        className="
                          mb-3 flex
                          items-center gap-2
                          text-[11px]
                          text-ink-muted
                        "
                      >
                        <CalendarDays
                          className="h-3.5 w-3.5"
                          strokeWidth={1.6}
                        />

                        <time
                          dateTime={
                            featuredNews.published_at
                          }
                        >
                          {formatDate(
                            featuredNews.published_at
                          )}
                        </time>
                      </div>
                    )}

                    <h3
                      className="
                        font-serif text-2xl
                        font-semibold leading-snug
                        text-ink
                        transition-colors
                        group-hover:text-primary
                        sm:text-[28px]
                      "
                    >
                      {featuredNews.title}
                    </h3>

                    {featuredNews.excerpt && (
                      <p
                        className="
                          mt-3 line-clamp-3
                          text-sm leading-relaxed
                          text-ink-secondary
                        "
                      >
                        {featuredNews.excerpt}
                      </p>
                    )}

                    <span
                      className="
                        mt-5 inline-flex
                        items-center gap-2
                        text-[13px]
                        font-semibold text-primary
                      "
                    >
                      Read full article

                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={1.8}
                      />
                    </span>
                  </div>
                </Link>
              </article>

              {/* Additional news articles */}

              <div className="flex flex-col gap-5">
                {additionalNews.map((article) => (
                  <article
                    key={article.id}
                    className="
                      group border border-line
                      bg-white
                    "
                  >
                    <Link
                      href={`/media/news/${article.slug}`}
                      className="
                        grid
                        grid-cols-[100px_minmax(0,1fr)]
                        gap-4 p-4
                        sm:grid-cols-[150px_minmax(0,1fr)]
                        sm:gap-5 sm:p-5
                      "
                    >
                      <div
                        className="
                          relative min-h-[110px]
                          overflow-hidden
                          bg-surface-muted
                          sm:min-h-[145px]
                        "
                      >
                        <Image
                          src={
                            article.image_url ||
                            fallbackImage
                          }
                          alt={article.title}
                          fill
                          unoptimized
                          sizes="150px"
                          className="
                            object-cover
                            transition-transform
                            duration-500
                            group-hover:scale-105
                          "
                        />
                      </div>

                      <div className="min-w-0">
                        {formatDate(
                          article.published_at
                        ) && (
                          <time
                            dateTime={
                              article.published_at
                            }
                            className="
                              text-[10px]
                              text-ink-muted
                              sm:text-[11px]
                            "
                          >
                            {formatDate(
                              article.published_at
                            )}
                          </time>
                        )}

                        <h3
                          className="
                            mt-2 font-serif
                            text-base font-semibold
                            leading-snug text-ink
                            group-hover:text-primary
                            sm:text-xl
                          "
                        >
                          {article.title}
                        </h3>

                        {article.excerpt && (
                          <p
                            className="
                              mt-2 line-clamp-2
                              text-xs leading-relaxed
                              text-ink-secondary
                            "
                          >
                            {article.excerpt}
                          </p>
                        )}

                        <span
                          className="
                            mt-3 inline-flex
                            items-center gap-1.5
                            text-[11px]
                            font-semibold
                            text-primary
                          "
                        >
                          Read article
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}

                <div
                  className="
                    mt-auto
                    bg-primary-soft
                    p-5 sm:p-6
                  "
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Stay informed
                  </p>

                  <h3
                    className="
                      mt-2 font-serif
                      text-xl font-semibold
                      text-primary-dark
                    "
                  >
                    The Bauchi Development Brief
                  </h3>

                  <p
                    className="
                      mt-2 text-xs
                      leading-relaxed
                      text-ink-secondary
                    "
                  >
                    Receive development news,
                    economic insights and
                    institutional updates.
                  </p>

                  <a
                    href="#bdi-newsletter"
                    className="
                      editorial-link mt-4
                    "
                  >
                    Subscribe to our newsletter
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="
                border border-line
                bg-canvas p-8
                text-center
              "
            >
              <Newspaper
                className="
                  mx-auto mb-4
                  h-8 w-8 text-primary
                "
                strokeWidth={1.5}
              />

              <h3
                className="
                  font-serif text-xl
                  font-semibold
                  text-primary-dark
                "
              >
                News and institutional updates
              </h3>

              <p
                className="
                  mt-2 text-sm
                  text-ink-muted
                "
              >
                No published news articles
                are currently available.
              </p>

              <Link
                href="/media/news"
                className="editorial-link mt-5"
              >
                Visit our news centre
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Advertising placement — home_leaderboard */}
      {advertisements.home_leaderboard?.enabled && (
        <div className="site-container">
          <AdSlot
            {...advertisements.home_leaderboard}
            className="my-6"
          />
        </div>
      )}

      {/* =================================================
          04. DEVELOPMENT STATISTICS
          ================================================= */}

      {stats.length > 0 && (
        <section aria-labelledby="statistics-heading" className="border-y border-line bg-[#F7F8F5] py-14 sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="mb-9 grid gap-4 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Development indicators</p>
                <h2 id="statistics-heading" className="mt-3 font-serif text-3xl font-semibold leading-tight text-primary-dark sm:text-4xl lg:text-5xl">Development at a glance</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">Key figures providing insight into Bauchi State's development landscape.</p>
            </div>
            <dl className="grid grid-cols-1 gap-px border border-line bg-line min-[380px]:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const rawValue = String(stat.value ?? "");
                return (
                  <div key={stat.id} className="flex min-w-0 flex-col bg-white p-5 sm:p-7 lg:p-8">
                    <dt className="order-last mt-4 text-sm font-medium leading-relaxed text-ink-secondary">{stat.label}</dt>
                    <dd className="break-words font-sans text-[clamp(1.6rem,3vw,3rem)] font-semibold leading-tight tracking-tight text-primary tabular-nums">
                      {stat.prefix}{rawValue}{stat.suffix}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>
      )}

      {/* =================================================
          05. STRATEGIC ECONOMIC SECTORS

          Existing interactive sector diagram retained.
          ================================================= */}

      {sectors.length > 0 && (
        <section aria-label="Strategic economic sectors">
          <SectorTreeDiagram sectors={sectors} />
        </section>
      )}

      {/* =================================================
          06. DEVELOPMENT PROJECTS
          ================================================= */}

      {projects.length > 0 && (
        <section aria-labelledby="projects-heading" className="border-b border-line bg-white py-14 sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="mb-9 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Development in action</p>
                <h2 id="projects-heading" className="mt-3 font-serif text-3xl font-semibold leading-tight text-primary-dark sm:text-4xl lg:text-5xl">Projects &amp; initiatives</h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">Explore the initiatives and development activities contributing to Bauchi State's long-term economic and institutional progress.</p>
              </div>
              <Link href="/projects" className="inline-flex shrink-0 self-start items-center gap-3 border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white lg:self-end">View all projects <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className={`grid gap-7 lg:gap-10 ${projects.length > 1 ? "lg:grid-cols-[1.15fr_1fr]" : "max-w-4xl"}`}>
              {projects.slice(0, 1).map((project) => (
                <article key={project.id} className="group border border-line bg-[#F7F8F5]">
                  <Link href={`/projects/${project.id}`} className="flex h-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                      <Image src={project.image_url || fallbackImage} alt={project.title} fill unoptimized sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Development project</p>
                      <h3 className="font-serif text-2xl font-semibold leading-snug text-primary-dark sm:text-3xl">{project.title}</h3>
                      {project.description && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-secondary sm:text-base">{project.description}</p>}
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary">Explore project <ArrowRight className="h-4 w-4" /></span>
                    </div>
                  </Link>
                </article>
              ))}
              {projects.length > 1 && (
                <div className="flex flex-col divide-y divide-line border-y border-line">
                  {projects.slice(1).map((project) => (
                    <article key={project.id} className="group flex flex-1 items-center py-6 first:pt-0 last:pb-0">
                      <Link href={`/projects/${project.id}`} className="grid w-full items-start gap-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
                        <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                          <Image src={project.image_url || fallbackImage} alt={project.title} fill unoptimized sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 23vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                        </div>
                        <div className="min-w-0 py-1">
                          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-primary">Development project</p>
                          <h3 className="font-serif text-xl font-semibold leading-snug text-primary-dark sm:text-2xl">{project.title}</h3>
                          {project.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-secondary">{project.description}</p>}
                          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Explore project <ArrowRight className="h-4 w-4" /></span>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          07. INSTITUTIONAL MANDATE
          ================================================= */}

      <section className="section-space bg-white">
        <div
          className="
            site-container
            grid items-center
            gap-8
            lg:grid-cols-2
            lg:gap-14 xl:gap-20
          "
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-4">
              Our institutional mandate
            </p>

            <h2
              className="
                font-serif text-[30px]
                font-semibold leading-tight
                tracking-tight text-primary-dark
                sm:text-[36px]
                lg:text-[42px]
              "
            >
              Advancing Bauchi towards
              a prosperous future.
            </h2>

            <p
              className="
                mt-5 text-sm
                leading-[1.9]
                text-ink-secondary
                sm:text-[15px]
              "
            >
              Bauchi State Development Initiative
              (BDI) is a long-term development
              initiative committed to advancing
              economic transformation, enterprise,
              investment and sustainable
              development across Bauchi State.
            </p>

            <p
              className="
                mt-4 text-sm
                leading-[1.9]
                text-ink-secondary
                sm:text-[15px]
              "
            >
              Our approach brings together
              research, innovation, strategic
              collaboration and practical
              development initiatives to support
              a more productive, resilient and
              economically inclusive society.
            </p>

            <div
              className="
                mt-7 grid grid-cols-2
                gap-3
              "
            >
              {[
                "Economic development",
                "Investment facilitation",
                "Enterprise & innovation",
                "Strategic partnerships",
              ].map((item) => (
                <div
                  key={item}
                  className="
                    flex items-center
                    gap-2
                    bg-primary-soft
                    px-3 py-3
                  "
                >
                  <span
                    className="
                      text-[11px]
                      font-medium text-primary
                      sm:text-xs
                    "
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/about/bdi"
              className="btn btn-primary mt-8"
            >
              Learn more about BDI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <figure>
            <div
              className="
                relative aspect-[4/3]
                overflow-hidden
                bg-surface-muted
                lg:aspect-[5/4]
              "
            >
              <Image
                src={mandateImage}
                alt="Bauchi State Development Initiative team"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <figcaption
              className="
                mt-3 text-[11px]
                leading-relaxed
                text-ink-muted
              "
            >
              Bauchi State Development Initiative
            </figcaption>
          </figure>
        </div>
      </section>

      {/* =================================================
          08. ECONOMIC & INSTITUTIONAL ENGAGEMENT
          ================================================= */}

      <section
        className="
          section-space
          border-y border-line
          bg-primary-soft
        "
      >
        <div className="site-container">
          <SectionHeading
            eyebrow="Engage with BDI"
            title="Connecting people, capital and opportunity"
            description="Discover ways to participate in the economic and institutional development of Bauchi State."
          />

          <div
            className="
              grid gap-5
              md:grid-cols-3
              lg:gap-6
            "
          >
            {engagementLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="
                    group flex flex-col
                    border border-primary/10
                    bg-white p-6
                    transition-colors
                    hover:border-primary/40
                    lg:p-7
                  "
                >
                  <Icon
                    className="
                      mb-5 h-8 w-8
                      text-primary
                    "
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <h3
                    className="
                      font-serif text-xl
                      font-semibold
                      text-primary-dark
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm
                      leading-relaxed
                      text-ink-secondary
                    "
                  >
                    {item.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <span
                      className="
                        inline-flex
                        items-center gap-2
                        text-[13px]
                        font-semibold
                        text-primary
                      "
                    >
                      {item.action}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advertising placement — home_in_content */}
      {advertisements.home_in_content?.enabled && (
        <div className="site-container">
          <AdSlot
            {...advertisements.home_in_content}
            className="my-6"
          />
        </div>
      )}

      {/* =================================================
          09. DEVELOPMENT IMPACT
          ================================================= */}

      {impacts.length > 0 && (
        <section className="section-space bg-white">
          <div className="site-container">
            <SectionHeading
              eyebrow="Our footprint"
              title="Development and measurable impact"
              description="Explore the work, experiences and development stories shaping our institutional journey."
              href="/impact"
              action="Explore our impact"
            />

            <div
              className="
                grid gap-5
                md:grid-cols-3
                lg:gap-6
              "
            >
              {impacts
                .slice(0, 3)
                .map((item, index) => (
                  <article
                    key={item.id}
                    className="
                      border border-line
                      bg-canvas p-6
                      lg:p-7
                    "
                  >
                    <span
                      className="
                        font-serif text-4xl
                        font-semibold
                        text-primary/25
                      "
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <h3
                      className="
                        mt-5 font-serif
                        text-xl font-semibold
                        leading-snug
                        text-primary-dark
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-3 text-sm
                        leading-relaxed
                        text-ink-secondary
                      "
                    >
                      {item.description}
                    </p>
                  </article>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          10. STRATEGIC PARTNERSHIP CTA
          ================================================= */}

      <section
        className="
          section-space
          bg-canvas
        "
      >
        <div className="site-container">
          <div
            className="
              grid items-center
              gap-8
              border border-line
              bg-white
              p-7
              sm:p-10
              lg:grid-cols-[minmax(0,1fr)_auto]
              lg:gap-14 lg:p-12
            "
          >
            <div>
              <div
                className="
                  mb-4 flex
                  items-center gap-2
                "
              >
                <Globe2
                  className="h-4 w-4 text-primary"
                  strokeWidth={1.6}
                />

                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Locally focused. Globally connected.
                </span>
              </div>

              <h2
                className="
                  font-serif text-[30px]
                  font-semibold leading-tight
                  tracking-tight
                  text-primary-dark
                  sm:text-[38px]
                "
              >
                Let&apos;s build Bauchi together.
              </h2>

              <p
                className="
                  mt-4 max-w-2xl
                  text-sm leading-relaxed
                  text-ink-secondary
                  sm:text-[15px]
                "
              >
                We welcome collaboration with
                government institutions, investors,
                development organisations,
                businesses, researchers and
                professionals committed to the
                sustainable development of
                Bauchi State.
              </p>
            </div>

            <div
              className="
                flex flex-col gap-3
                sm:flex-row
                lg:flex-col
              "
            >
              <Link
                href="/contact"
                className="btn btn-primary"
              >
                Partner with BDI
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/investments"
                className="btn btn-secondary"
              >
                Explore investments
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
