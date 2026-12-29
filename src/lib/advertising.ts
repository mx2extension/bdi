import "server-only";

import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";

import type {
  AdPlacement,
  AdFormat,
  DirectAdvertisement,
} from "@/components/AdSlot";

// =====================================================
// CONFIGURATION
// =====================================================

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "";

const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

export const ADSENSE_CONFIGURED =
  /^ca-pub-\d+$/.test(ADSENSE_CLIENT_ID);

export const ADSENSE_ENABLED =
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true" &&
  ADSENSE_CONFIGURED;

export const ADVERTISING_ENABLED =
  Boolean(SUPABASE_URL && SUPABASE_KEY) ||
  ADSENSE_ENABLED;

// =====================================================
// TYPES
// =====================================================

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

  enquiry_id?: string | null;
  agreed_fee?: number | string | null;
  fee_currency?: string;
  payment_status?: string;
  agreed_duration_days?: number | null;
  commercial_notes?: string | null;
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

  // Compatibility with previous pages.
  directAd: DirectAdvertisement | null;

  // All eligible campaigns for the placement.
  directAds: DirectAdvertisement[];
}

// =====================================================
// ADVERTISING PLACEMENTS
// =====================================================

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

  // ===================================================
  // EVENTS ADVERTISING
  // ===================================================

  events_leaderboard: {
    name: "Events Leaderboard",

    description:
      "Horizontal advertising on the events calendar, date listings and individual event pages.",

    format: "leaderboard",

    width: 970,
    height: 90,

    desktopOnly: false,
  },

  events_sidebar: {
    name: "Events Sidebar",

    description:
      "Advertisement displayed alongside the events calendar and individual event information.",

    format: "rectangle",

    width: 336,
    height: 280,

    desktopOnly: true,
  },

  // ===================================================
  // FOOTER ADVERTISING
  // ===================================================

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

// =====================================================
// PUBLIC SUPABASE CLIENT
// =====================================================

function getSupabaseClient() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return null;
  }

  return createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },

      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            cache: "no-store",
          }),
      },
    }
  );
}

// =====================================================
// VALIDATION
// =====================================================

export function isValidAdvertisingUrl(
  value?: string | null
): boolean {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      Boolean(url.hostname) &&
      !url.username &&
      !url.password &&
      (
        url.protocol === "https:" ||
        url.protocol === "http:"
      )
    );
  } catch {
    return false;
  }
}

function isValidImageUrl(
  value?: string | null
): boolean {
  if (!isValidAdvertisingUrl(value)) {
    return false;
  }

  return new URL(value!).protocol === "https:";
}

export function isValidAdSenseSlot(
  slotId?: string
): boolean {
  return Boolean(
    slotId && /^\d+$/.test(slotId)
  );
}

const VALID_FORMATS: AdFormat[] = [
  "leaderboard",
  "rectangle",
  "vertical",
  "responsive",
  "in_article",
];

function isValidFormat(
  value: unknown
): value is AdFormat {
  return VALID_FORMATS.includes(
    value as AdFormat
  );
}

// =====================================================
// CAMPAIGN ELIGIBILITY
// =====================================================

type EligibleCampaign = Pick<
  AdvertisingCampaign,
  | "is_active"
  | "status"
  | "image_url"
  | "destination_url"
  | "starts_at"
  | "ends_at"
>;

export function isCampaignEligible(
  campaign: EligibleCampaign,
  now = new Date()
): boolean {
  if (
    !campaign.is_active ||
    campaign.status !== "active"
  ) {
    return false;
  }

  if (
    !isValidImageUrl(campaign.image_url) ||
    !isValidAdvertisingUrl(
      campaign.destination_url
    )
  ) {
    return false;
  }

  const currentTime =
    now.getTime();

  if (campaign.starts_at) {
    const startTime =
      new Date(campaign.starts_at).getTime();

    if (
      !Number.isFinite(startTime) ||
      startTime > currentTime
    ) {
      return false;
    }
  }

  if (campaign.ends_at) {
    const endTime =
      new Date(campaign.ends_at).getTime();

    if (
      !Number.isFinite(endTime) ||
      endTime <= currentTime
    ) {
      return false;
    }
  }

  return true;
}

// =====================================================
// PUBLIC ADVERTISEMENT FIELDS
// =====================================================

interface PublicAdvertisement {
  id: string;

  title: string;
  advertiser_name: string | null;

  image_url: string;
  destination_url: string;
  alt_text: string | null;

  placement: AdPlacement;
  format: AdFormat;

  status: CampaignStatus;
  is_active: boolean;

