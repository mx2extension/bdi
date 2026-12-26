import Link from "next/link";
import Image from "next/image";

import {
  Megaphone,
  LayoutGrid,
  ExternalLink,
  ArrowRight,
  Mail,
  Settings,
  Globe,
  Monitor,
  FileText,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

interface Campaign {
  id: string;
  title: string;
  advertiser_name: string | null;
  image_url: string;
  destination_url: string;
  placement: string;
  format: string;
  status: string;
  is_active: boolean;
  starts_at: string | null;
  ends_at: string | null;
}

const placements = [
  { key: "home_leaderboard", label: "Homepage Leaderboard" },
  { key: "home_in_content", label: "Homepage Content" },
  { key: "news_leaderboard", label: "News Leaderboard" },
  { key: "news_sidebar", label: "News Sidebar" },
  { key: "article_in_content", label: "Article Content" },
  { key: "article_sidebar", label: "Article Sidebar" },
  { key: "research_sidebar", label: "Research Sidebar" },
  { key: "opportunities_leaderboard", label: "Opportunities Leaderboard" },
  { key: "business_sidebar", label: "Business Sidebar" },
  { key: "footer_banner", label: "Footer Banner" },
];

function placementLabel(value: string) {
  return (
    placements.find((item) => item.key === value)?.label ||
    value.replace(/_/g, " ")
  );
}

function formatDate(value: string | null) {
  if (!value) return "Not specified";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(new Date(value));
}

export default async function AdvertisingPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("advertising_campaigns")
    .select(
      "id,title,advertiser_name,image_url,destination_url,placement,format,status,is_active,starts_at,ends_at"
    )
    .eq("status", "active")
    .eq("is_active", true)
    .order("priority", { ascending: false });

  const campaigns = (data || []) as Campaign[];

  const advertisingEnabled =
    process.env.NEXT_PUBLIC_ADS_ENABLED === "true";

  const adsenseConfigured =
    /^ca-pub-\d+$/.test(
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || ""
    );

  const occupiedPlacements = new Set(
    campaigns.map((campaign) => campaign.placement)
  );

  return (
    <div className="mx-auto max-w-[1500px] space-y-8">

      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
            Commercial Management
          </p>

          <h1 className="text-3xl font-semibold text-[#092E22]">
            Advertising Management
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">
            Monitor public advertising campaigns, sponsorship
            placements and commercial activity across the BDI platform.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <Link
            href="/admin/advertising/enquiries"
            className="inline-flex items-center gap-2 border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-primary"
          >
            <Mail className="h-4 w-4" />
            Advertising Enquiries
          </Link>

          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-medium text-white"
          >
            <Settings className="h-4 w-4" />
            Manage Campaigns
            <ExternalLink className="h-4 w-4" />
          </a>

        </div>

      </div>

      {/* OVERVIEW */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {[
          {
            label: "Visible Active Campaigns",
            value: error ? "—" : campaigns.length,
            icon: Megaphone,
          },
          {
            label: "Available Placements",
            value: placements.length,
            icon: LayoutGrid,
          },
          {
            label: "Occupied Placements",
            value: error ? "—" : occupiedPlacements.size,
            icon: Monitor,
          },
          {
            label: "Advertising Status",
            value: advertisingEnabled ? "Enabled" : "Disabled",
            icon: Globe,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="border border-gray-200 bg-white p-6"
          >
            <item.icon
              className="mb-5 h-5 w-5 text-primary"
              strokeWidth={1.7}
            />

            <p className="text-3xl font-semibold text-[#092E22]">
              {item.value}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              {item.label}
            </p>
          </div>
        ))}

      </div>

      {/* CONFIGURATION */}

      <section className="border border-gray-200 bg-white p-6">

        <h2 className="text-xl font-semibold text-[#092E22]">
          Advertising Configuration
        </h2>

        <div className="mt-6 divide-y divide-gray-100">

          <div className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-medium text-gray-800">
                Website Advertising
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Global advertising environment setting
              </p>
            </div>

            <span
              className={`text-sm font-medium ${
                advertisingEnabled
                  ? "text-green-700"
                  : "text-gray-500"
              }`}
            >
              {advertisingEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-medium text-gray-800">
                Google AdSense
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Publisher ID configuration
              </p>
            </div>

            <span className="text-sm font-medium text-gray-600">
              {adsenseConfigured
                ? "Publisher ID configured"
                : "Not configured"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-medium text-gray-800">
                Public Advertising Page
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Commercial information and enquiry submissions
              </p>
            </div>

            <Link
              href="/advertise"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              View Page
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>

        </div>

      </section>

      {/* ACTIVE CAMPAIGNS */}

      <section className="border border-gray-200 bg-white">

        <div className="border-b border-gray-200 p-6">

          <h2 className="text-xl font-semibold text-[#092E22]">
            Active Campaigns
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Campaigns currently available through public database permissions.
          </p>

        </div>

        {error ? (

          <div className="p-8 text-sm text-red-700">
            Campaign information could not be loaded.
            Check your Supabase configuration and permissions.
          </div>

        ) : campaigns.length === 0 ? (

          <div className="flex flex-col items-center px-6 py-16 text-center">

            <Megaphone
              className="mb-5 h-10 w-10 text-gray-300"
              strokeWidth={1.3}
            />

            <h3 className="text-lg font-medium text-gray-800">
              No active campaigns
            </h3>

            <p className="mt-2 max-w-md text-sm text-gray-500">
              Published advertising campaigns will appear here
              when they become active and publicly available.
            </p>

            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Open Campaign Management
              <ArrowRight className="h-4 w-4" />
            </a>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-6 py-4">Campaign</th>
                  <th className="px-6 py-4">Placement</th>
                  <th className="px-6 py-4">Format</th>
                  <th className="px-6 py-4">End Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Destination</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {campaigns.map((campaign) => (

                  <tr key={campaign.id}>

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <div className="relative h-12 w-20 shrink-0 overflow-hidden bg-gray-100">

                          {campaign.image_url && (
                            <Image
                              src={campaign.image_url}
                              alt={campaign.title}
                              fill
                              unoptimized
                              className="object-contain"
                            />
                          )}

                        </div>

                        <div>
                          <p className="font-medium text-gray-900">
                            {campaign.title}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {campaign.advertiser_name || "Advertiser"}
                          </p>
                        </div>

                      </div>

                    </td>

                    <td className="px-6 py-5">
                      {placementLabel(campaign.placement)}
                    </td>

                    <td className="px-6 py-5 capitalize">
                      {campaign.format.replace(/_/g, " ")}
                    </td>

                    <td className="px-6 py-5">
                      {formatDate(campaign.ends_at)}
                    </td>

                    <td className="px-6 py-5">
                      <span className="bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        Active
                      </span>
                    </td>

                    <td className="px-6 py-5">

                      {/^https?:\/\//i.test(campaign.destination_url) && (
                        <a
                          href={campaign.destination_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary"
                        >
                          Visit
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {/* PLACEMENT DIRECTORY */}

      <section className="border border-gray-200 bg-white p-6">

        <h2 className="text-xl font-semibold text-[#092E22]">
          Advertising Placements
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Available advertising locations across the platform.
        </p>

        <div className="mt-6 grid gap-3 md:grid-cols-2">

          {placements.map((placement) => (

            <div
              key={placement.key}
              className="flex items-center justify-between gap-4 border border-gray-200 p-4"
            >

              <div className="flex items-center gap-3">

                <Monitor className="h-5 w-5 shrink-0 text-primary" />

                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {placement.label}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {placement.key}
                  </p>
                </div>

              </div>

              <span className="text-xs font-medium text-gray-500">
                {error
                  ? "Unknown"
                  : occupiedPlacements.has(placement.key)
                    ? "Campaign active"
                    : "Available"}
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* MANAGEMENT INFORMATION */}

      <section className="flex items-start gap-4 border border-gray-200 bg-white p-6">

        <FileText className="mt-1 h-5 w-5 shrink-0 text-primary" />

        <div>

          <h3 className="font-semibold text-[#092E22]">
            Campaign Administration
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Campaign creation, editing, payment information,
            unpublished campaigns and confidential advertiser records
            are managed through the Supabase dashboard.
            Public database access does not expose these records.
          </p>

        </div>

      </section>

    </div>
  );
}