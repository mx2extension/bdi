import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { resolveAdvertisements } from "@/lib/advertising";

import AdSlot from "@/components/AdSlot";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Investment Overview",

  description:
    "Explore Bauchi State's investment landscape, strategic economic sectors, enterprise opportunities and investment facilitation through the Bauchi State Development Initiative.",
};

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
  return sectorColors[slug.toLowerCase().trim()] || "#0F4C3A";
}

// ======================================================
// INVESTMENT ADVANTAGES
// ======================================================

const investmentAdvantages = [
  {
    title: "Strategic Location",
    description:
      "Access to regional markets, commercial networks and economic corridors across Northern Nigeria.",
  },
  {
    title: "Natural Resources",
    description:
      "Agricultural land, mineral resources and natural assets supporting industrial and commercial development.",
  },
  {
    title: "Investment Facilitation",
    description:
      "Opportunities for institutional engagement, strategic partnerships and coordinated investment development.",
  },
  {
    title: "Human Capital",
    description:
      "A growing population with significant potential for entrepreneurship, workforce development and innovation.",
  },
];

// ======================================================
// INVESTMENT PAGE
// ======================================================

export default async function InvestmentsPage() {
  const supabase = await createClient();

  const [sectorsRes, advertisements] = await Promise.all([
    supabase
      .from("investment_sectors")
      .select("*")
      .eq("is_published", true)
      .order("sort_order"),

    resolveAdvertisements([
      "business_sidebar",
    ]),
  ]);

  const sectors = sectorsRes.data || [];

  const businessAd =
    advertisements.business_sidebar;

  const hasBusinessAd = Boolean(
    businessAd?.enabled &&
      (businessAd.directAd || businessAd.slotId)
  );

  return (
    <div className="min-h-screen bg-canvas pb-16 sm:pb-20">

      {/* ================================================
          INVESTMENT HERO
      ================================================ */}

      <section className="relative isolate flex min-h-[260px] items-end overflow-hidden bg-primary-dark sm:min-h-[320px] lg:min-h-[360px]">

        <Image
          src="https://res.cloudinary.com/drnrbfltr/image/upload/v1783840785/file_skcq8t.jpg"
          alt="Bauchi State landscape"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#092e22]/95 via-[#092e22]/75 to-[#092e22]/25" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

          <div className="max-w-3xl">

            <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
              Investment Landscape
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Explore the economic potential of Bauchi State,
              its strategic industries and opportunities for
              sustainable enterprise, investment and partnership.
            </p>

          </div>

        </div>

      </section>

      {/* ================================================
          INVESTMENT ADVANTAGES
      ================================================ */}

      <section className="border-b border-gray-200 bg-[#fdfbf6]">

        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">

          <div className="mb-8 max-w-3xl">

            <h2 className="font-serif text-2xl font-medium text-primary-dark sm:text-3xl">
              Why Bauchi?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Bauchi State presents opportunities for economic
              diversification, private sector participation
              and long-term development.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">

            {investmentAdvantages.map((item) => (

              <article
                key={item.title}
                className="bg-[#fdfbf6] p-6 sm:p-7"
              >

                <h3 className="mb-3 font-serif text-xl font-medium text-primary-dark">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ================================================
          STRATEGIC INVESTMENT SECTORS
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">

        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <h2 className="font-serif text-3xl font-medium text-primary-dark sm:text-4xl">
              Strategic Growth Sectors
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Discover the industries shaping Bauchi State&apos;s
              economic landscape and explore sector-specific
              development opportunities.
            </p>

          </div>

          <Link
            href="/investment-map"
            className="inline-flex w-fit shrink-0 items-center gap-2 border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <MapPin className="h-4 w-4" />

            View Investment Map

            <ArrowUpRight className="h-4 w-4" />

          </Link>

        </div>

        <div className="grid min-w-0 items-start gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">

          {/* ==========================================
              COLOUR-CODED SECTOR CARDS
          ========================================== */}

          <div className="min-w-0">

            {sectorsRes.error ? (

              <div
                role="alert"
                className="border border-gray-200 bg-[#fdfbf6] p-10 text-center"
              >

                <h3 className="font-serif text-xl text-primary-dark">
                  Investment sectors temporarily unavailable
                </h3>

                <p className="mt-3 text-sm text-gray-600">
                  Please check back shortly.
                </p>

              </div>

            ) : sectors.length > 0 ? (

              <div className="grid auto-rows-fr gap-4 md:grid-cols-2">

                {sectors.map((sector) => (

                  <Link
                    key={sector.id}
                    href={`/investments/${sector.slug}`}
                    style={{
                      backgroundColor: getSectorColor(sector.slug),
                    }}
                    className="group flex min-h-[210px] min-w-0 flex-col justify-between p-6 text-white transition-all duration-300 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:min-h-[230px] sm:p-8"
                  >

                    <div>

                      <h3 className="font-serif text-2xl font-medium leading-snug text-white sm:text-3xl">
                        {sector.title}
                      </h3>

                      {sector.short_description && (

                        <p className="mt-4 break-words text-sm leading-relaxed text-[#F5F1E8] sm:text-base">
                          {sector.short_description}
                        </p>

                      )}

                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4">

                      <span className="text-sm font-semibold text-white">
                        Explore sector
                      </span>

                      <ArrowRight className="h-5 w-5 shrink-0 text-white transition-transform duration-300 group-hover:translate-x-1" />

                    </div>

                  </Link>

                ))}

              </div>

            ) : (

              <div className="border border-gray-200 bg-[#fdfbf6] p-10 text-center">

                <h3 className="font-serif text-xl text-primary-dark">
                  Investment information coming soon
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Further sector information will be
                  available as it is published.
                </p>

              </div>

            )}

          </div>

          {/* ==========================================
              INVESTOR RESOURCES
          ========================================== */}

          <aside className="min-w-0 space-y-5">

            {/* Investment Enquiries */}

            <div className="bg-primary-dark p-6 text-white sm:p-7">

              <h3 className="font-serif text-2xl leading-tight">
                Investment Enquiries
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Interested in establishing a business,
                exploring a partnership or developing
                an investment project in Bauchi State?
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light"
              >
                Contact BDI

                <ArrowUpRight className="h-4 w-4" />

              </Link>

            </div>

            {/* Dynamic Advertisement */}

            {hasBusinessAd && businessAd && (

              <div className="hidden xl:block empty:hidden">

                <AdSlot {...businessAd} />

              </div>

            )}

            {/* Projects and Initiatives */}

            <div className="border border-gray-200 bg-[#fdfbf6] p-6">

              <h3 className="font-serif text-xl font-medium text-primary-dark">
                Projects & Initiatives
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Discover BDI&apos;s development projects,
                institutional engagements and strategic
                initiatives.
              </p>

              <Link
                href="/projects"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Explore projects

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </aside>

        </div>

      </section>

      {/* ================================================
          STRATEGIC PARTNERSHIPS
      ================================================ */}

      <section className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="flex flex-col justify-between gap-6 border border-gray-200 bg-[#e8eee7] p-7 sm:p-10 lg:flex-row lg:items-center">

          <div className="max-w-3xl">

            <h2 className="font-serif text-2xl font-medium text-primary-dark sm:text-3xl">
              Building long-term economic partnerships
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              BDI welcomes engagement with private enterprises,
              development institutions, investors and public
              sector stakeholders interested in advancing
              sustainable economic development.
            </p>

          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-3 bg-primary px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Partner with BDI

            <ArrowUpRight className="h-4 w-4" />

          </Link>

        </div>

      </section>

    </div>
  );
}