import type { MetadataRoute } from "next";
import { createBuildClient } from "@/lib/supabase/build";

// ======================================================
// SAFE DATE FORMATTER
// ======================================================

function safeLastModified(
  value: string | Date | null | undefined
): string | undefined {
  if (!value) return undefined;

  const date = value instanceof Date ? value : new Date(value);

  return Number.isFinite(date.getTime())
    ? date.toISOString()
    : undefined;
}

// ======================================================
// SITEMAP
// ======================================================

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createBuildClient();

  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://mx2bdi.com"
  ).replace(/\/+$/, "");

  const [
    sectorsRes,
    newsRes,
    careersRes,
    eventsRes,
  ] = await Promise.all([
    supabase
      .from("investment_sectors")
      .select("slug")
      .eq("is_published", true),

    supabase
      .from("news")
      .select("slug, published_at")
      .eq("is_published", true),

    supabase
      .from("careers")
      .select("id, created_at, application_deadline")
      .eq("is_published", true)
      .eq("review_status", "approved"),

    supabase
      .from("events")
      .select("id, created_at")
      .eq("review_status", "approved"),
  ]);

  // ======================================================
  // DATABASE ERROR HANDLING
  // ======================================================

  if (sectorsRes.error) {
    console.warn(
      "Sitemap investment sectors:",
      sectorsRes.error.message
    );
  }

  if (newsRes.error) {
    console.warn(
      "Sitemap news:",
      newsRes.error.message
    );
  }

  if (careersRes.error) {
    console.warn(
      "Sitemap careers:",
      careersRes.error.message
    );
  }

  if (eventsRes.error) {
    console.warn(
      "Sitemap events:",
      eventsRes.error.message
    );
  }

  // ======================================================
  // STATIC PUBLIC PAGES
  // ======================================================

  const staticRoutes = [
    "",
    "/about/bsg",
    "/about/bdi",
    "/investments",
    "/projects",
    "/impact",
    "/media",
    "/media/news",
    "/media/gallery",
    "/careers",
    "/events",
    "/events/submit",
    "/innovation",
    "/contact",
    "/advertise",
    "/privacy-policy",
    "/terms-of-use",
    "/firm/history",
    "/firm/team",
    "/faqs",
    "/investment-map",
  ];

  const staticPages: MetadataRoute.Sitemap =
    staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,

      changeFrequency:
        route === "" ||
        route === "/events" ||
        route === "/careers" ||
        route === "/media/news"
          ? "daily"
          : "weekly",

      priority: route === "" ? 1 : 0.8,
    }));

  // ======================================================
  // INVESTMENT SECTORS
  // ======================================================

  const sectorPages: MetadataRoute.Sitemap = (
    sectorsRes.data || []
  )
    .filter((sector) => sector.slug?.trim())
    .map((sector) => ({
      url: `${baseUrl}/investments/${encodeURIComponent(
        sector.slug
      )}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  // ======================================================
  // PUBLISHED NEWS
  // ======================================================

  const newsPages: MetadataRoute.Sitemap = (
    newsRes.data || []
  )
    .filter((article) => article.slug?.trim())
    .map((article) => ({
      url: `${baseUrl}/media/news/${encodeURIComponent(
        article.slug
      )}`,
      lastModified: safeLastModified(article.published_at),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  // ======================================================
  // APPROVED CAREERS
  // ======================================================

  const now = Date.now();

  const careerPages: MetadataRoute.Sitemap = (
    careersRes.data || []
  )
    .filter((job) => {
      if (!job.id) return false;

      if (!job.application_deadline) {
        return true;
      }

      const deadline = new Date(
        job.application_deadline
      ).getTime();

      return Number.isFinite(deadline) && deadline > now;
    })
    .map((job) => ({
      url: `${baseUrl}/careers/${encodeURIComponent(
        String(job.id)
      )}`,
      lastModified: safeLastModified(job.created_at),
      changeFrequency: "daily",
      priority: 0.8,
    }));

  // ======================================================
  // APPROVED EVENTS
  // ======================================================

  const eventPages: MetadataRoute.Sitemap = (
    eventsRes.data || []
  )
    .filter((event) => Boolean(event.id))
    .map((event) => ({
      url: `${baseUrl}/events/${encodeURIComponent(
        String(event.id)
      )}`,
      lastModified: safeLastModified(event.created_at),
      changeFrequency: "daily",
      priority: 0.8,
    }));

  // ======================================================
  // COMBINE PUBLIC PAGES
  // ======================================================

  const pages = [
    ...staticPages,
    ...sectorPages,
    ...newsPages,
    ...careerPages,
    ...eventPages,
  ];

  return Array.from(
    new Map(
      pages.map((page) => [page.url, page])
    ).values()
  );
}