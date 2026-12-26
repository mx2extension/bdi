import type { MetadataRoute } from "next";
import { createBuildClient } from "@/lib/supabase/build";

// Safely format dates for sitemap generation
function safeLastModified(
  value: string | Date | null | undefined
): string | undefined {
  if (!value) return undefined;

  const date =
    value instanceof Date ? value : new Date(value);

  return Number.isFinite(date.getTime())
    ? date.toISOString()
    : undefined;
}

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
  ] = await Promise.all([
    supabase
      .from("investment_sectors")
      .select("slug"),

    supabase
      .from("news")
      .select("slug, published_at")
      .eq("is_published", true),

    supabase
      .from("careers")
      .select("id, created_at, application_deadline")
      .eq("is_published", true)
      .eq("review_status", "approved"),
  ]);

  // Report database errors without crashing sitemap generation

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

  // Static website pages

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
    "/innovation",
    "/contact",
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
      changeFrequency: route === "" ? "daily" : "weekly",
      priority: route === "" ? 1 : 0.8,
    }));

  // Investment sector pages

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

  // Published news articles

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

  // Approved and active career opportunities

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
      url: `${baseUrl}/careers/${job.id}`,
      lastModified: safeLastModified(job.created_at),
      changeFrequency: "daily",
      priority: 0.8,
    }));

  // Combine all public pages

  const pages = [
    ...staticPages,
    ...sectorPages,
    ...newsPages,
    ...careerPages,
  ];

  // Prevent duplicate URLs

  return Array.from(
    new Map(
      pages.map((page) => [page.url, page])
    ).values()
  );
}