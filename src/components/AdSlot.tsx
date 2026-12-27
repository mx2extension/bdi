"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type {
  CSSProperties,
  ReactNode,
} from "react";

import Image from "next/image";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from "lucide-react";

// =====================================================
// ADVERTISING TYPES
// =====================================================

export type AdPlacement =
  | "home_leaderboard"
  | "home_in_content"
  | "news_leaderboard"
  | "news_sidebar"
  | "article_in_content"
  | "article_sidebar"
  | "research_sidebar"
  | "opportunities_leaderboard"
  | "business_sidebar"
  | "footer_banner";

export type AdFormat =
  | "leaderboard"
  | "rectangle"
  | "vertical"
  | "responsive"
  | "in_article";

export interface DirectAdvertisement {
  id: string;
  title: string;

  advertiser_name?: string | null;

  image_url: string;
  destination_url: string;

  alt_text?: string | null;

  is_active?: boolean;

  format?: AdFormat;
  starts_at?: string | null;
  ends_at?: string | null;
}

interface AdSlotProps {
  placement: AdPlacement;

  format?: AdFormat;
  slotId?: string;

  // Single campaign compatibility.
  directAd?: DirectAdvertisement | null;

  // Multiple campaigns for rotation.
  directAds?: DirectAdvertisement[];

  enabled?: boolean;
  desktopOnly?: boolean;
  className?: string;
}

interface RenderProps {
  placement: AdPlacement;
  format: AdFormat;
  desktopOnly: boolean;
  className: string;
}

// =====================================================
// ADVERTISEMENT TIMING
// =====================================================

// 8000 milliseconds = 8 seconds.

const ROTATION_INTERVAL = 8000;

// =====================================================
// GOOGLE ADSENSE CONFIGURATION
// =====================================================

const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

const ADSENSE_ENABLED =
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true" &&
  /^ca-pub-\d+$/.test(ADSENSE_CLIENT_ID);

// =====================================================
// ADVERTISEMENT DIMENSIONS
// =====================================================

const AD_DIMENSIONS: Record<
  AdFormat,
  {
    width: number;
    height: number;
    maxWidth: string;
    maxHeight: number;
  }
> = {
  leaderboard: {
    width: 970,
    height: 90,
    maxWidth: "970px",
    maxHeight: 120,
  },

  rectangle: {
    width: 336,
    height: 280,
    maxWidth: "336px",
    maxHeight: 240,
  },

  vertical: {
    width: 300,
    height: 600,
    maxWidth: "300px",
    maxHeight: 360,
  },

  responsive: {
    width: 970,
    height: 250,
    maxWidth: "970px",
    maxHeight: 180,
  },

  in_article: {
    width: 728,
    height: 180,
    maxWidth: "728px",
    maxHeight: 150,
  },
};

// =====================================================
// GOOGLE ADSENSE WINDOW
// =====================================================

type AdSenseWindow = Window & {
  adsbygoogle?: Record<string, unknown>[];
};

// =====================================================
// VALIDATION HELPERS
// =====================================================

function isSafeUrl(
  value?: string | null,
  httpsOnly = false
): boolean {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      Boolean(url.hostname) &&
      !url.username &&
      !url.password &&
      (
        httpsOnly
          ? url.protocol === "https:"
          : (
              url.protocol === "https:" ||
              url.protocol === "http:"
            )
      )
    );
  } catch {
    return false;
  }
}

function normalizeFormat(
  value?: AdFormat
): AdFormat {
  if (
    value &&
    Object.prototype.hasOwnProperty.call(
      AD_DIMENSIONS,
      value
    )
  ) {
    return value;
  }

  return "responsive";
}

function isHorizontalFormat(
  format: AdFormat
) {
  return (
    format === "leaderboard" ||
    format === "responsive" ||
    format === "in_article"
  );
}

function campaignKey(
  advertisement: DirectAdvertisement
) {
  return `${advertisement.id}:${advertisement.image_url}`;
}

