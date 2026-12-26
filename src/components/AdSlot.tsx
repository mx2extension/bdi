
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// ======================================================
// ADVERTISING TYPES
// ======================================================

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
}

interface AdSlotProps {
  placement: AdPlacement;
  format?: AdFormat;
  slotId?: string;
  directAd?: DirectAdvertisement | null;
  enabled?: boolean;
  desktopOnly?: boolean;
  className?: string;
}

// ======================================================
// ENVIRONMENT CONFIGURATION
// ======================================================

const ADS_ENABLED =
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true";

const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

const VALID_ADSENSE_CLIENT =
  /^ca-pub-\d+$/.test(ADSENSE_CLIENT_ID);

// ======================================================
// ADVERTISEMENT DIMENSIONS
// ======================================================

const AD_DIMENSIONS: Record<
  AdFormat,
  {
    width: number;
    height: number;
    maxWidth: string;
  }
> = {
  leaderboard: {
    width: 970,
    height: 90,
    maxWidth: "970px",
  },

  rectangle: {
    width: 336,
    height: 280,
    maxWidth: "336px",
  },

  vertical: {
    width: 300,
    height: 600,
    maxWidth: "300px",
  },

  responsive: {
    width: 970,
    height: 250,
    maxWidth: "100%",
  },

  in_article: {
    width: 728,
    height: 180,
    maxWidth: "728px",
  },
};

// ======================================================
// ADSENSE WINDOW TYPE
// ======================================================

type AdSenseWindow = Window & {
  adsbygoogle?: Record<string, unknown>[];
};

// ======================================================
// SAFE ADVERTISEMENT URL
// ======================================================

function isSafeUrl(value?: string | null) {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

// ======================================================
// GOOGLE ADSENSE UNIT
// ======================================================

function GoogleAdUnit({
  slotId,
  format,
}: {
  slotId: string;
  format: AdFormat;
}) {
  const adRef = useRef<HTMLModElement>(null);

  const requested = useRef(false);

  const [status, setStatus] = useState<
    "loading" | "filled" | "unfilled" | "error"
  >("loading");

  useEffect(() => {
    const element = adRef.current;

    if (!element) return;

    let cancelled = false;

    const updateStatus = () => {
      const adStatus =
        element.getAttribute("data-ad-status");

      if (adStatus === "filled") {
        setStatus("filled");
      }

      if (adStatus === "unfilled") {
        setStatus("unfilled");
      }
    };

    const observer = new MutationObserver(
      updateStatus
    );

    observer.observe(element, {
      attributes: true,
      attributeFilter: ["data-ad-status"],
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
          "BDI advertisement could not load:",
          error
        );

        setStatus("error");
      }
    };

    const visibilityObserver =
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

    return () => {
      cancelled = true;
      observer.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  if (
    status === "unfilled" ||
    status === "error"
  ) {
    return null;
  }

  return (
    <div className="bdi-google-ad">
      <div className="bdi-ad-label">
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

      <style jsx>{`
        .bdi-google-ad {
          display: block;
          width: 100%;
          margin: 0 auto;
        }

        .bdi-ad-label {
          margin-bottom: 8px;
          color: #66736d;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 1px;
          line-height: 1.5;
          text-align: center;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
}

// ======================================================
// DIRECT COMMERCIAL ADVERTISEMENT
// ======================================================

function DirectAdUnit({
  advertisement,
  format,
}: {
  advertisement: DirectAdvertisement;
  format: AdFormat;
}) {
  const dimensions = AD_DIMENSIONS[format];

  const [imageFailed, setImageFailed] =
    useState(false);

  if (imageFailed) return null;

  return (
    <div className="bdi-direct-ad">
      <div className="bdi-ad-label">
        Advertisement
      </div>

      <a
        href={advertisement.destination_url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={
          advertisement.advertiser_name
            ? `Advertisement from ${advertisement.advertiser_name}`
            : advertisement.title
        }
        className="bdi-direct-ad-link"
      >
        <Image
          src={advertisement.image_url}
          alt={
            advertisement.alt_text ||
            advertisement.title
          }
          width={dimensions.width}
          height={dimensions.height}
          unoptimized
          loading="lazy"
          onError={() => setImageFailed(true)}
          style={{
            display: "block",
            width: "100%",
            height: "auto",
          }}
        />
      </a>

      {advertisement.advertiser_name && (
        <div className="bdi-ad-credit">
          <span>
            Sponsored by{" "}
            {advertisement.advertiser_name}
          </span>

          <ArrowUpRight
            size={12}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>
      )}

      <style jsx>{`
        .bdi-direct-ad {
          display: block;
          width: 100%;
          margin: 0 auto;
        }

        .bdi-ad-label {
          margin-bottom: 8px;
          color: #66736d;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 1px;
          line-height: 1.5;
          text-align: center;
          text-transform: uppercase;
        }

        .bdi-direct-ad-link {
          display: block;
          width: 100%;
          overflow: hidden;
          border: 1px solid #e1e6e2;
          box-sizing: border-box;
          text-decoration: none;
        }

        .bdi-direct-ad-link:focus-visible {
          outline: 2px solid #0f4c3a;
          outline-offset: 3px;
        }

        .bdi-ad-credit {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 5px;
          margin-top: 6px;
          color: #66736d;
          font-size: 10px;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}

// ======================================================
// MAIN REUSABLE ADVERTISEMENT COMPONENT
// ======================================================

export default function AdSlot({
  placement,
  format = "responsive",
  slotId,
  directAd,
  enabled = true,
  desktopOnly = false,
  className = "",
}: AdSlotProps) {
  const dimensions = AD_DIMENSIONS[format];

  // Global advertising switch.
  if (!ADS_ENABLED || !enabled) {
    return null;
  }

  // Direct advertisements receive priority.
  const hasDirectAd = Boolean(
    directAd &&
      directAd.is_active !== false &&
      isSafeUrl(directAd.image_url) &&
      isSafeUrl(directAd.destination_url)
  );

  // Google AdSense is used when no direct ad is supplied.
  const hasGoogleAd = Boolean(
    VALID_ADSENSE_CLIENT &&
      slotId &&
      /^\d+$/.test(slotId)
  );

  // Never display empty advertisement placeholders.
  if (!hasDirectAd && !hasGoogleAd) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      data-ad-provider={
        hasDirectAd ? "direct" : "adsense"
      }
      className={`
        bdi-ad-wrapper
        ${desktopOnly ? "bdi-desktop-ad" : ""}
        ${className}
      `}
      style={{
        maxWidth: dimensions.maxWidth,
      }}
    >
      {hasDirectAd && directAd ? (
        <DirectAdUnit
          key={directAd.id}
          advertisement={directAd}
          format={format}
        />
      ) : hasGoogleAd && slotId ? (
        <GoogleAdUnit
          key={slotId}
          slotId={slotId}
          format={format}
        />
      ) : null}

      <style jsx>{`
        .bdi-ad-wrapper {
          display: block;
          width: 100%;
          margin: 0 auto;
          padding: 0;
          box-sizing: border-box;
        }

        .bdi-ad-wrapper:empty {
          display: none;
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
