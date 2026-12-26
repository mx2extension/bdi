
import "server-only";

import { createClient } from "@supabase/supabase-js";

import type {
  AdPlacement,
  AdFormat,
  DirectAdvertisement,
} from "@/components/AdSlot";

// ======================================================
// BDI — ADVERTISING CONFIGURATION
// ======================================================

export const ADVERTISING_ENABLED =
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true";

export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

export const ADSENSE_CONFIGURED =
  /^ca-pub-\d+$/.test(ADSENSE_CLIENT_ID);

// ======================================================
// ADVERTISING TYPES
// ======================================================

export type CampaignStatus =
  | "draft"
  | "scheduled"
  | "active"
  | "paused"
  | "completed"
  | "cancelled";

export type AdvertisingProvider =
  | "direct"
  | "adsense";

export interface AdvertisingCampaign {
  id: string;
  title: string;
  advertiser_name: string;
  advertiser_email: string | null;

  image_url: string;
  destination_url: string;
  alt_text: string | null;

  placement: AdPlacement;
  format: AdFormat;

  status: CampaignStatus;
  is_active: boolean;

  starts_at: string | null;
  ends_at: string | null;

  priority: number;

  impressions: number;
  clicks: number;

  created_at: string;
  updated_at: string;
}

export interface PlacementConfiguration {
  name: string;
  description: string;
  format: AdFormat;
  width: number;
  height: number;
  desktopOnly: boolean;
  adsenseSlotId?: string;
}

export interface ResolvedAdvertisement {
  placement: AdPlacement;
  format: AdFormat;
  enabled: boolean;
  desktopOnly: boolean;
  slotId?: string;
  directAd: DirectAdvertisement | null;
}

// ======================================================
// ADVERTISING PLACEMENTS
// ======================================================

export const AD_PLACEMENTS: Record<
  AdPlacement,
  PlacementConfiguration
> = {
  home_leaderboard: {
    name: "Homepage Leaderboard",
    description:
      "Premium horizontal advertisement between homepage sections.",
    format: "leaderboard",
    width: 970,
    height: 90,
    desktopOnly: false,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_HOME_LEADERBOARD,
  },

  home_in_content: {
    name: "Homepage In-content",
    description:
      "Advertisement between major homepage content sections.",
    format: "responsive",
    width: 970,
    height: 250,
    desktopOnly: false,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_HOME_CONTENT,
  },

  news_leaderboard: {
    name: "News Leaderboard",
    description:
      "Horizontal advertisement on the news directory.",
    format: "leaderboard",
    width: 970,
    height: 90,
    desktopOnly: false,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_NEWS_LEADERBOARD,
  },

  news_sidebar: {
    name: "News Sidebar",
    description:
      "Advertisement alongside news listings.",
    format: "rectangle",
    width: 336,
    height: 280,
    desktopOnly: true,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_NEWS_SIDEBAR,
  },

  article_in_content: {
    name: "In-article Advertisement",
    description:
      "Advertisement within long-form editorial content.",
    format: "in_article",
    width: 728,
    height: 180,
    desktopOnly: false,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_CONTENT,
  },

  article_sidebar: {
    name: "Article Sidebar",
    description:
      "Vertical advertisement alongside individual articles.",
    format: "vertical",
    width: 300,
    height: 600,
    desktopOnly: true,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_ARTICLE_SIDEBAR,
  },

  research_sidebar: {
    name: "Research Sidebar",
    description:
      "Advertisement alongside research and publications.",
    format: "rectangle",
    width: 336,
    height: 280,
    desktopOnly: true,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_RESEARCH_SIDEBAR,
  },

  opportunities_leaderboard: {
    name: "Opportunities Leaderboard",
    description:
      "Advertisement on jobs, grants and opportunities pages.",
    format: "leaderboard",
    width: 970,
    height: 90,
    desktopOnly: false,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_OPPORTUNITIES,
  },

  business_sidebar: {
    name: "Business Directory Sidebar",
    description:
      "Commercial advertisement alongside business listings.",
    format: "rectangle",
    width: 336,
    height: 280,
    desktopOnly: true,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_BUSINESS_SIDEBAR,
  },

  footer_banner: {
    name: "Pre-footer Banner",
    description:
      "Optional advertisement immediately above the footer.",
    format: "leaderboard",
    width: 970,
    height: 90,
    desktopOnly: false,
    adsenseSlotId:
      process.env.NEXT_PUBLIC_ADSENSE_FOOTER,
  },
};

// ======================================================
// SUPABASE SERVER CLIENT
// ======================================================

function getSupabaseClient() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

// ======================================================
// URL VALIDATION
// ======================================================

