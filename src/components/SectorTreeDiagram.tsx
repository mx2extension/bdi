import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  ArrowUpRight,
  Sprout,
  Pickaxe,
  Mountain,
  Zap,
  Construction,
  Building2,
  Factory,
  Lightbulb,
  ChartNoAxesCombined,
  MapPin,
  GraduationCap,
  HeartPulse,
  Laptop,
  Truck,
  Globe2,
  Droplets,
  Banknote,
  Store,
  Users,
} from "lucide-react";

// ======================================================
// TYPES
// ======================================================

interface Sector {
  id: string;
  title: string;
  slug: string;
  short_description?: string | null;
}

// ======================================================
// BACKGROUND IMAGE
// ======================================================

const backgroundImage =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1783840785/file_skcq8t.jpg";

// ======================================================
// RESPONSIVE DESKTOP COLUMNS
// ======================================================

const desktopColumns: Record<number, string> = {
  1: "xl:grid-cols-1",
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
};

// ======================================================
// SECTOR APPEARANCE
// ======================================================

function getSectorPresentation(sector: Sector) {
  const name = `${sector.slug} ${sector.title}`.toLowerCase();

  if (
    name.includes("agricultur") ||
    name.includes("livestock") ||
    name.includes("farming") ||
    name.includes("agribusiness")
  ) {
    return {
      icon: Sprout,
      background: "bg-[#DCE8D5]",
      foreground: "text-[#294D29]",
      border: "border-[#B8CBB0]",
    };
  }

  if (
    name.includes("mineral") ||
    name.includes("mining") ||
    name.includes("extractive")
  ) {
    return {
      icon: Pickaxe,
      background: "bg-[#E9DFCD]",
      foreground: "text-[#705332]",
      border: "border-[#D3C2A6]",
    };
  }

  if (
    name.includes("tourism") ||
    name.includes("hospitality") ||
    name.includes("culture")
  ) {
    return {
      icon: Mountain,
      background: "bg-[#DCE8E3]",
      foreground: "text-[#27584A]",
      border: "border-[#B8CFC5]",
    };
  }

  if (
    name.includes("energy") ||
    name.includes("power") ||
    name.includes("solar")
  ) {
    return {
      icon: Zap,
      background: "bg-[#F2E8C8]",
      foreground: "text-[#795A13]",
      border: "border-[#DDC990]",
    };
  }

  if (
    name.includes("infrastructure") ||
    name.includes("construction") ||
    name.includes("housing")
  ) {
    return {
      icon: Construction,
      background: "bg-[#DDE4EA]",
      foreground: "text-[#304F69]",
      border: "border-[#B9CAD6]",
    };
  }

  if (
    name.includes("transport") ||
    name.includes("logistics")
  ) {
    return {
      icon: Truck,
      background: "bg-[#E3E8EB]",
      foreground: "text-[#3B5263]",
      border: "border-[#C3CED5]",
    };
  }

  if (
    name.includes("manufacturing") ||
    name.includes("industrial")
  ) {
    return {
      icon: Factory,
      background: "bg-[#E1E5E8]",
      foreground: "text-[#3D505F]",
      border: "border-[#C4CCD2]",
    };
  }

  if (
    name.includes("health") ||
    name.includes("medical")
  ) {
    return {
      icon: HeartPulse,
      background: "bg-[#EEDFDA]",
      foreground: "text-[#813E36]",
      border: "border-[#DCC0B9]",
    };
  }

  if (
    name.includes("education") ||
    name.includes("training") ||
    name.includes("skills")
  ) {
    return {
      icon: GraduationCap,
      background: "bg-[#E6E0ED]",
      foreground: "text-[#554369]",
      border: "border-[#CFC3DD]",
    };
  }

  if (
    name.includes("technology") ||
    name.includes("digital") ||
    name.includes("ict")
  ) {
    return {
      icon: Laptop,
      background: "bg-[#DFE7F1]",
      foreground: "text-[#304F79]",
      border: "border-[#BFCFE3]",
    };
  }

  if (
    name.includes("innovation") ||
    name.includes("research")
  ) {
    return {
      icon: Lightbulb,
      background: "bg-[#E9E7D8]",
      foreground: "text-[#686326]",
      border: "border-[#D5D0AA]",
    };
  }

  if (
    name.includes("water") ||
    name.includes("environment") ||
    name.includes("sanitation")
  ) {
    return {
      icon: Droplets,
      background: "bg-[#DCEBF0]",
      foreground: "text-[#315F73]",
      border: "border-[#B9D5DF]",
    };
  }

  if (
    name.includes("finance") ||
    name.includes("banking")
  ) {
    return {
      icon: Banknote,
      background: "bg-[#E4E9D8]",
      foreground: "text-[#4D602F]",
      border: "border-[#CCD5B3]",
    };
  }

  if (
    name.includes("trade") ||
    name.includes("commerce") ||
    name.includes("retail")
  ) {
    return {
      icon: Store,
      background: "bg-[#EEE3D7]",
      foreground: "text-[#785437]",
      border: "border-[#DAC5B0]",
    };
  }

  if (
    name.includes("human") ||
    name.includes("social") ||
    name.includes("community")
  ) {
    return {
      icon: Users,
      background: "bg-[#E4EADF]",
      foreground: "text-[#405C39]",
      border: "border-[#C7D1C0]",
    };
  }

  if (
    name.includes("business") ||
    name.includes("enterprise")
  ) {
    return {
      icon: Building2,
      background: "bg-[#DBE7DF]",
      foreground: "text-[#315B43]",
      border: "border-[#B9CEBE]",
    };
  }

  return {
    icon: ChartNoAxesCombined,
    background: "bg-[#E5EBE1]",
    foreground: "text-[#315B43]",
    border: "border-[#C6D2C0]",
  };
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function SectorTreeDiagram({
  sectors = [],
}: {
  sectors: Sector[];
}) {
  if (sectors.length === 0) {
    return null;
  }

  const showTree = sectors.length <= 6;

  const columnClass =
    desktopColumns[sectors.length] || "xl:grid-cols-4";

  return (
    <section
      id="economic-sectors"
      aria-labelledby="bdi-sector-heading"
      className="relative isolate overflow-hidden border-b border-[#DADFD4] bg-[#F1F3EA] py-12 sm:py-16 lg:py-20"
    >
      {/* FADED BACKGROUND IMAGE */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-10"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#F1F3EA] via-[#F1F3EA]/80 to-[#F1F3EA]/40" />
      </div>

      {/* BACKGROUND WATERMARK */}

      <Globe2
        aria-hidden="true"
        strokeWidth={0.5}
        className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[460px] w-[460px] text-primary/[0.04] sm:h-[600px] sm:w-[600px]"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* =============================================
            SECTION HEADINGS
        ============================================= */}

        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-primary">
            Investment &amp; Economic Development
          </p>

          <h2
            id="bdi-sector-heading"
            className="font-serif text-3xl font-semibold leading-tight tracking-tight text-primary-dark sm:text-4xl lg:text-[42px]"
          >
            Bauchi&apos;s economic potential
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#58665D] sm:text-base">
            Explore the strategic sectors and productive
            opportunities that can contribute to economic
            diversification, enterprise growth, employment
            and sustainable development across Bauchi State.
          </p>
        </div>

        {/* =============================================
            CENTRAL BDI NODE
        ============================================= */}

        <div className="flex justify-center">
          <Link
            href="/about/bdi#development-outlook"
            className="group relative isolate flex w-full max-w-[250px] flex-col items-center justify-center overflow-hidden border border-[#D4AF37] bg-primary px-5 py-5 text-center text-white transition-colors hover:bg-primary-dark"
          >
            <ChartNoAxesCombined
              aria-hidden="true"
              strokeWidth={0.8}
              className="pointer-events-none absolute -bottom-6 -right-4 -z-10 h-32 w-32 text-white/5"
            />

            <ChartNoAxesCombined
              className="mb-2 h-7 w-7 text-[#F3E5AB]"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span className="font-serif text-3xl font-semibold leading-none text-white">
              BDI
            </span>

            <span className="mt-2 text-xs font-medium text-[#E9E9D8]">
              Economic &amp; Social Development
            </span>

            <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium text-[#F3E5AB]">
              Our development outlook

              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        </div>

        {/* =============================================
            CENTRAL TREE CONNECTOR
        ============================================= */}

        {showTree && (
          <div
            aria-hidden="true"
            className="mx-auto hidden h-7 w-px bg-[#AA9456] xl:block"
          />
        )}

        {/* =============================================
            DYNAMIC SECTOR GRID
        ============================================= */}

        <div
          className={[
            "mt-6 grid grid-cols-1 gap-4",
            "sm:grid-cols-2 lg:grid-cols-3",
            columnClass,
            showTree ? "xl:mt-0" : "",
          ].join(" ")}
        >
          {sectors.map((sector, index) => {
            const appearance =
              getSectorPresentation(sector);

            const Icon = appearance.icon;

            return (
              <div
                key={sector.id}
                className="relative flex min-w-0 flex-col"
              >

                {/* CONNECTING LINES */}

                {showTree && (
                  <div
                    aria-hidden="true"
                    className="relative hidden h-7 w-full shrink-0 xl:block"
                  >
                    {index > 0 && (
                      <span className="absolute -left-2 right-1/2 top-0 h-px bg-[#AA9456]" />
                    )}

                    {index < sectors.length - 1 && (
                      <span className="absolute -right-2 left-1/2 top-0 h-px bg-[#AA9456]" />
                    )}

                    <span className="absolute bottom-0 left-1/2 top-0 w-px bg-[#AA9456]" />

                    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#AA9456]" />
                  </div>
                )}

                {/* SECTOR CARD */}

                <Link
                  href={`/investments/${encodeURIComponent(
                    sector.slug
                  )}`}
                  className={[
                    "group relative isolate flex h-full",
                    "min-w-0 flex-col overflow-hidden",
                    "border p-5 sm:p-6 xl:p-5",
                    "transition-all duration-300",
                    "hover:shadow-md hover:border-current",
                    "focus-visible:outline-2",
                    "focus-visible:outline-primary",
                    "focus-visible:outline-offset-4",
                    appearance.background,
                    appearance.foreground,
                    appearance.border,
                  ].join(" ")}
                >

                  {/* FADED SECTOR ICON */}

                  <Icon
                    aria-hidden="true"
                    strokeWidth={0.8}
                    className="pointer-events-none absolute -bottom-6 -right-5 -z-10 h-36 w-36 opacity-[0.065] transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* MAIN ICON */}

                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-black/5 bg-white/30">
                      <Icon
                        className="h-6 w-6"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 opacity-50 transition-opacity group-hover:opacity-100"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  {/* SECTOR TITLE */}

                  <h3 className="break-words font-serif text-xl font-semibold leading-snug xl:text-lg 2xl:text-xl">
                    {sector.title}
                  </h3>

                  {/* SECTOR DESCRIPTION */}

                  {sector.short_description && (
                    <p className="mt-3 text-xs leading-relaxed text-[#414A43] sm:text-sm xl:text-xs 2xl:text-sm">
                      {sector.short_description}
                    </p>
                  )}

                  {/* EXPLORE LINK */}

                  <div className="mt-auto pt-5">
                    <span className="flex items-center justify-between gap-2 border-t border-black/10 pt-4 text-xs font-semibold">
                      Explore sector

                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* =============================================
            SECTION ACTIONS
        ============================================= */}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row">
          <Link
            href="/investments"
            className="inline-flex min-h-[46px] items-center justify-center gap-3 border border-primary bg-primary px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:text-sm"
          >
            Explore all investment sectors

            <ArrowRight
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/investment-map"
            className="inline-flex min-h-[46px] items-center justify-center gap-3 border border-primary/40 bg-white/40 px-6 py-3 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-white/80 sm:text-sm"
          >
            <MapPin
              className="h-4 w-4 shrink-0"
              strokeWidth={1.7}
              aria-hidden="true"
            />

            View investment map
          </Link>
        </div>
      </div>
    </section>
  );
}