// =====================================================
// SHARED ADVERTISEMENT CONTAINER
// =====================================================

function AdContainer({
  placement,
  format,
  desktopOnly,
  className,
  provider,
  children,
}: RenderProps & {
  provider: "direct" | "adsense";
  children: ReactNode;
}) {
  const dimensions =
    AD_DIMENSIONS[format];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      data-ad-provider={provider}
      className={`
        bdi-ad-wrapper
        ${desktopOnly ? "bdi-desktop-ad" : ""}
        ${className}
      `}
      style={{
        maxWidth: dimensions.maxWidth,
      }}
    >

      {children}

      <style jsx>{`
        .bdi-ad-wrapper {
          display: block;
          width: 100%;
          margin-inline: auto;
          padding: 0;
          box-sizing: border-box;
        }

        @media (max-width: 1023px) {
          .bdi-desktop-ad {
            display: none;
          }
        }

        @media print {
          .bdi-ad-wrapper {
            display: none;
          }
        }
      `}</style>

    </aside>
  );
}

// =====================================================
// INDIVIDUAL ADVERTISEMENT CREATIVE
// =====================================================

function DirectCreative({
  advertisement,
  format,
  rotating,
  onImageError,
}: {
  advertisement: DirectAdvertisement;
  format: AdFormat;
  rotating: boolean;
  onImageError: () => void;
}) {
  const dimensions =
    AD_DIMENSIONS[format];

  const [compactCreative, setCompactCreative] =
    useState(false);

  return (
    <a
      href={advertisement.destination_url}
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label={
        advertisement.advertiser_name
          ? `Advertisement from ${advertisement.advertiser_name}`
          : advertisement.title
      }
      className={`
        group
        flex w-full
        items-center justify-center
        overflow-hidden
        border border-[#dedfd6]
        bg-[#fdfbf6]
        no-underline
        transition-colors
        hover:border-primary/30
        focus-visible:outline-2
        focus-visible:outline-primary

        ${
          rotating
            ? "h-full"
            : ""
        }

        ${
          compactCreative
            ? `
              flex-col
              lg:flex-row
              lg:justify-start
              lg:gap-6
              lg:p-4
            `
            : ""
        }
      `}
    >

      {/* CONTROLLED ADVERTISEMENT IMAGE */}

      <Image
        src={advertisement.image_url}
        alt={
          advertisement.alt_text ||
          advertisement.title
        }
        width={dimensions.width}
        height={dimensions.height}
        unoptimized

        loading={
          rotating
            ? "eager"
            : "lazy"
        }

        onLoad={(event) => {
          const image =
            event.currentTarget;

          if (
            image.naturalWidth > 0 &&
            image.naturalHeight > 0
          ) {

            const ratio =
              image.naturalWidth /
              image.naturalHeight;

            // A square or portrait creative becomes
            // a compact sponsored card on desktop.

            setCompactCreative(
              isHorizontalFormat(format) &&
              ratio < 1.7
            );
          }
        }}

        onError={onImageError}

        className={`
          block
          max-w-full
          object-contain

          ${
            rotating
              ? "max-h-[190px]"
              : "max-h-[320px]"
          }

          lg:max-h-[var(--bdi-ad-desktop-height)]

          ${
            compactCreative
              ? "lg:max-w-[160px] lg:shrink-0"
              : ""
          }
        `}

        style={{
          display: "block",
          width: "auto",
          height: "auto",
          objectFit: "contain",
        }}
      />

      {/* COMPACT SPONSORED CARD */}

      {compactCreative && (

        <div className="hidden min-w-0 flex-1 py-2 lg:block">

          {advertisement.advertiser_name && (

            <p className="mb-1 text-xs font-medium text-[#66736d]">

              {advertisement.advertiser_name}

            </p>

          )}

          <h3 className="line-clamp-2 font-serif text-xl font-semibold leading-snug text-primary-dark">

            {advertisement.title}

          </h3>

          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">

            Visit website

            <ArrowUpRight
              className="h-4 w-4"
              strokeWidth={1.7}
            />

          </span>

        </div>

      )}

    </a>
  );
}