export function isValidAdvertisingUrl(
  value?: string | null
): boolean {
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
// ADSENSE SLOT VALIDATION
// ======================================================

export function isValidAdSenseSlot(
  slotId?: string
): boolean {
  return Boolean(
    slotId && /^\d+$/.test(slotId)
  );
}

// ======================================================
// CAMPAIGN ELIGIBILITY
// ======================================================

export function isCampaignEligible(
  campaign: AdvertisingCampaign,
  now = new Date()
): boolean {
  if (!campaign.is_active) {
    return false;
  }

  if (campaign.status !== "active") {
    return false;
  }

  if (
    !isValidAdvertisingUrl(campaign.image_url) ||
    !isValidAdvertisingUrl(campaign.destination_url)
  ) {
    return false;
  }

  const currentTime = now.getTime();

  if (campaign.starts_at) {
    const startTime = new Date(
      campaign.starts_at
    ).getTime();

    if (
      !Number.isFinite(startTime) ||
      startTime > currentTime
    ) {
      return false;
    }
  }

  if (campaign.ends_at) {
    const endTime = new Date(
      campaign.ends_at
    ).getTime();

    if (
      !Number.isFinite(endTime) ||
      endTime <= currentTime
    ) {
      return false;
    }
  }

  return true;
}

// ======================================================
// PUBLIC ADVERTISEMENT RECORD
//
// Only public advertising fields are retrieved.
// Private advertiser details remain excluded.
// ======================================================

interface PublicAdvertisement {
  id: string;
  title: string;
  advertiser_name: string | null;
  image_url: string;
  destination_url: string;
  alt_text: string | null;
}

// ======================================================
// FETCH ACTIVE DIRECT ADVERTISEMENT
// ======================================================

export async function getDirectAdvertisement(
  placement: AdPlacement
): Promise<DirectAdvertisement | null> {
  if (!ADVERTISING_ENABLED) {
    return null;
  }

  const supabase = getSupabaseClient();

  if (!supabase) {
    return null;
  }

  try {
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from("advertising_campaigns")
      .select(`
        id,
        title,
        advertiser_name,
        image_url,
        destination_url,
        alt_text
      `)
      .eq("placement", placement)
      .eq("status", "active")
      .eq("is_active", true)
      .or(
        `starts_at.is.null,starts_at.lte.${now}`
      )
      .or(
        `ends_at.is.null,ends_at.gt.${now}`
      )
      .order("priority", {
        ascending: false,
      })
      .order("created_at", {
        ascending: false,
      })
      .limit(10);

    if (error) {
      console.error(
        "BDI advertising query failed:",
        error.message
      );

      return null;
    }

    const advertisements =
      (data || []) as PublicAdvertisement[];

    const advertisement =
      advertisements.find(
        (item) =>
          isValidAdvertisingUrl(
            item.image_url
          ) &&
          isValidAdvertisingUrl(
            item.destination_url
          )
      );

    if (!advertisement) {
      return null;
    }

    return {
      id: advertisement.id,
      title: advertisement.title,
      advertiser_name:
        advertisement.advertiser_name,
      image_url: advertisement.image_url,
      destination_url:
        advertisement.destination_url,
      alt_text: advertisement.alt_text,
      is_active: true,
    };
  } catch (error) {
    console.error(
      "BDI advertising service error:",
      error
    );

    return null;
  }
}

// ======================================================
// RESOLVE ADVERTISING PLACEMENT
//
// Priority:
// 1. Active direct advertisement
// 2. Google AdSense
// 3. No advertisement
// ======================================================

export async function resolveAdvertisement(
  placement: AdPlacement
): Promise<ResolvedAdvertisement> {
  const configuration =
    AD_PLACEMENTS[placement];

  const slotId =
    ADSENSE_CONFIGURED &&
    isValidAdSenseSlot(
      configuration.adsenseSlotId
    )
      ? configuration.adsenseSlotId
      : undefined;

  const baseConfiguration = {
    placement,
    format: configuration.format,
    desktopOnly:
      configuration.desktopOnly,
  };

  if (!ADVERTISING_ENABLED) {
    return {
      ...baseConfiguration,
      enabled: false,
      directAd: null,
      slotId: undefined,
    };
  }

  const directAd =
    await getDirectAdvertisement(
      placement
    );

  return {
    ...baseConfiguration,
    enabled: Boolean(
      directAd || slotId
    ),
    directAd,
    slotId,
  };
}

// ======================================================
// RESOLVE MULTIPLE ADVERTISING PLACEMENTS
// ======================================================

export async function resolveAdvertisements(
  placements: AdPlacement[]
): Promise<
  Partial<
    Record<
      AdPlacement,
      ResolvedAdvertisement
    >
  >
> {
  const uniquePlacements = [
    ...new Set(placements),
  ];

  const results = await Promise.all(
    uniquePlacements.map(
      async (placement) => {
        const advertisement =
          await resolveAdvertisement(
            placement
          );

        return [
          placement,
          advertisement,
        ] as const;
      }
    )
  );

  return Object.fromEntries(results);
}

// ======================================================
// CAMPAIGN PERFORMANCE UTILITIES
// ======================================================

export function calculateClickThroughRate(
  impressions: number,
  clicks: number
): number {
  if (
    !Number.isFinite(impressions) ||
    !Number.isFinite(clicks) ||
    impressions <= 0 ||
    clicks < 0
  ) {
    return 0;
  }

  return Number(
    (
      (clicks / impressions) *
      100
    ).toFixed(2)
  );
}

// ======================================================
// CAMPAIGN STATUS LABELS
// ======================================================

export const CAMPAIGN_STATUS_LABELS: Record<
  CampaignStatus,
  string
> = {
  draft: "Draft",
  scheduled: "Scheduled",
  active: "Active",
  paused: "Paused",
  completed: "Completed",
  cancelled: "Cancelled",
};

// ======================================================
// CAMPAIGN PRIORITY LEVELS
// ======================================================

export const CAMPAIGN_PRIORITIES = [
  {
    value: 100,
    label: "Premium",
  },
  {
    value: 75,
    label: "High",
  },
  {
    value: 50,
    label: "Standard",
  },
  {
    value: 25,
    label: "Low",
  },
  {
    value: 0,
    label: "House Advertisement",
  },
] as const;
