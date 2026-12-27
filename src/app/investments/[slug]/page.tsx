import type { Metadata } from "next";

import { notFound } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { createBuildClient } from "@/lib/supabase/build";
import { resolveAdvertisements } from "@/lib/advertising";

import AdSlot from "@/components/AdSlot";

export const dynamicParams = true;

// ======================================================
// SECTOR COLOUR IDENTITIES
// ======================================================

const sectorColors: Record<string, string> = {
  agriculture: "#3F5E34",
  "solid-minerals": "#70503D",
  tourism: "#235C60",
  energy: "#805B16",
  infrastructure: "#354B62",

  technology: "#454364",
  manufacturing: "#514A40",
  healthcare: "#376B62",
  education: "#465B76",
};

function getSectorColor(slug: string): string {
  return (
    sectorColors[slug.toLowerCase().trim()] ||
    "#0F4C3A"
  );
}

// ======================================================
// STATIC PARAMETERS
// ======================================================

export async function generateStaticParams() {
  const supabase = createBuildClient();

  const { data: sectors } = await supabase
    .from("investment_sectors")
    .select("slug")
    .eq("is_published", true);

  return (sectors || [])
    .filter((sector) => Boolean(sector.slug))
    .map((sector) => ({
      slug: sector.slug,
    }));
}