// =====================================================
// DIRECT ADVERTISEMENT CAROUSEL
// =====================================================

function DirectAdCarousel({
  advertisements,
  placement,
  format,
  desktopOnly,
  className,
}: RenderProps & {
  advertisements: DirectAdvertisement[];
}) {
  const dimensions =
    AD_DIMENSIONS[format];

  const containerRef =
    useRef<HTMLDivElement>(null);

  const [index, setIndex] =
    useState(0);

  const [dismissed, setDismissed] =
    useState(false);

  const [failedImages, setFailedImages] =
    useState<string[]>([]);

  const [hovered, setHovered] =
    useState(false);

  const [focused, setFocused] =
    useState(false);

  const [inView, setInView] =
    useState(false);

  const [pageVisible, setPageVisible] =
    useState(true);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [playOverride, setPlayOverride] =
    useState<boolean | null>(null);

  const [now, setNow] =
    useState<number | null>(null);

  // Dismiss the entire placement for this
  // browser tab rather than replacing a closed
  // advertisement immediately with another one.

  const storageKey =
    `bdi-ad-placement-dismissed:${placement}`;

  // ===================================================
  // REMEMBER VISITOR DISMISSAL
  // ===================================================

  useEffect(() => {
    try {
      setDismissed(
        sessionStorage.getItem(storageKey) === "true"
      );
    } catch {
      setDismissed(false);
    }
  }, [storageKey]);

  // ===================================================
  // CHECK CAMPAIGN EXPIRY WHILE PAGE IS OPEN
  // ===================================================

  useEffect(() => {

    setNow(Date.now());

    if (
      !advertisements.some(
        (item) => Boolean(item.ends_at)
      )
    ) {
      return;
    }

    // Local clock check only.
    // No additional Supabase requests.

    const timer = window.setInterval(
      () => setNow(Date.now()),
      10000
    );

    return () => {
      window.clearInterval(timer);
    };

  }, [advertisements]);

  // ===================================================
  // REMOVE INVALID OR EXPIRED ADVERTISEMENTS
  // ===================================================

  const available = useMemo(() => {

    return advertisements.filter((item) => {

      if (
        item.is_active === false ||
        failedImages.includes(
          campaignKey(item)
        )
      ) {
        return false;
      }

      if (
        !isSafeUrl(item.image_url, true) ||
        !isSafeUrl(item.destination_url)
      ) {
        return false;
      }

      if (item.ends_at) {

        const endTime =
          new Date(item.ends_at).getTime();

        if (
          !Number.isFinite(endTime) ||
          (
            now !== null &&
            endTime <= now
          )
        ) {
          return false;
        }
      }

      return true;
    });

  }, [
    advertisements,
    failedImages,
    now,
  ]);

  const count =
    available.length;

  const currentIndex =
    count > 0
      ? index % count
      : 0;

  const current =
    available[currentIndex];

  const multiple =
    count > 1;

  // ===================================================
  // RESPECT REDUCED MOTION
  // ===================================================

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();

    media.addEventListener(
      "change",
      update
    );

    return () => {
      media.removeEventListener(
        "change",
        update
      );
    };
  }, []);

  // ===================================================
  // PAUSE WHEN THE BROWSER TAB IS HIDDEN
  // ===================================================

  useEffect(() => {

    const update = () => {
      setPageVisible(
        document.visibilityState === "visible"
      );
    };

    update();

    document.addEventListener(
      "visibilitychange",
      update
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        update
      );
    };

  }, []);

  // ===================================================
  // ROTATE ONLY WHEN ADVERTISEMENT IS VISIBLE
  // ===================================================

  useEffect(() => {

    const element =
      containerRef.current;

    if (!element) {
      return;
    }

    if (
      typeof IntersectionObserver === "undefined"
    ) {
      setInView(true);
      return;
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          setInView(
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.25
          );
        },
        {
          threshold: [0, 0.25],
        }
      );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };

  }, [dismissed, count]);

  // ===================================================
  // AUTOMATIC ADVERTISEMENT ROTATION
  // ===================================================

  const autoPlay =
    playOverride ?? !reducedMotion;

  const shouldRotate =
    multiple &&
    autoPlay &&
    !dismissed &&
    !hovered &&
    !focused &&
    inView &&
    pageVisible;

  useEffect(() => {

    if (!shouldRotate) {
      return;
    }

    const timer = window.setTimeout(
      () => {

        setIndex(
          (previous) =>
            (previous + 1) % count
        );

      },
      ROTATION_INTERVAL
    );

    return () => {
      window.clearTimeout(timer);
    };

  }, [
    shouldRotate,
    currentIndex,
    count,
  ]);

  // ===================================================
  // CAROUSEL CONTROLS
  // ===================================================

  function nextAdvertisement() {
    if (count <= 1) return;

    setIndex(
      (previous) =>
        (previous + 1) % count
    );
  }

  function previousAdvertisement() {
    if (count <= 1) return;

    setIndex(
      (previous) =>
        (previous + count - 1) % count
    );
  }

  function toggleRotation() {
    setPlayOverride(!autoPlay);
  }

  function dismissAdvertisement() {
    setDismissed(true);

    try {
      sessionStorage.setItem(
        storageKey,
        "true"
      );
    } catch {
      // Still dismiss for this mounted component.
    }
  }

  // Remove the entire advertising container.

  if (
    dismissed ||
    !current ||
    count === 0
  ) {
    return null;
  }

  // Consistent slide heights prevent the rest of
  // the page from jumping during transitions.

  const carouselStyles = {
    "--bdi-ad-desktop-height":
      `${dimensions.maxHeight}px`,

    "--bdi-carousel-height":
      `${dimensions.maxHeight + 32}px`,
  } as CSSProperties;

  const controlClass = `
    inline-flex
    h-8 w-8
    shrink-0
    items-center justify-center
    rounded-md
    text-[#66736d]
    transition-colors
    hover:bg-black/5
    hover:text-primary-dark
    focus-visible:outline-2
    focus-visible:outline-primary
  `;

  return (
    <AdContainer
      placement={placement}
      format={format}
      desktopOnly={desktopOnly}
      className={className}
      provider="direct"
    >

      <div
        ref={containerRef}
        style={carouselStyles}

        onMouseEnter={() =>
          setHovered(true)
        }

        onMouseLeave={() =>
          setHovered(false)
        }

        onFocusCapture={() =>
          setFocused(true)
        }

        onBlurCapture={(event) => {

          const nextTarget =
            event.relatedTarget;

          if (
            !nextTarget ||
            !event.currentTarget.contains(
              nextTarget as Node
            )
          ) {
            setFocused(false);
          }
        }}

        className={`
          mx-auto w-full

          ${
            isHorizontalFormat(format)
              ? "lg:max-w-[850px]"
              : ""
          }
        `}
      >

        {/* ADVERTISEMENT HEADER */}

        <div className="mb-2 flex items-center justify-between gap-2">

          <span className="text-[10px] font-medium uppercase tracking-wide text-[#66736d]">

            Advertisement

          </span>

          <div className="flex items-center gap-1">

            {/* ROTATION CONTROLS — MULTIPLE ADS ONLY */}

            {multiple && (

              <>

                <span className="mr-1 text-[10px] tabular-nums text-[#66736d]">

                  {currentIndex + 1}/{count}

                </span>

                <button
                  type="button"
                  onClick={previousAdvertisement}
                  aria-label="Previous advertisement"
                  title="Previous advertisement"
                  className={controlClass}
                >

                  <ChevronLeft className="h-4 w-4" />

                </button>

                <button
                  type="button"
                  onClick={toggleRotation}
                  aria-label={
                    autoPlay
                      ? "Pause advertisement rotation"
                      : "Play advertisement rotation"
                  }
                  title={
                    autoPlay
                      ? "Pause rotation"
                      : "Play rotation"
                  }
                  className={controlClass}
                >

                  {autoPlay ? (

                    <Pause className="h-3.5 w-3.5" />

                  ) : (

                    <Play className="h-3.5 w-3.5" />

                  )}

                </button>

                <button
                  type="button"
                  onClick={nextAdvertisement}
                  aria-label="Next advertisement"
                  title="Next advertisement"
                  className={controlClass}
                >

                  <ChevronRight className="h-4 w-4" />

                </button>

              </>

            )}

            {/* CLOSE THE ADVERTISEMENT PLACEMENT */}

            <button
              type="button"
              onClick={dismissAdvertisement}
              aria-label="Dismiss advertisements in this section"
              title="Dismiss advertisement"
              className={controlClass}
            >

              <X
                className="h-4 w-4"
                strokeWidth={1.8}
              />

            </button>

          </div>

        </div>

        {/* ADVERTISEMENT SLIDE */}

        <div
          className={`
            relative overflow-hidden

            ${
              multiple
                ? "h-[220px] lg:h-[var(--bdi-carousel-height)]"
                : ""
            }
          `}
          aria-live="off"
        >

          <div
            key={campaignKey(current)}
            className={`
              ${
                multiple
                  ? "bdi-ad-slide h-full"
                  : ""
              }
            `}
          >

            <DirectCreative
              advertisement={current}
              format={format}
              rotating={multiple}
              onImageError={() => {

                const failedKey =
                  campaignKey(current);

                setFailedImages((previous) =>

                  previous.includes(failedKey)
                    ? previous
                    : [
                        ...previous,
                        failedKey,
                      ]

                );
              }}
            />

          </div>

        </div>

        {/* ADVERTISER CREDIT */}

        <div
          className={`
            mt-2
            flex items-center justify-end
            gap-1
            text-[10px]
            leading-relaxed
            text-[#66736d]

            ${
              multiple
                ? "min-h-[30px] overflow-hidden"
                : ""
            }
          `}
        >

          {current.advertiser_name && (

            <>

              <span className="line-clamp-1">

                Sponsored by{" "}
                {current.advertiser_name}

              </span>

              <ArrowUpRight
                size={11}
                strokeWidth={1.6}
                aria-hidden="true"
              />

            </>

          )}

        </div>

      </div>

      {/* CONTROLLED SLIDE ANIMATION */}

      <style jsx>{`
        .bdi-ad-slide {
          animation: bdiAdvertisementSlide
            350ms ease-out both;
        }

        @keyframes bdiAdvertisementSlide {
          from {
            opacity: 0.35;
            transform: translateX(18px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bdi-ad-slide {
            animation: none;
          }
        }
      `}</style>

    </AdContainer>
  );
}

