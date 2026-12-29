"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useState,
  useRef,
  useId,
  type FormEvent,
  type ReactNode,
} from "react";

import Link from "next/link";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  Plus,
  Pencil,
  Trash2,
  Play,
  Pause,
  Inbox,
  Search,
  X,
  Megaphone,
  ExternalLink,
  CheckCircle2,
  Clock,
  Loader2,
  ChevronRight,
  ChevronLeft,
  Link2,
  CalendarDays,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

// ======================================================
// TYPES
// ======================================================

type Enquiry = {
  id: string;
  full_name: string;
  company_name: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  advertising_type: string | null;
  preferred_placement: string | null;
  estimated_budget: string | number | null;
  campaign_duration: string | null;
  message: string | null;
  review_status: string;
};

type Campaign = {
  id: string;
  enquiry_id: string | null;

  title: string;
  advertiser_name: string;

  image_url: string | null;
  destination_url: string | null;
  alt_text: string | null;

  placement: string;
  format: string;
  status: string;
  is_active: boolean;

  starts_at: string | null;
  ends_at: string | null;

  priority: number | null;
  created_at: string | null;

  agreed_fee: string | number | null;
  fee_currency: string;
  payment_status: string;
  agreed_duration_days: number | null;
  commercial_notes: string | null;
};

type CampaignForm = {
  enquiry_id: string;

  title: string;
  advertiser_name: string;

  image_url: string;
  destination_url: string;
  alt_text: string;

  placement: string;
  format: string;

  priority: number;
  is_active: boolean;

  starts_at: string;
  ends_at: string;

  agreed_fee: string;
  fee_currency: string;
  payment_status: string;
  agreed_duration_days: string;
  commercial_notes: string;
};

// ======================================================
// CONNECTED PLACEMENTS
// ======================================================

const PLACEMENTS = [
  {
    value: "home_leaderboard",
    label: "Homepage — Banner",
    publicLabel: "Homepage Leaderboard",
    format: "leaderboard",
    description:
      "Horizontal homepage advertisement.",
  },
  {
    value: "home_in_content",
    label: "Homepage — In Content",
    publicLabel: "Homepage In-content",
    format: "responsive",
    description:
      "Between homepage content sections.",
  },
  {
    value: "news_leaderboard",
    label: "News — Banner",
    publicLabel: "News Leaderboard",
    format: "leaderboard",
    description:
      "Horizontal advertisement on the news directory.",
  },
  {
    value: "news_sidebar",
    label: "News — Sidebar",
    publicLabel: "News Sidebar",
    format: "rectangle",
    description:
      "News directory sidebar on desktop.",
  },
  {
    value: "article_in_content",
    label: "News Article — In Content",
    publicLabel: "In-article Advertisement",
    format: "in_article",
    description:
      "Below individual news article content.",
  },
  {
    value: "article_sidebar",
    label: "News Article — Sidebar",
    publicLabel: "Article Sidebar",
    format: "vertical",
    description:
      "Individual news article sidebar on desktop.",
  },
  {
    value: "opportunities_leaderboard",
    label: "Careers — Opportunities",
    publicLabel: "Opportunities Leaderboard",
    format: "leaderboard",
    description:
      "Careers directory and individual vacancy pages.",
  },
  {
    value: "business_sidebar",
    label: "Investment — Sidebar",
    publicLabel: "Business Directory Sidebar",
    format: "rectangle",
    description:
      "Investment overview and sector pages on desktop.",
  },
  {
    value: "events_leaderboard",
    label: "Events — Banner",
    publicLabel: "Events Leaderboard",
    format: "leaderboard",
    description:
      "Horizontal advertisement below the events calendar and on event detail pages.",
  },
  {
    value: "events_sidebar",
    label: "Events — Sidebar",
    publicLabel: "Events Sidebar",
    format: "rectangle",
    description:
      "Desktop sidebar advertising beside the events calendar and event information.",
  },
];

const FORMATS = [
  { value: "leaderboard", label: "Leaderboard" },
  { value: "rectangle", label: "Rectangle" },
  { value: "responsive", label: "Responsive" },
  { value: "vertical", label: "Vertical" },
  { value: "in_article", label: "In Article" },
];

const PAYMENT_OPTIONS = [
  {
    value: "unpaid",
    label: "Unpaid",
  },
  {
    value: "partial",
    label: "Partially Paid",
  },
  {
    value: "paid",
    label: "Fully Paid",
  },
  {
    value: "waived",
    label: "Complimentary / Fee Waived",
  },
];

const CURRENCIES = [
  "NGN",
  "USD",
  "GBP",
  "EUR",
];

const PAGE_SIZE = 10;

const EMPTY_FORM: CampaignForm = {
  enquiry_id: "",

  title: "",
  advertiser_name: "",

  image_url: "",
  destination_url: "",
  alt_text: "",

  placement: "home_leaderboard",
  format: "leaderboard",

  priority: 0,
  is_active: false,

  starts_at: "",
  ends_at: "",

  agreed_fee: "",
  fee_currency: "NGN",
  payment_status: "unpaid",
  agreed_duration_days: "",
  commercial_notes: "",
};

// ======================================================
// SHARED STYLES
// ======================================================

const inputClass =
  "w-full rounded-md border border-gray-300 bg-[#fdfbf6] px-4 py-3 text-sm text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 px-4 py-3 text-sm font-medium text-primary hover:bg-[#edf2ea] disabled:opacity-50";

// ======================================================
// HELPERS
// ======================================================

function getPlacement(value: string) {
  return PLACEMENTS.find(
    (item) => item.value === value
  );
}

function placementLabel(value: string) {
  return (
    getPlacement(value)?.label ||
    `${value.replaceAll("_", " ")} — Not connected`
  );
}

function validUrl(
  value: string,
  httpsOnly = false
) {
  try {
    const url = new URL(value);

    return (
      Boolean(url.hostname) &&
      !url.username &&
      !url.password &&
      (
        httpsOnly
          ? url.protocol === "https:"
          : ["http:", "https:"].includes(url.protocol)
      )
    );
  } catch {
    return false;
  }
}