// ======================================================
// PAGE METADATA
// ======================================================

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: sector } = await supabase
    .from("investment_sectors")
    .select("title, short_description")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!sector) {
    return {
      title: "Investment Sector",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${sector.title} | Investment Opportunities`,

    description:
      sector.short_description ||
      `Explore the ${sector.title} sector and economic development opportunities in Bauchi State.`,

    alternates: {
      canonical: `/investments/${encodeURIComponent(slug)}`,
    },
  };
}

// ======================================================
// INVESTMENT SECTOR PAGE
// ======================================================

export default async function InvestmentDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: sector } = await supabase
    .from("investment_sectors")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!sector) notFound();

  const sectorColor = getSectorColor(slug);

  // ====================================================
  // RELATED SECTORS AND ADVERTISEMENTS
  // ====================================================

  const [relatedRes, advertisements] = await Promise.all([
    supabase
      .from("investment_sectors")
      .select("id, title, slug")
      .eq("is_published", true)
      .neq("slug", slug)
      .order("sort_order")
      .limit(6),

    resolveAdvertisements([
      "business_sidebar",
    ]),
  ]);

  const relatedSectors = relatedRes.data || [];

  const businessAd =
    advertisements.business_sidebar;

  const hasBusinessAd = Boolean(
    businessAd?.enabled &&
      (businessAd.directAd || businessAd.slotId)
  );

  return (
    <div className="min-h-screen bg-canvas pb-16 sm:pb-20">

      {/* ================================================
          SECTOR HEADING
      ================================================ */}

      <header
        style={{
          backgroundColor: sectorColor,
        }}
        className="text-white"
      >

        <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:py-14">

          <Link
            href="/investments"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white hover:underline"
          >

            <ArrowLeft className="h-4 w-4" />

            All investment sectors

          </Link>

          <div className="max-w-4xl">

            <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              {sector.title}
            </h1>

            {sector.short_description && (

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F5F1E8] sm:text-lg">
                {sector.short_description}
              </p>

            )}

          </div>

        </div>

      </header>

      {/* ================================================
          INVESTMENT SECTOR CONTENT
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16">

        <div className="grid min-w-0 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-14">

          {/* ==========================================
              MAIN SECTOR INFORMATION
          ========================================== */}

          <article className="min-w-0">

            {sector.content ? (

              <div
                className="
                  max-w-none
                  break-words
                  text-[16px]
                  leading-[1.9]
                  text-gray-700
                  sm:text-[17px]

                  [&_h1]:mb-5
                  [&_h1]:mt-9
                  [&_h1]:font-serif
                  [&_h1]:text-3xl
                  [&_h1]:font-medium
                  [&_h1]:leading-tight
                  [&_h1]:text-primary-dark

                  [&_h2]:mb-5
                  [&_h2]:mt-10
                  [&_h2]:font-serif
                  [&_h2]:text-2xl
                  [&_h2]:font-medium
                  [&_h2]:leading-tight
                  [&_h2]:text-primary-dark
                  [&_h2]:first:mt-0
                  sm:[&_h2]:text-3xl

                  [&_h3]:mb-4
                  [&_h3]:mt-8
                  [&_h3]:font-serif
                  [&_h3]:text-xl
                  [&_h3]:font-medium
                  [&_h3]:text-primary-dark

                  [&_h4]:mb-3
                  [&_h4]:mt-6
                  [&_h4]:font-semibold
                  [&_h4]:text-primary-dark

                  [&_p]:mb-5

                  [&_ul]:mb-6
                  [&_ul]:list-disc
                  [&_ul]:space-y-3
                  [&_ul]:pl-6

                  [&_ol]:mb-6
                  [&_ol]:list-decimal
                  [&_ol]:space-y-3
                  [&_ol]:pl-6

                  [&_li]:text-gray-700

                  [&_strong]:font-semibold
                  [&_strong]:text-primary-dark

                  [&_a]:break-words
                  [&_a]:font-medium
                  [&_a]:text-primary
                  [&_a]:underline
                  [&_a]:underline-offset-4

                  [&_img]:my-7
                  [&_img]:h-auto
                  [&_img]:max-w-full

                  [&_blockquote]:my-7
                  [&_blockquote]:bg-[#e8eee7]
                  [&_blockquote]:p-6
                  [&_blockquote]:text-primary-dark

                  [&_table]:my-7
                  [&_table]:block
                  [&_table]:w-full
                  [&_table]:overflow-x-auto
                  [&_table]:text-sm

                  [&_th]:border
                  [&_th]:border-gray-200
                  [&_th]:bg-[#e8eee7]
                  [&_th]:p-3
                  [&_th]:text-left
                  [&_th]:font-semibold

                  [&_td]:border
                  [&_td]:border-gray-200
                  [&_td]:p-3

                  [&_hr]:my-8
                  [&_hr]:border-gray-200
                "
                dangerouslySetInnerHTML={{
                  __html: sector.content,
                }}
              />

            ) : (

              <div className="border border-gray-200 bg-[#fdfbf6] p-7">

                <h2 className="font-serif text-2xl text-primary-dark">
                  Further sector information
                </h2>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Additional information about the{" "}
                  {sector.title} sector will be made available
                  as it is published. Contact BDI for further
                  enquiries.
                </p>

              </div>

            )}

            {/* ========================================
                SECTOR ENGAGEMENT
            ======================================== */}

            <div className="mt-10 border border-gray-200 bg-[#fdfbf6] p-6 sm:p-8">

              <h2 className="font-serif text-2xl text-primary-dark sm:text-3xl">
                Explore opportunities in {sector.title}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
                Interested in enterprise development,
                institutional collaboration or investment
                engagement within this sector?
                Contact the BDI team to discuss your interests.
              </p>

              <Link
                href="/contact"
                style={{
                  backgroundColor: sectorColor,
                }}
                className="mt-6 inline-flex items-center gap-3 px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
              >

                Contact BDI

                <ArrowUpRight className="h-4 w-4" />

              </Link>

            </div>

          </article>

          {/* ==========================================
              INVESTMENT RESOURCES SIDEBAR
          ========================================== */}

          <aside className="min-w-0 space-y-5">

            {/* Investment Enquiries */}

            <section
              style={{
                backgroundColor: sectorColor,
              }}
              className="p-6 text-white"
            >

              <h2 className="font-serif text-2xl leading-tight">
                Investment Enquiries
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#F5F1E8]">
                Connect with BDI to discuss investment
                facilitation, partnerships and development
                opportunities within {sector.title}.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-[#fdfbf6] px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-white"
              >

                Get in touch

                <ArrowUpRight className="h-4 w-4" />

              </Link>

            </section>

            {/* Dynamic Advertisement */}

            {hasBusinessAd && businessAd && (

              <div className="hidden xl:block empty:hidden">

                <AdSlot {...businessAd} />

              </div>

            )}

            {/* Investment Map */}

            <section className="border border-gray-200 bg-[#fdfbf6] p-6">

              <MapPin className="mb-4 h-6 w-6 text-primary" />

              <h2 className="font-serif text-xl text-primary-dark">
                Investment Map
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Explore the geographical distribution
                of investment opportunities across
                Bauchi State.
              </p>

              <Link
                href="/investment-map"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >

                Explore map

                <ArrowRight className="h-4 w-4" />

              </Link>

            </section>

            {/* Related Investment Sectors */}

            {relatedSectors.length > 0 && (

              <section className="border border-gray-200 bg-[#fdfbf6] p-6">

                <h2 className="mb-5 font-serif text-xl text-primary-dark">
                  Other Strategic Sectors
                </h2>

                <div className="space-y-3">

                  {relatedSectors.map((item) => (

                    <Link
                      key={item.id}
                      href={`/investments/${item.slug}`}
                      style={{
                        backgroundColor: getSectorColor(
                          item.slug
                        ),
                      }}
                      className="group flex items-center justify-between gap-3 px-4 py-4 text-sm font-medium text-white transition-all hover:brightness-110"
                    >

                      <span className="min-w-0 break-words">
                        {item.title}
                      </span>

                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />

                    </Link>

                  ))}

                </div>

                <Link
                  href="/investments"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >

                  View all sectors

                  <ArrowRight className="h-4 w-4" />

                </Link>

              </section>

            )}

          </aside>

        </div>

      </section>

    </div>
  );
}