// =====================================================
// GOOGLE ADSENSE UNIT
// =====================================================

function GoogleAdUnit({
  slotId,
  placement,
  format,
  desktopOnly,
  className,
}: RenderProps & {
  slotId: string;
}) {
  const adRef =
    useRef<HTMLModElement>(null);

  const requested =
    useRef(false);

  const [status, setStatus] = useState<
    "loading" |
    "filled" |
    "unfilled" |
    "error"
  >("loading");

  useEffect(() => {

    const element =
      adRef.current;

    if (!element) {
      return;
    }

    let cancelled = false;

    const updateStatus = () => {

      const adStatus =
        element.getAttribute(
          "data-ad-status"
        );

      if (adStatus === "filled") {
        setStatus("filled");
      }

      if (adStatus === "unfilled") {
        setStatus("unfilled");
      }
    };

    const observer =
      new MutationObserver(updateStatus);

    observer.observe(element, {
      attributes: true,
      attributeFilter: [
        "data-ad-status",
      ],
    });

    updateStatus();

    const requestAd = () => {

      if (
        cancelled ||
        requested.current ||
        !element.isConnected
      ) {
        return;
      }

      if (
        element.getBoundingClientRect().width < 1
      ) {
        return;
      }

      try {

        if (
          element.hasAttribute(
            "data-adsbygoogle-status"
          )
        ) {
          requested.current = true;
          return;
        }

        const adWindow =
          window as AdSenseWindow;

        adWindow.adsbygoogle =
          adWindow.adsbygoogle || [];

        adWindow.adsbygoogle.push({});

        requested.current = true;

      } catch (error) {

        console.error(
          "BDI Google advertisement could not load:",
          error
        );

        setStatus("error");
      }
    };

    let visibilityObserver:
      IntersectionObserver | null = null;

    if (
      typeof IntersectionObserver !== "undefined"
    ) {

      visibilityObserver =
        new IntersectionObserver(
          (entries) => {

            if (
              entries.some(
                (entry) => entry.isIntersecting
              )
            ) {
              requestAd();
            }

          },
          {
            rootMargin: "200px",
          }
        );

      visibilityObserver.observe(element);

    } else {
      requestAd();
    }

    return () => {

      cancelled = true;

      observer.disconnect();

      visibilityObserver?.disconnect();

    };

  }, []);

  if (
    status === "unfilled" ||
    status === "error"
  ) {
    return null;
  }

  return (
    <AdContainer
      placement={placement}
      format={format}
      desktopOnly={desktopOnly}
      className={className}
      provider="adsense"
    >

      <div className="mb-2 text-center text-[9px] font-medium uppercase leading-relaxed tracking-wide text-[#66736d]">

        Advertisement

      </div>

      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{
          display: "block",
          width: "100%",
        }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={
          format === "in_article"
            ? "fluid"
            : "auto"
        }
        data-ad-layout={
          format === "in_article"
            ? "in-article"
            : undefined
        }
        data-full-width-responsive={
          format === "in_article"
            ? undefined
            : "true"
        }
      />

    </AdContainer>
  );
}