function normalizeWebsite(value: string | null) {
  if (!value?.trim()) return "";

  const url = /^https?:\/\//i.test(value.trim())
    ? value.trim()
    : `https://${value.trim()}`;

  return validUrl(url) ? url : "";
}

function display(
  value: string | number | null | undefined
) {
  return (
    value === null ||
    value === undefined ||
    value === ""
  )
    ? "Not specified"
    : String(value);
}

function formatDate(value: string | null) {
  if (!value) return "Not specified";

  const date = new Date(value);

  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not specified";
}

function formatMoney(
  value: string | number | null,
  currency: string
) {
  if (value === null || value === "") {
    return "Not agreed";
  }

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: currency || "NGN",
    }).format(Number(value));
  } catch {
    return `${currency} ${value}`;
  }
}

function localDateTime(value: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return new Date(
    date.getTime() -
    date.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);
}

function databaseDate(value: string) {
  if (!value) return null;

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    throw new Error("Enter a valid date.");
  }

  return date.toISOString();
}

function calculateExpiry(
  start: string,
  duration: string
) {
  if (!start || !duration) return "";

  const days = Number(duration);

  if (
    !Number.isInteger(days) ||
    days < 1 ||
    days > 3650
  ) {
    return "";
  }

  const date = new Date(start);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  date.setDate(date.getDate() + days);

  return localDateTime(date.toISOString());
}

function parseRequestedDuration(
  value: string | null
) {
  if (!value) return "";

  const words: Record<string, number> = {
    a: 1,
    an: 1,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    fourteen: 14,
    thirty: 30,
  };

  const match = value
    .trim()
    .toLowerCase()
    .replace(/[-–—]/g, " ")
    .replace(/\s+/g, " ")
    .match(/^(\d+|[a-z]+)\s*(days?|weeks?)$/);

  if (!match) return "";

  const amount = /^\d+$/.test(match[1])
    ? Number(match[1])
    : words[match[1]];

  if (!amount) return "";

  const days = match[2].startsWith("week")
    ? amount * 7
    : amount;

  return (
    Number.isInteger(days) &&
    days > 0 &&
    days <= 3650
  )
    ? String(days)
    : "";
}

function parseRequestedBudget(
  value: string | number | null
) {
  const result = {
    amount: "",
    currency: "NGN",
  };

  if (value === null || value === "") {
    return result;
  }

  const match = String(value).trim().match(
    /^(₦|NGN|N|USD|\$|GBP|£|EUR|€)?\s*([0-9]+(?:,[0-9]{3})*(?:\.[0-9]{1,2})?)$/i
  );

  if (!match) return result;

  const currencyMap: Record<string, string> = {
    "₦": "NGN",
    NGN: "NGN",
    N: "NGN",
    "$": "USD",
    USD: "USD",
    "£": "GBP",
    GBP: "GBP",
    "€": "EUR",
    EUR: "EUR",
  };

  return {
    amount: match[2].replaceAll(",", ""),

    currency:
      currencyMap[
        (match[1] || "NGN").toUpperCase()
      ] || "NGN",
  };
}

// ======================================================
// CAMPAIGN STATUS
// ======================================================

function getStatus(campaign: Campaign) {
  const now = Date.now();

  if (
    campaign.ends_at &&
    new Date(campaign.ends_at).getTime() <= now
  ) {
    return "Expired";
  }

  if (
    !campaign.is_active ||
    campaign.status !== "active"
  ) {
    return "Paused";
  }

  if (!getPlacement(campaign.placement)) {
    return "Not connected";
  }

  if (
    campaign.starts_at &&
    new Date(campaign.starts_at).getTime() > now
  ) {
    return "Scheduled";
  }

  return "Active";
}