  starts_at: string | null;
  ends_at: string | null;
}

const PUBLIC_AD_FIELDS = `
  id,
  title,
  advertiser_name,
  image_url,
  destination_url,
  alt_text,
  placement,
  format,
  status,
  is_active,
  starts_at,
  ends_at
`;

// =====================================================
// FETCH ALL ACTIVE CAMPAIGNS FOR A PLACEMENT
// =====================================================

export async function getDirectAdvertisements(
  placement: AdPlacement
): Promise<DirectAdvertisement[]> {
  const supabase =
    getSupabaseClient();

  if (!supabase) {
    return [];
  }

  // Fetch current campaigns for the visitor's request.

  await connection();

  const advertisements: DirectAdvertisement[] = [];

  try {
    const currentDate =
      new Date();

    const now =
      currentDate.toISOString();

    const batchSize = 100;

    let offset = 0;

    while (true) {
      const { data, error } = await supabase
        .from("advertising_campaigns")
        .select(PUBLIC_AD_FIELDS)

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
          nullsFirst: false,
        })

        .order("created_at", {
          ascending: false,
        })

        .order("id", {
          ascending: true,
        })

        .range(
          offset,
          offset + batchSize - 1
        );

      if (error) {
        console.error(
          `BDI advertising query (${placement}):`,
          error.message
        );

        break;
      }

      const records =
        (data || []) as PublicAdvertisement[];

      for (const record of records) {
        if (
          !isCampaignEligible(
            record,
            currentDate
          )
        ) {
          continue;
        }

        advertisements.push({
          id: record.id,

          title: record.title,

          advertiser_name:
            record.advertiser_name,

          image_url:
            record.image_url,

          destination_url:
            record.destination_url,

          alt_text:
            record.alt_text,

          is_active:
            record.is_active,

          format: isValidFormat(record.format)
            ? record.format
            : AD_PLACEMENTS[placement].format,

          starts_at:
            record.starts_at,

          ends_at:
            record.ends_at,
        });
      }

      if (records.length < batchSize) {
        break;
      }

      offset += batchSize;
    }
  } catch (error) {
    console.error(
      "BDI advertising service error:",
      error
    );
  }

  // Remove duplicate campaigns.

  return Array.from(
    new Map(
      advertisements.map((item) => [
        item.id,
        item,
      ])
    ).values()
  );
}

// =====================================================
// BACKWARDS COMPATIBILITY
// =====================================================

export async function getDirectAdvertisement(
  placement: AdPlacement
): Promise<DirectAdvertisement | null> {
  const advertisements =
    await getDirectAdvertisements(placement);

  return advertisements[0] || null;
}

// =====================================================
// FAIR STARTING POSITION
// =====================================================

function rotateStartingPosition(
  advertisements: DirectAdvertisement[]
): DirectAdvertisement[] {
  if (advertisements.length <= 1) {
    return advertisements;
  }

  // Start from different campaigns on fresh requests.

  const startingIndex = Math.floor(
    Math.random() * advertisements.length
  );

  return [
    ...advertisements.slice(startingIndex),
    ...advertisements.slice(0, startingIndex),
  ];
}

// =====================================================
// RESOLVE A PLACEMENT
// =====================================================

export async function resolveAdvertisement(
  placement: AdPlacement
): Promise<ResolvedAdvertisement> {
  const configuration =
    AD_PLACEMENTS[placement];

  const campaigns =
    await getDirectAdvertisements(placement);

  const directAds =
    rotateStartingPosition(campaigns);

  const directAd =
    directAds[0] || null;

  const slotId =
    ADSENSE_ENABLED &&
    isValidAdSenseSlot(
      configuration.adsenseSlotId
    )
      ? configuration.adsenseSlotId
      : undefined;

  return {
    placement,

    // Maintain consistent carousel dimensions.

    format:
      directAds.length > 1
        ? configuration.format
        : (
            directAd?.format ||
            configuration.format
          ),

    enabled: Boolean(
      directAds.length > 0 || slotId
    ),

    desktopOnly:
      configuration.desktopOnly,

    directAd,

    directAds,

    slotId,
  };
}

// =====================================================
// RESOLVE MULTIPLE PLACEMENTS
// =====================================================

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

// =====================================================
// PERFORMANCE UTILITIES
// =====================================================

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
      (clicks / impressions) * 100
    ).toFixed(2)
  );
}

// =====================================================
// CAMPAIGN STATUS LABELS
// =====================================================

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

// =====================================================
// CAMPAIGN PRIORITY LEVELS
// =====================================================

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