// =====================================================
// MAIN ADVERTISEMENT COMPONENT
// =====================================================

export default function AdSlot({
  placement,
  format = "responsive",
  slotId,
  directAd,
  directAds,
  enabled = true,
  desktopOnly = false,
  className = "",
}: AdSlotProps) {

  if (!enabled) {
    return null;
  }

  // Support both earlier single-ad placements
  // and the new multi-ad carousel.

  const suppliedAdvertisements =
    directAds && directAds.length > 0
      ? directAds
      : directAd
        ? [directAd]
        : [];

  const validAdvertisements =
    suppliedAdvertisements.filter(
      (item) =>
        item.is_active !== false &&
        isSafeUrl(
          item.image_url,
          true
        ) &&
        isSafeUrl(
          item.destination_url
        )
    );

  const advertisements =
    Array.from(
      new Map(
        validAdvertisements.map((item) => [
          item.id,
          item,
        ])
      ).values()
    );

  // ===================================================
  // DIRECT ADVERTISING CAROUSEL
  // ===================================================

  if (advertisements.length > 0) {

    const selectedFormat =
      advertisements.length === 1
        ? normalizeFormat(
            advertisements[0].format ||
            format
          )
        : normalizeFormat(format);

    return (
      <DirectAdCarousel
        key={placement}
        advertisements={advertisements}
        placement={placement}
        format={selectedFormat}
        desktopOnly={desktopOnly}
        className={className}
      />
    );
  }

  // ===================================================
  // OPTIONAL GOOGLE ADSENSE FALLBACK
  // ===================================================

  const hasGoogleAd = Boolean(
    ADSENSE_ENABLED &&
    slotId &&
    /^\d+$/.test(slotId)
  );

  if (
    hasGoogleAd &&
    slotId
  ) {
    return (
      <GoogleAdUnit
        key={`${placement}:${slotId}`}
        slotId={slotId}
        placement={placement}
        format={normalizeFormat(format)}
        desktopOnly={desktopOnly}
        className={className}
      />
    );
  }

  // No advertisement, no empty space.

  return null;
}