function statusClass(status: string) {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800";

    case "Scheduled":
      return "bg-blue-100 text-blue-800";

    case "Expired":
      return "bg-red-100 text-red-700";

    case "Not connected":
      return "bg-amber-100 text-amber-800";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

// ======================================================
// IMPORT AN ENQUIRY
// ======================================================

function formFromEnquiry(
  enquiry: Enquiry
): CampaignForm {
  const advertiser =
    enquiry.company_name ||
    enquiry.full_name;

  const duration =
    parseRequestedDuration(
      enquiry.campaign_duration
    );

  const budget =
    parseRequestedBudget(
      enquiry.estimated_budget
    );

  const start = duration
    ? localDateTime(new Date().toISOString())
    : "";

  const requested =
    enquiry.preferred_placement
      ?.trim()
      .toLowerCase() || "";

  // Match both database values and public form labels.

  const placement = PLACEMENTS.find(
    (item) =>
      item.value.toLowerCase() === requested ||
      item.label.toLowerCase() === requested ||
      item.publicLabel.toLowerCase() === requested
  );

  return {
    ...EMPTY_FORM,

    enquiry_id: enquiry.id,

    advertiser_name: advertiser,

    title: enquiry.advertising_type
      ? `${advertiser} — ${enquiry.advertising_type.replaceAll("_", " ")}`
      : `${advertiser} Advertising Campaign`,

    destination_url:
      normalizeWebsite(enquiry.website),

    placement: placement?.value || "",

    format:
      placement?.format || "leaderboard",

    agreed_fee: budget.amount,

    fee_currency: budget.currency,

    agreed_duration_days: duration,

    starts_at: start,

    ends_at: calculateExpiry(
      start,
      duration
    ),
  };
}

function formFromCampaign(
  campaign: Campaign
): CampaignForm {
  return {
    enquiry_id:
      campaign.enquiry_id || "",

    title:
      campaign.title || "",

    advertiser_name:
      campaign.advertiser_name || "",

    image_url:
      campaign.image_url || "",

    destination_url:
      campaign.destination_url || "",

    alt_text:
      campaign.alt_text || "",

    placement:
      campaign.placement,

    format:
      campaign.format || "leaderboard",

    priority:
      campaign.priority ?? 0,

    is_active:
      campaign.is_active &&
      campaign.status === "active",

    starts_at:
      localDateTime(campaign.starts_at),

    ends_at:
      localDateTime(campaign.ends_at),

    agreed_fee:
      campaign.agreed_fee === null
        ? ""
        : String(campaign.agreed_fee),

    fee_currency:
      campaign.fee_currency || "NGN",

    payment_status:
      campaign.payment_status || "unpaid",

    agreed_duration_days:
      campaign.agreed_duration_days
        ? String(campaign.agreed_duration_days)
        : "",

    commercial_notes:
      campaign.commercial_notes || "",
  };
}

// ======================================================
// REUSABLE MODAL
// ======================================================

function Modal({
  title,
  children,
  onClose,
  busy = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  busy?: boolean;
}) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const titleId =
    useId();

  useEffect(() => {
    const dialog =
      dialogRef.current;

    const previousOverflow =
      document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();

        if (!busy) onClose();
      }}
      onClick={(e) => {
        if (
          e.target === e.currentTarget &&
          !busy
        ) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[94vw] max-w-3xl overflow-y-auto overscroll-contain rounded-xl border border-gray-200 bg-[#fdfbf6] p-0 text-gray-900 shadow-2xl backdrop:bg-black/50"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gray-200 bg-[#fdfbf6] p-5 sm:px-7">
        <h2
          id={titleId}
          className="break-words font-serif text-xl text-primary-dark sm:text-2xl"
        >
          {title}
        </h2>

        <button
          type="button"
          disabled={busy}
          aria-label="Close popup"
          onClick={onClose}
          className="shrink-0 rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-primary disabled:opacity-50"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-5 sm:p-7">
        {children}
      </div>
    </dialog>
  );
}

// ======================================================
// REUSABLE FIELD
// ======================================================

function Field({
  label,
  children,
  help,
}: {
  label: string;
  children: ReactNode;
  help?: string;
}) {
  return (
    <label className="block space-y-2 text-sm font-medium text-gray-700">
      <span>{label}</span>

      {children}

      {help && (
        <span className="block text-xs font-normal text-gray-500">
          {help}
        </span>
      )}
    </label>
  );
}

function Information({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <div className="mt-1 break-words text-sm text-gray-800">
        {value}
      </div>
    </div>
  );
}

function LoadingCampaigns() {
  return (
    <div className="flex min-h-[250px] items-center justify-center gap-3 text-primary">
      <Loader2 className="h-5 w-5 animate-spin" />

      Loading advertising campaigns...
    </div>
  );
}

// ======================================================
// PAGE WRAPPER
// ======================================================

export default function AdminAdvertisingPage() {
  return (
    <Suspense fallback={<LoadingCampaigns />}>
      <AdvertisingManager />
    </Suspense>
  );
}

// ======================================================
// CAMPAIGN MANAGER
// ======================================================

function AdvertisingManager() {
  const router = useRouter();

  const searchParams =
    useSearchParams();

  const requestedEnquiry =
    searchParams.get("enquiry") || "";

  const createRequested =
    searchParams.get("create") === "1";

  const [supabase] =
    useState(() => createClient());

  const [campaigns, setCampaigns] =
    useState<Campaign[]>([]);

  const [enquiries, setEnquiries] =
    useState<Enquiry[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [authorized, setAuthorized] =
    useState(false);

  const [busy, setBusy] =
    useState<string | null>(null);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const [scope, setScope] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [editorOpen, setEditorOpen] =
    useState(false);

  const [editing, setEditing] =
    useState<Campaign | null>(null);

  const [form, setForm] =
    useState<CampaignForm>({
      ...EMPTY_FORM,
    });

  // ====================================================
  // LOAD EXISTING ADMIN DATA
  // ====================================================

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      setLoading(true);
      setAuthorized(false);
      setError("");
      setSuccess("");
      setSelectedId(null);
      setEditorOpen(false);
      setEditing(null);
      setScope("");
      setPage(1);

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          router.replace("/admin/login");
          return;
        }

        const {
          data: isAdmin,
          error: adminError,
        } = await supabase.rpc(
          "bdi_is_career_admin"
        );

        if (adminError || !isAdmin) {
          throw new Error(
            "Administrator access could not be verified."
          );
        }

        if (!mounted) return;

        setAuthorized(true);

        const [campaignResult, enquiryResult] =
          await Promise.all([
            supabase
              .from("advertising_campaigns")
              .select("*")
              .order("created_at", {
                ascending: false,
              }),

            supabase
              .from("advertising_enquiries")
              .select("*")
              .order("created_at", {
                ascending: false,
              }),
          ]);

        if (campaignResult.error) {
          throw new Error(
            campaignResult.error.message
          );
        }

        if (enquiryResult.error) {
          throw new Error(
            enquiryResult.error.message
          );
        }

        if (!mounted) return;

        const loadedCampaigns =
          (campaignResult.data || []) as Campaign[];

        const loadedEnquiries =
          (enquiryResult.data || []) as Enquiry[];

        setCampaigns(loadedCampaigns);
        setEnquiries(loadedEnquiries);

        if (requestedEnquiry) {
          const enquiry =
            loadedEnquiries.find(
              (item) =>
                item.id === requestedEnquiry
            );

          if (!enquiry) {
            setError(
              "The selected enquiry was not found."
            );
            return;
          }

          setScope(enquiry.id);

          if (createRequested) {
            if (
              enquiry.review_status !== "approved"
            ) {
              setError(
                "Approve this enquiry before creating a campaign."
              );
              return;
            }

            setForm(
              formFromEnquiry(enquiry)
            );

            setEditorOpen(true);
          }
        }
      } catch (err) {
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load campaigns."
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      mounted = false;
    };
  }, [
    supabase,
    router,
    requestedEnquiry,
    createRequested,
  ]);

  // ====================================================
  // DERIVED DATA
  // ====================================================

  const selectedCampaign =
    campaigns.find(
      (item) => item.id === selectedId
    );

  const approvedEnquiries =
    enquiries.filter(
      (item) =>
        item.review_status === "approved"
    );

  const linkedEnquiry =
    enquiries.find(
      (item) =>
        item.id === form.enquiry_id
    );

  const detailEnquiry =
    enquiries.find(
      (item) =>
        item.id === selectedCampaign?.enquiry_id
    );

  const scopedEnquiry =
    enquiries.find(
      (item) => item.id === scope
    );

  const currentPlacement =
    getPlacement(form.placement);

  const formatOptions = useMemo(() => {
    const options = [...FORMATS];

    campaigns.forEach((campaign) => {
      if (
        campaign.format &&
        !options.some(
          (item) =>
            item.value === campaign.format
        )
      ) {
        options.push({
          value: campaign.format,

          label:
            campaign.format.replaceAll("_", " "),
        });
      }
    });

    return options;
  }, [campaigns]);

  const stats = [
    {
      label: "Total campaigns",
      count: campaigns.length,
      icon: Megaphone,
    },
    {
      label: "Active",
      count: campaigns.filter(
        (item) => getStatus(item) === "Active"
      ).length,
      icon: CheckCircle2,
    },
    {
      label: "Scheduled",
      count: campaigns.filter(
        (item) =>
          getStatus(item) === "Scheduled"
      ).length,
      icon: Clock,
    },
    {
      label: "Approved enquiries",
      count: approvedEnquiries.length,
      icon: Inbox,
    },
  ];

  const filteredCampaigns = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return campaigns.filter((campaign) => {
      const matchesScope =
        !scope ||
        campaign.enquiry_id === scope;

      const matchesSearch = [
        campaign.title,
        campaign.advertiser_name,
        campaign.placement,
        placementLabel(campaign.placement),
        getPlacement(campaign.placement)?.publicLabel,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesStatus =
        filter === "all" ||
        getStatus(campaign).toLowerCase() === filter;

      return (
        matchesScope &&
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    campaigns,
    search,
    filter,
    scope,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredCampaigns.length / PAGE_SIZE
    )
  );

  const currentPage =
    Math.min(page, totalPages);

  const visibleCampaigns =
    filteredCampaigns.slice(
      (currentPage - 1) * PAGE_SIZE,
      currentPage * PAGE_SIZE
    );

  // ====================================================
  // FORM MANAGEMENT
  // ====================================================

  function updateField<
    K extends keyof CampaignForm
  >(
    key: K,
    value: CampaignForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function openNew(enquiry?: Enquiry) {
    setSelectedId(null);
    setEditing(null);
    setError("");
    setSuccess("");

    setForm(
      enquiry
        ? formFromEnquiry(enquiry)
        : { ...EMPTY_FORM }
    );

    setEditorOpen(true);
  }

  function openEdit(campaign: Campaign) {
    setSelectedId(null);
    setEditing(campaign);
    setError("");
    setSuccess("");

    setForm(
      formFromCampaign(campaign)
    );

    setEditorOpen(true);
  }

  function closeEditor() {
    if (busy) return;

    setEditorOpen(false);
    setEditing(null);
    setError("");
  }

  function selectEnquiry(id: string) {
    const enquiry =
      approvedEnquiries.find(
        (item) => item.id === id
      );

    if (!enquiry) {
      if (!editing) {
        setForm({ ...EMPTY_FORM });
      } else {
        updateField("enquiry_id", "");
      }

      return;
    }

    const imported =
      formFromEnquiry(enquiry);

    if (editing) {
      setForm((previous) => ({
        ...previous,

        enquiry_id: enquiry.id,

        advertiser_name:
          previous.advertiser_name ||
          imported.advertiser_name,

        destination_url:
          previous.destination_url ||
          imported.destination_url,

        title:
          previous.title ||
          imported.title,
      }));
    } else {
      setForm(imported);
    }
  }

  function changePlacement(
    placement: string
  ) {
    setForm((previous) => ({
      ...previous,

      placement,

      format:
        getPlacement(placement)?.format ||
        "leaderboard",
    }));
  }

  function changeDuration(
    duration: string
  ) {
    setForm((previous) => {
      const start = duration
        ? previous.starts_at ||
          localDateTime(
            new Date().toISOString()
          )
        : previous.starts_at;

      return {
        ...previous,

        agreed_duration_days: duration,

        starts_at: start,

        ends_at: duration
          ? calculateExpiry(start, duration)
          : previous.ends_at,
      };
    });
  }

  function changeStartDate(start: string) {
    setForm((previous) => ({
      ...previous,

      starts_at: start,

      ends_at:
        previous.agreed_duration_days
          ? calculateExpiry(
              start,
              previous.agreed_duration_days
            )
          : previous.ends_at,
    }));
  }

  function changeExpiryDate(end: string) {
    setForm((previous) => ({
      ...previous,

      ends_at: end,

      agreed_duration_days: "",
    }));
  }

  // ====================================================
  // SAVE CAMPAIGN
  // ====================================================

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (busy) return;

    setError("");
    setSuccess("");
    setBusy("save");

    try {
      if (
        !form.title.trim() ||
        !form.advertiser_name.trim()
      ) {
        throw new Error(
          "Enter the campaign title and advertiser name."
        );
      }

      if (!getPlacement(form.placement)) {
        throw new Error(
          "Select a connected advertising placement."
        );
      }

      if (
        !validUrl(
          form.image_url.trim(),
          true
        )
      ) {
        throw new Error(
          "Enter a valid HTTPS advertisement image URL."
        );
      }

      if (!validUrl(form.destination_url.trim())) {
        throw new Error(
          "Enter a valid destination website."
        );
      }

      if (
        form.enquiry_id &&
        form.enquiry_id !== editing?.enquiry_id &&
        !approvedEnquiries.some(
          (item) =>
            item.id === form.enquiry_id
        )
      ) {
        throw new Error(
          "The selected advertising enquiry must be approved."
        );
      }

      const fee =
        form.agreed_fee.trim() === ""
          ? null
          : Number(form.agreed_fee);

      if (
        fee !== null &&
        (
          !Number.isFinite(fee) ||
          fee < 0
        )
      ) {
        throw new Error(
          "Enter a valid advertising fee."
        );
      }

      let start = form.starts_at;
      let end = form.ends_at;

      const duration =
        form.agreed_duration_days === ""
          ? null
          : Number(form.agreed_duration_days);

      if (duration !== null) {
        if (
          !Number.isInteger(duration) ||
          duration < 1 ||
          duration > 3650
        ) {
          throw new Error(
            "Enter a valid campaign duration."
          );
        }

        start =
          start ||
          localDateTime(
            new Date().toISOString()
          );

        end = calculateExpiry(
          start,
          String(duration)
        );

        if (!end) {
          throw new Error(
            "The expiry date could not be calculated."
          );
        }
      }

      const startsAt =
        databaseDate(start);

      const endsAt =
        databaseDate(end);

      if (
        startsAt &&
        endsAt &&
        new Date(endsAt).getTime() <=
          new Date(startsAt).getTime()
      ) {
        throw new Error(
          "The expiry must be after the starting date."
        );
      }

      if (
        form.is_active &&
        endsAt &&
        new Date(endsAt).getTime() <= Date.now()
      ) {
        throw new Error(
          "An expired campaign cannot be activated."
        );
      }

      const payload = {
        enquiry_id:
          form.enquiry_id || null,

        title:
          form.title.trim(),

        advertiser_name:
          form.advertiser_name.trim(),

        image_url:
          form.image_url.trim(),

        destination_url:
          form.destination_url.trim(),

        alt_text:
          form.alt_text.trim() || form.title.trim(),

        placement:
          form.placement,

        format:
          form.format,

        priority: Math.max(
          0,
          Math.trunc(form.priority || 0)
        ),

        status: form.is_active
          ? "active"
          : editing?.status || "active",

        is_active:
          form.is_active,

        starts_at:
          startsAt,

        ends_at:
          endsAt,

        agreed_fee:
          fee,

        fee_currency:
          form.fee_currency,

        payment_status:
          form.payment_status,

        agreed_duration_days:
          duration,

        commercial_notes:
          form.commercial_notes.trim() || null,
      };

      const result = editing
        ? await supabase
            .from("advertising_campaigns")
            .update(payload)
            .eq("id", editing.id)
            .select("*")
            .single()
        : await supabase
            .from("advertising_campaigns")
            .insert(payload)
            .select("*")
            .single();

      if (result.error) {
        throw new Error(result.error.message);
      }

      const saved =
        result.data as Campaign;

      setCampaigns((previous) =>
        editing
          ? previous.map((item) =>
              item.id === saved.id
                ? saved
                : item
            )
          : [saved, ...previous]
      );

      setScope((previous) =>
        previous &&
        previous !== saved.enquiry_id
          ? saved.enquiry_id || ""
          : previous
      );

      setSuccess(
        editing
          ? "Campaign updated successfully."
          : "Advertising campaign created successfully."
      );

      setEditorOpen(false);
      setEditing(null);
      setForm({ ...EMPTY_FORM });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save campaign."
      );
    } finally {
      setBusy(null);
    }
  }

  // ====================================================
  // ACTIVATE OR PAUSE
  // ====================================================

  async function toggleCampaign(
    campaign: Campaign
  ) {
    if (busy) return;

    const enable = !(
      campaign.is_active &&
      campaign.status === "active"
    );

    setError("");
    setSuccess("");

    if (
      enable &&
      !getPlacement(campaign.placement)
    ) {
      setError(
        "Select a connected advertising placement before activation."
      );

      return;
    }

    if (
      enable &&
      campaign.ends_at &&
      new Date(campaign.ends_at).getTime() <= Date.now()
    ) {
      setError(
        "Update the expiry date before activating this campaign."
      );

      return;
    }

    if (
      enable &&
      (
        !validUrl(
          campaign.image_url || "",
          true
        ) ||
        !validUrl(
          campaign.destination_url || ""
        )
      )
    ) {
      setError(
        "A valid image and destination URL are required."
      );

      return;
    }

    setBusy(campaign.id);

    try {
      const {
        data,
        error: updateError,
      } = await supabase
        .from("advertising_campaigns")
        .update(
          enable
            ? {
                status: "active",
                is_active: true,
              }
            : {
                is_active: false,
              }
        )
        .eq("id", campaign.id)
        .select("*")
        .single();

      if (updateError) {
        throw new Error(
          updateError.message
        );
      }

      setCampaigns((previous) =>
        previous.map((item) =>
          item.id === campaign.id
            ? (data as Campaign)
            : item
        )
      );

      setSuccess(
        enable
          ? "Advertisement activated."
          : "Advertisement paused."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update campaign."
      );
    } finally {
      setBusy(null);
    }
  }

  // ====================================================
  // DELETE CAMPAIGN
  // ====================================================

  async function deleteCampaign(
    campaign: Campaign
  ) {
    if (busy) return;

    if (
      !window.confirm(
        `Delete "${campaign.title}"? The original advertising enquiry will remain available.`
      )
    ) {
      return;
    }

    setBusy(campaign.id);
    setError("");
    setSuccess("");

    try {
      const {
        error: deleteError,
      } = await supabase
        .from("advertising_campaigns")
        .delete()
        .eq("id", campaign.id)
        .select("id")
        .single();

      if (deleteError) {
        throw new Error(deleteError.message);
      }

      setCampaigns((previous) =>
        previous.filter(
          (item) => item.id !== campaign.id
        )
      );

      setSelectedId(null);

      if (editing?.id === campaign.id) {
        setEditorOpen(false);
        setEditing(null);
      }

      setSuccess(
        "Campaign deleted successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete campaign."
      );
    } finally {
      setBusy(null);
    }
  }

  // ====================================================
  // ACCESS STATES
  // ====================================================

  if (loading) {
    return <LoadingCampaigns />;
  }

  if (!authorized) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error || "Administrator access required."}

        <Link
          href="/admin/login"
          className="mt-4 block font-semibold text-primary"
        >
          Return to admin login
        </Link>
      </div>
    );
  }

  // ====================================================
  // MAIN ADMIN INTERFACE
  // ====================================================

  return (
    <div className="space-y-7 pb-10">
      {/* HEADING */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-primary-dark">
            Advertising Campaigns
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Manage advertising campaigns across BDI.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/advertising/enquiries"
            className={secondaryButton}
          >
            <Inbox className="h-4 w-4" />

            Enquiries
          </Link>

          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={() => openNew()}
            className={primaryButton}
          >
            <Plus className="h-4 w-4" />

            Create Campaign
          </button>
        </div>
      </div>

      {/* FEEDBACK */}

      {error &&
        !editorOpen &&
        !selectedCampaign && (
          <div
            role="alert"
            className="rounded-md bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

      {success && !selectedCampaign && (
        <div
          role="status"
          className="rounded-md bg-green-50 p-4 text-sm text-green-800"
        >
          {success}
        </div>
      )}

      {/* STATISTICS */}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-md border border-gray-200 bg-[#fdfbf6] p-4"
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-primary" />

                <p className="text-2xl font-semibold text-primary-dark">
                  {item.count}
                </p>
              </div>

              <p className="mt-2 text-xs text-gray-600">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* SELECTED ENQUIRY */}

      {scopedEnquiry && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-[#edf2ea] p-4">
          <p className="text-sm text-primary-dark">
            Campaigns for{" "}

            <strong>
              {scopedEnquiry.company_name ||
                scopedEnquiry.full_name}
            </strong>
          </p>

          <div className="flex gap-4">
            {scopedEnquiry.review_status === "approved" && (
              <button
                type="button"
                onClick={() =>
                  openNew(scopedEnquiry)
                }
                className="text-sm font-semibold text-primary"
              >
                Create Campaign
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setScope("");
                setPage(1);
              }}
              className="text-sm text-gray-600"
            >
              Show all
            </button>
          </div>
        </div>
      )}

      {/* COMPACT CAMPAIGN DIRECTORY */}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl text-primary-dark">
            Advertisements
          </h2>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                type="search"
                aria-label="Search campaigns"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search campaigns..."
                className={`${inputClass} pl-10`}
              />
            </div>

            <select
              aria-label="Filter campaign status"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
              className={`${inputClass} sm:w-44`}
            >
              <option value="all">
                All statuses
              </option>

              <option value="active">
                Active
              </option>

              <option value="scheduled">
                Scheduled
              </option>

              <option value="paused">
                Paused
              </option>

              <option value="expired">
                Expired
              </option>

              <option value="not connected">
                Not connected
              </option>
            </select>
          </div>
        </div>

        {visibleCampaigns.length > 0 ? (
          <div className="divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-[#fdfbf6]">
            {visibleCampaigns.map((campaign) => {
              const status =
                getStatus(campaign);

              return (
                <button
                  key={campaign.id}
                  type="button"
                  onClick={() => {
                    setError("");
                    setSuccess("");
                    setSelectedId(campaign.id);
                  }}
                  className="group flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-[#edf2ea] sm:gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Megaphone className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="break-words text-sm font-semibold text-primary-dark sm:text-base">
                      {campaign.title}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {campaign.advertiser_name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500 lg:hidden">
                      {placementLabel(campaign.placement)}
                    </p>
                  </div>

                  <div className="hidden w-48 shrink-0 text-sm text-gray-600 lg:block">
                    {placementLabel(campaign.placement)}
                  </div>

                  <span
                    className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold ${statusClass(status)}`}
                  >
                    {status}
                  </span>

                  <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-primary" />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-md border border-gray-200 bg-[#fdfbf6] p-10 text-center">
            <p className="font-serif text-xl text-primary-dark">
              No matching advertisements
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Create a campaign or change your filters.
            </p>
          </div>
        )}

        {/* PAGINATION */}

        {filteredCampaigns.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-gray-500">
              Showing{" "}
              {(currentPage - 1) * PAGE_SIZE + 1}
              {"–"}
              {Math.min(
                currentPage * PAGE_SIZE,
                filteredCampaigns.length
              )}
              {" of "}
              {filteredCampaigns.length}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setPage(currentPage - 1)
                }
                aria-label="Previous page"
                className="rounded-md border border-gray-300 p-2 text-primary disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <span className="text-xs text-gray-600">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setPage(currentPage + 1)
                }
                aria-label="Next page"
                className="rounded-md border border-gray-300 p-2 text-primary disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* CAMPAIGN DETAILS POPUP */}

      {selectedCampaign && !editorOpen && (
        <Modal
          title={selectedCampaign.title}
          busy={Boolean(busy)}
          onClose={() => {
            setSelectedId(null);
            setError("");
          }}
        >
          <div className="space-y-6">
            {error && (
              <div
                role="alert"
                className="rounded-md bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="rounded-md bg-green-50 p-3 text-sm text-green-800"
              >
                {success}
              </div>
            )}

            <div className="flex items-center justify-between gap-4">
              <p className="text-sm text-gray-600">
                {selectedCampaign.advertiser_name}
              </p>

              <span
                className={`rounded-md px-3 py-1 text-xs font-semibold ${statusClass(
                  getStatus(selectedCampaign)
                )}`}
              >
                {getStatus(selectedCampaign)}
              </span>
            </div>

            {/* IMAGE PREVIEW ONLY INSIDE POPUP */}

            {validUrl(
              selectedCampaign.image_url || "",
              true
            ) && (
              <div className="overflow-hidden rounded-md border border-gray-200 bg-[#edf0e9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCampaign.image_url!}
                  alt={
                    selectedCampaign.alt_text ||
                    selectedCampaign.title
                  }
                  className="mx-auto max-h-[220px] w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
              <Information
                label="Placement"
                value={placementLabel(
                  selectedCampaign.placement
                )}
              />

              <Information
                label="Format"
                value={
                  selectedCampaign.format.replaceAll(
                    "_",
                    " "
                  )
                }
              />

              <Information
                label="Priority"
                value={
                  selectedCampaign.priority ?? 0
                }
              />

              <Information
                label="Starts"
                value={
                  selectedCampaign.starts_at
                    ? formatDate(
                        selectedCampaign.starts_at
                      )
                    : "Immediately"
                }
              />

              <Information
                label="Expires"
                value={
                  selectedCampaign.ends_at
                    ? formatDate(
                        selectedCampaign.ends_at
                      )
                    : "No expiry"
                }
              />

              <Information
                label="Duration"
                value={
                  selectedCampaign.agreed_duration_days
                    ? `${selectedCampaign.agreed_duration_days} days`
                    : "Manual schedule"
                }
              />

              <Information
                label="Agreed fee"
                value={formatMoney(
                  selectedCampaign.agreed_fee,
                  selectedCampaign.fee_currency
                )}
              />

              <Information
                label="Payment status"
                value={
                  PAYMENT_OPTIONS.find(
                    (item) =>
                      item.value ===
                      selectedCampaign.payment_status
                  )?.label ||
                  selectedCampaign.payment_status
                }
              />
            </div>

            {validUrl(
              selectedCampaign.destination_url || ""
            ) && (
              <a
                href={selectedCampaign.destination_url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Visit destination website

                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {(
              selectedCampaign.placement ===
                "events_leaderboard" ||
              selectedCampaign.placement ===
                "events_sidebar"
            ) && (
              <Link
                href="/events"
                target="_blank"
                className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <CalendarDays className="h-4 w-4" />

                View events advertising page

                <ExternalLink className="h-4 w-4" />
              </Link>
            )}

            {detailEnquiry && (
              <div className="rounded-md bg-[#edf2ea] p-4">
                <p className="mb-3 flex items-center gap-2 font-semibold text-primary-dark">
                  <Link2 className="h-4 w-4" />

                  Linked advertising enquiry
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Information
                    label="Contact person"
                    value={detailEnquiry.full_name}
                  />

                  <Information
                    label="Email"
                    value={display(
                      detailEnquiry.email
                    )}
                  />

                  <Information
                    label="Phone"
                    value={display(
                      detailEnquiry.phone
                    )}
                  />

                  <Information
                    label="Requested placement"
                    value={display(
                      detailEnquiry.preferred_placement
                    )}
                  />
                </div>

                <Link
                  href="/admin/advertising/enquiries"
                  className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  View advertising enquiries
                </Link>
              </div>
            )}

            {selectedCampaign.commercial_notes && (
              <div>
                <h3 className="mb-2 font-semibold text-primary-dark">
                  Commercial notes
                </h3>

                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-600">
                  {selectedCampaign.commercial_notes}
                </p>
              </div>
            )}

            {!getPlacement(selectedCampaign.placement) && (
              <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-800">
                This placement is not connected to a
                public page. Edit the campaign to select
                a connected placement.
              </p>
            )}

            {/* POPUP ACTIONS */}

            <div className="flex flex-wrap gap-2 border-t border-gray-200 pt-5">
              <button
                type="button"
                disabled={Boolean(busy)}
                onClick={() =>
                  toggleCampaign(selectedCampaign)
                }
                className={primaryButton}
              >
                {selectedCampaign.is_active &&
                selectedCampaign.status === "active" ? (
                  <>
                    <Pause className="h-4 w-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Activate
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={Boolean(busy)}
                onClick={() =>
                  openEdit(selectedCampaign)
                }
                className={secondaryButton}
              >
                <Pencil className="h-4 w-4" />

                Edit
              </button>

              <button
                type="button"
                disabled={Boolean(busy)}
                onClick={() =>
                  deleteCampaign(selectedCampaign)
                }
                className="ml-auto inline-flex items-center gap-2 rounded-md border border-red-200 px-4 py-3 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />

                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* CREATE / EDIT CAMPAIGN POPUP */}

      {editorOpen && (
        <Modal
          title={
            editing
              ? "Edit Advertising Campaign"
              : "Create Advertising Campaign"
          }
          busy={Boolean(busy)}
          onClose={closeEditor}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {error && (
              <div
                role="alert"
                className="rounded-md bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <fieldset
              disabled={Boolean(busy)}
              className="space-y-6 disabled:opacity-70"
            >
              {/* ADVERTISING ENQUIRY */}

              <Field label="Advertising enquiry">
                <select
                  value={form.enquiry_id}
                  disabled={
                    Boolean(editing?.enquiry_id)
                  }
                  onChange={(e) =>
                    selectEnquiry(e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">
                    Create campaign manually
                  </option>

                  {enquiries
                    .filter(
                      (item) =>
                        item.review_status === "approved" ||
                        item.id === form.enquiry_id
                    )
                    .map((item) => (
                      <option
                        key={item.id}
                        value={item.id}
                      >
                        {item.company_name ||
                          item.full_name}
                      </option>
                    ))}
                </select>
              </Field>

              {linkedEnquiry && (
                <div className="space-y-4 rounded-md bg-[#edf2ea] p-4">
                  <h3 className="font-semibold text-primary-dark">
                    Original enquiry information
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      {
                        label: "Contact person",
                        value: linkedEnquiry.full_name,
                      },
                      {
                        label: "Email",
                        value: linkedEnquiry.email,
                      },
                      {
                        label: "Phone",
                        value: linkedEnquiry.phone,
                      },
                      {
                        label: "Website",
                        value: linkedEnquiry.website,
                      },
                      {
                        label: "Advertising type",
                        value:
                          linkedEnquiry.advertising_type,
                      },
                      {
                        label: "Requested placement",
                        value:
                          linkedEnquiry.preferred_placement,
                      },
                      {
                        label: "Estimated budget",
                        value:
                          linkedEnquiry.estimated_budget,
                      },
                      {
                        label: "Requested duration",
                        value:
                          linkedEnquiry.campaign_duration,
                      },
                    ].map((item) => (
                      <Information
                        key={item.label}
                        label={item.label}
                        value={display(item.value)}
                      />
                    ))}
                  </div>

                  {linkedEnquiry.message && (
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-600">
                      {linkedEnquiry.message}
                    </p>
                  )}
                </div>
              )}

              {/* EVENT LISTING PROMOTION GUIDANCE */}

              {linkedEnquiry?.advertising_type ===
                "custom_campaign" && (
                <div className="rounded-md border border-primary/15 bg-[#edf2ea] p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-primary-dark">
                    <CalendarDays className="h-4 w-4" />

                    Event promotion requests
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    If this enquiry is for a featured or
                    sponsored calendar listing rather than
                    a display advertisement, manage the
                    event&apos;s promotion directly from
                    Events Management.
                  </p>

                  <Link
                    href="/admin/events"
                    target="_blank"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                  >
                    Open Events Management

                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {/* CAMPAIGN DETAILS */}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Campaign title *">
                  <input
                    required
                    value={form.title}
                    onChange={(e) =>
                      updateField(
                        "title",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Advertiser name *">
                  <input
                    required
                    value={form.advertiser_name}
                    onChange={(e) =>
                      updateField(
                        "advertiser_name",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Destination website *">
                <input
                  type="url"
                  required
                  value={form.destination_url}
                  onChange={(e) =>
                    updateField(
                      "destination_url",
                      e.target.value
                    )
                  }
                  placeholder="https://example.com"
                  className={inputClass}
                />
              </Field>

              <Field
                label="Advertisement image URL *"
                help="Paste the direct HTTPS URL from your image hosting service."
              >
                <input
                  type="url"
                  required
                  value={form.image_url}
                  onChange={(e) =>
                    updateField(
                      "image_url",
                      e.target.value
                    )
                  }
                  className={inputClass}
                />
              </Field>

              <Field label="Image description">
                <input
                  value={form.alt_text}
                  onChange={(e) =>
                    updateField(
                      "alt_text",
                      e.target.value
                    )
                  }
                  className={inputClass}
                />
              </Field>

              {validUrl(form.image_url, true) && (
                <div className="rounded-md border border-gray-200 bg-[#edf0e9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image_url}
                    alt={
                      form.alt_text ||
                      "Advertisement preview"
                    }
                    className="mx-auto max-h-[180px] w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {/* PLACEMENTS */}

              <div className="grid gap-4 border-t border-gray-200 pt-5 sm:grid-cols-2">
                <Field
                  label="Advertising placement *"
                  help={currentPlacement?.description}
                >
                  <select
                    required
                    value={form.placement}
                    onChange={(e) =>
                      changePlacement(e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select placement
                    </option>

                    {form.placement &&
                      !getPlacement(form.placement) && (
                        <option
                          value={form.placement}
                          disabled
                        >
                          {placementLabel(form.placement)}
                        </option>
                      )}

                    {PLACEMENTS.map((item) => (
                      <option
                        key={item.value}
                        value={item.value}
                      >
                        {item.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Advertisement format"
                  help="Automatically selected based on placement."
                >
                  <select
                    value={form.format}
                    onChange={(e) =>
                      updateField(
                        "format",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  >
                    {formatOptions.map((item) => (
                      <option
                        key={item.value}
                        value={item.value}
                      >
                        {item.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Display priority">
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={form.priority}
                  onChange={(e) =>
                    updateField(
                      "priority",
                      Number(e.target.value)
                    )
                  }
                  className={inputClass}
                />
              </Field>

              {/* COMMERCIAL INFORMATION */}

              <h3 className="border-t border-gray-200 pt-5 font-serif text-xl text-primary-dark">
                Commercial Arrangements
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Agreed advertising fee">
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={form.agreed_fee}
                    onChange={(e) =>
                      updateField(
                        "agreed_fee",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Currency">
                  <select
                    value={form.fee_currency}
                    onChange={(e) =>
                      updateField(
                        "fee_currency",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  >
                    {CURRENCIES.map((currency) => (
                      <option
                        key={currency}
                        value={currency}
                      >
                        {currency}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field
                label="Payment status"
                help="Payment status is recorded manually."
              >
                <select
                  value={form.payment_status}
                  onChange={(e) =>
                    updateField(
                      "payment_status",
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  {PAYMENT_OPTIONS.map((item) => (
                    <option
                      key={item.value}
                      value={item.value}
                    >
                      {item.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Commercial notes">
                <textarea
                  rows={4}
                  value={form.commercial_notes}
                  onChange={(e) =>
                    updateField(
                      "commercial_notes",
                      e.target.value
                    )
                  }
                  className={`${inputClass} resize-y`}
                />
              </Field>

              {/* SCHEDULE */}

              <h3 className="border-t border-gray-200 pt-5 font-serif text-xl text-primary-dark">
                Campaign Schedule
              </h3>

              <Field
                label="Agreed duration (days)"
                help="Automatically calculates the expiry date."
              >
                <input
                  type="number"
                  min={1}
                  max={3650}
                  step={1}
                  value={form.agreed_duration_days}
                  onChange={(e) =>
                    changeDuration(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Starting date">
                  <input
                    type="datetime-local"
                    value={form.starts_at}
                    onChange={(e) =>
                      changeStartDate(e.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <Field
                  label="Expiry date"
                  help="Editing manually overrides automatic duration."
                >
                  <input
                    type="datetime-local"
                    value={form.ends_at}
                    onChange={(e) =>
                      changeExpiryDate(e.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
              </div>

              <p className="text-xs text-gray-500">
                Dates use your device&apos;s local timezone.
                Leave expiry empty to run until manually
                paused.
              </p>

              <label className="flex items-start gap-3 rounded-md bg-[#edf2ea] p-4">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    updateField(
                      "is_active",
                      e.target.checked
                    )
                  }
                  className="mt-1 h-5 w-5 shrink-0 accent-primary"
                />

                <div>
                  <p className="font-semibold text-primary-dark">
                    Activate Advertisement
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Eligible to display during the selected
                    schedule. Leave unchecked to save
                    without publishing.
                  </p>
                </div>
              </label>
            </fieldset>

            {/* SAVE ACTIONS */}

            <div className="flex flex-wrap gap-3 border-t border-gray-200 pt-5">
              <button
                type="submit"
                disabled={Boolean(busy)}
                className={primaryButton}
              >
                {busy === "save" && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}

                {busy === "save"
                  ? "Saving..."
                  : editing
                    ? "Update Campaign"
                    : "Create Campaign"}
              </button>

              <button
                type="button"
                disabled={Boolean(busy)}
                onClick={closeEditor}
                className={secondaryButton}
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}