"use client";

import {
  useEffect,
  useState,
  useMemo,
  useRef,
  useId,
  type ReactNode,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Inbox,
  Search,
  X,
  Mail,
  Phone,
  MessageCircle,
  Globe,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ChevronRight,
  ChevronLeft,
  Loader2,
  Megaphone,
  Trash2,
  Building2,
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
  internal_notes: string | null;
  reviewed_at: string | null;
  created_at: string | null;
};

type Campaign = {
  id: string;
  enquiry_id: string | null;
  title: string;
  placement: string;
  status: string;
  is_active: boolean;
  starts_at: string | null;
  ends_at: string | null;
};

type ReviewStatus =
  | "pending"
  | "contacted"
  | "approved"
  | "rejected";

const PAGE_SIZE = 10;

const PLACEMENT_LABELS: Record<string, string> = {
  home_leaderboard: "Homepage — Banner",
  home_in_content: "Homepage — In Content",
  news_leaderboard: "News — Banner",
  news_sidebar: "News — Sidebar",
  article_in_content: "News Article — In Content",
  article_sidebar: "News Article — Sidebar",
  opportunities_leaderboard: "Careers — Opportunities",
  business_sidebar: "Investment — Sidebar",
};

const inputClass =
  "w-full rounded-md border border-gray-300 bg-[#fdfbf6] px-4 py-3 text-sm text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 px-4 py-3 text-sm font-medium text-primary hover:bg-[#edf2ea] disabled:opacity-50";

// ======================================================
// HELPERS
// ======================================================

function display(
  value: string | number | null | undefined
) {
  return value === null ||
    value === undefined ||
    value === ""
    ? "Not specified"
    : String(value);
}

function placementLabel(
  value: string | null
) {
  if (!value) return "Not specified";

  return PLACEMENT_LABELS[value] || value;
}

function formatDate(value: string | null) {
  if (!value) return "Not available";

  const date = new Date(value);

  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not available";
}

function statusLabel(status: string) {
  if (!status) return "Pending";

  return (
    status.charAt(0).toUpperCase() +
    status.slice(1)
  );
}

function statusClass(status: string) {
  switch (status) {
    case "approved":
      return "bg-green-100 text-green-800";

    case "contacted":
      return "bg-blue-100 text-blue-800";

    case "rejected":
      return "bg-red-100 text-red-700";

    default:
      return "bg-amber-100 text-amber-800";
  }
}

function normalizeWebsite(
  value: string | null
) {
  if (!value?.trim()) return null;

  try {

    const input = value.trim();

    const url = new URL(
      /^https?:\/\//i.test(input)
        ? input
        : `https://${input}`
    );

    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.toString();

  } catch {

    return null;

  }
}

function getPhone(value: string | null) {
  if (!value) return "";

  const phone = value.trim().replace(
    /[^\d+]/g,
    ""
  );

  return /^\+?\d{7,15}$/.test(phone)
    ? phone
    : "";
}

function getWhatsAppNumber(
  phone: string
) {
  const digits = phone.replace(/\D/g, "");

  // Convert Nigerian local phone numbers.

  if (/^0\d{10}$/.test(digits)) {
    return `234${digits.slice(1)}`;
  }

  if (
    /^\d{7,15}$/.test(digits) &&
    !digits.startsWith("0")
  ) {
    return digits;
  }

  return "";
}

function campaignStatus(campaign: Campaign) {
  if (
    campaign.ends_at &&
    new Date(campaign.ends_at).getTime() <= Date.now()
  ) {
    return "Expired";
  }

  if (
    campaign.status !== "active" ||
    !campaign.is_active
  ) {
    return "Paused";
  }

  if (
    !PLACEMENT_LABELS[campaign.placement]
  ) {
    return "Not connected";
  }

  if (
    campaign.starts_at &&
    new Date(campaign.starts_at).getTime() > Date.now()
  ) {
    return "Scheduled";
  }

  return "Active";
}

// ======================================================
// REUSABLE INFORMATION FIELD
// ======================================================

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

// ======================================================
// ENQUIRY DETAILS POPUP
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
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();

  useEffect(() => {

    const dialog = dialogRef.current;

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
          onClick={onClose}
          aria-label="Close enquiry"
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
// ADVERTISING ENQUIRIES ADMIN
// ======================================================

export default function AdminAdvertisingEnquiriesPage() {
  const router = useRouter();

  const [supabase] = useState(
    () => createClient()
  );

  const [enquiries, setEnquiries] =
    useState<Enquiry[]>([]);

  const [campaigns, setCampaigns] =
    useState<Campaign[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [authorized, setAuthorized] =
    useState(false);

  const [busy, setBusy] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const [page, setPage] =
    useState(1);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [notes, setNotes] =
    useState("");

  // ====================================================
  // LOAD ADMIN DATA
  // ====================================================

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      setLoading(true);
      setError("");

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

        const [
          enquiryResult,
          campaignResult,
        ] = await Promise.all([

          supabase
            .from("advertising_enquiries")
            .select("*")
            .order("created_at", {
              ascending: false,
            }),

          supabase
            .from("advertising_campaigns")
            .select(
              "id, enquiry_id, title, placement, status, is_active, starts_at, ends_at"
            )
            .order("created_at", {
              ascending: false,
            }),

        ]);

        if (enquiryResult.error) {
          throw new Error(
            enquiryResult.error.message
          );
        }

        if (campaignResult.error) {
          throw new Error(
            campaignResult.error.message
          );
        }

        if (!mounted) return;

        setEnquiries(
          (enquiryResult.data || []) as Enquiry[]
        );

        setCampaigns(
          (campaignResult.data || []) as Campaign[]
        );

      } catch (err) {

        if (mounted) {

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load advertising enquiries."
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

  }, [supabase, router]);

  // ====================================================
  // SELECTED ENQUIRY
  // ====================================================

  const selectedEnquiry =
    enquiries.find(
      (item) => item.id === selectedId
    );

  const linkedCampaigns =
    campaigns.filter(
      (item) =>
        item.enquiry_id === selectedId
    );

  function openEnquiry(item: Enquiry) {
    setError("");
    setSuccess("");
    setNotes(item.internal_notes || "");
    setSelectedId(item.id);
  }

  function closeEnquiry() {
    if (busy) return;

    setSelectedId(null);
    setNotes("");
    setError("");
  }

  // ====================================================
  // UPDATE ENQUIRY STATUS OR NOTES
  // ====================================================

  async function updateEnquiry(
    reviewStatus?: ReviewStatus
  ) {
    if (!selectedEnquiry || busy) return;

    setBusy(true);
    setError("");
    setSuccess("");

    try {

      const payload: {
        internal_notes: string | null;
        review_status?: ReviewStatus;
        reviewed_at?: string;
      } = {
        internal_notes:
          notes.trim() || null,
      };

      if (reviewStatus) {

        payload.review_status =
          reviewStatus;

        payload.reviewed_at =
          new Date().toISOString();

      }

      const { data, error: updateError } =
        await supabase
          .from("advertising_enquiries")
          .update(payload)
          .eq("id", selectedEnquiry.id)
          .select("*")
          .single();

      if (updateError) {
        throw new Error(updateError.message);
      }

      const updated = data as Enquiry;

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === updated.id
            ? updated
            : item
        )
      );

      setNotes(updated.internal_notes || "");

      setSuccess(
        reviewStatus
          ? `Enquiry marked as ${reviewStatus}.`
          : "Internal notes saved."
      );

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to update enquiry."
      );

    } finally {

      setBusy(false);

    }
  }

  // ====================================================
  // DELETE ENQUIRY
  // ====================================================

  async function deleteEnquiry() {
    if (!selectedEnquiry || busy) return;

    const id = selectedEnquiry.id;

    if (
      !window.confirm(
        "Delete this advertising enquiry? Any linked campaigns will remain, but their connection to this enquiry will be removed."
      )
    ) {
      return;
    }

    setBusy(true);
    setError("");
    setSuccess("");

    try {

      const {
        error: deleteError,
      } = await supabase
        .from("advertising_enquiries")
        .delete()
        .eq("id", id)
        .select("id")
        .single();

      if (deleteError) {
        throw new Error(deleteError.message);
      }

      setEnquiries((previous) =>
        previous.filter(
          (item) => item.id !== id
        )
      );

      setCampaigns((previous) =>
        previous.map((campaign) =>
          campaign.enquiry_id === id
            ? {
                ...campaign,
                enquiry_id: null,
              }
            : campaign
        )
      );

      setSelectedId(null);
      setNotes("");

      setSuccess("Advertising enquiry deleted.");

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete enquiry."
      );

    } finally {

      setBusy(false);

    }
  }

  // ====================================================
  // STATISTICS AND FILTERING
  // ====================================================

  const stats = [
    {
      label: "Total enquiries",
      count: enquiries.length,
      icon: Inbox,
    },
    {
      label: "Pending",
      count: enquiries.filter(
        (item) =>
          item.review_status === "pending" ||
          !item.review_status
      ).length,
      icon: Clock,
    },
    {
      label: "Contacted",
      count: enquiries.filter(
        (item) =>
          item.review_status === "contacted"
      ).length,
      icon: MessageCircle,
    },
    {
      label: "Approved",
      count: enquiries.filter(
        (item) =>
          item.review_status === "approved"
      ).length,
      icon: CheckCircle2,
    },
  ];

  const filteredEnquiries = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    return enquiries.filter((item) => {

      const matchesSearch = [
        item.full_name,
        item.company_name,
        item.email,
        item.phone,
        item.advertising_type,
        item.preferred_placement,
        item.message,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);

      const itemStatus =
        item.review_status || "pending";

      const matchesStatus =
        filter === "all" ||
        itemStatus === filter;

      return (
        matchesSearch &&
        matchesStatus
      );

    });

  }, [enquiries, search, filter]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredEnquiries.length / PAGE_SIZE
    )
  );

  const currentPage = Math.min(
    page,
    totalPages
  );

  const visibleEnquiries =
    filteredEnquiries.slice(
      (currentPage - 1) * PAGE_SIZE,
      currentPage * PAGE_SIZE
    );

  const phone =
    getPhone(selectedEnquiry?.phone || null);

  const whatsappNumber =
    getWhatsAppNumber(phone);

  const website =
    normalizeWebsite(
      selectedEnquiry?.website || null
    );

  const email =
    selectedEnquiry?.email?.trim() || "";

  const validEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ====================================================
  // LOADING AND ACCESS
  // ====================================================

  if (loading) {

    return (
      <div className="flex min-h-[250px] items-center justify-center gap-3 text-primary">

        <Loader2 className="h-5 w-5 animate-spin" />

        Loading advertising enquiries...

      </div>
    );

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
  // MAIN PAGE
  // ====================================================

  return (
    <div className="space-y-7 pb-10">

      {/* ================================================
          PAGE HEADING
      ================================================ */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="font-serif text-3xl text-primary-dark">

            Advertising Enquiries

          </h1>

          <p className="mt-2 text-sm text-gray-600">

            Review advertising requests, sponsorships
            and commercial partnerships.

          </p>

        </div>

        <div className="flex flex-wrap gap-2">

          <Link
            href="/admin/advertising"
            className={primaryButton}
          >

            <Megaphone className="h-4 w-4" />

            Campaigns

          </Link>

          <Link
            href="/advertise"
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >

            View advertising page

            <ArrowUpRight className="h-4 w-4" />

          </Link>

        </div>

      </div>

      {/* FEEDBACK */}

      {error && !selectedEnquiry && (

        <div
          role="alert"
          className="rounded-md bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>

      )}

      {success && !selectedEnquiry && (

        <div
          role="status"
          className="rounded-md bg-green-50 p-4 text-sm text-green-800"
        >
          {success}
        </div>

      )}

      {/* ================================================
          SUMMARY STATISTICS
      ================================================ */}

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

      {/* ================================================
          SEARCH AND STATUS FILTERS
      ================================================ */}

      <section className="space-y-4">

        <div className="flex flex-col gap-3 sm:flex-row">

          <div className="relative flex-1">

            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              aria-label="Search enquiries"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search advertisers, companies or requests..."
              className={`${inputClass} pl-10`}
            />

          </div>

          <select
            aria-label="Filter enquiries"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
            className={`${inputClass} sm:w-48`}
          >

            <option value="all">
              All Enquiries
            </option>

            <option value="pending">
              Pending
            </option>

            <option value="contacted">
              Contacted
            </option>

            <option value="approved">
              Approved
            </option>

            <option value="rejected">
              Rejected
            </option>

          </select>

        </div>

        {/* ==============================================
            COMPACT ENQUIRY DIRECTORY
        ============================================== */}

        {visibleEnquiries.length > 0 ? (

          <div className="divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 bg-[#fdfbf6]">

            {visibleEnquiries.map((item) => {

              const status =
                item.review_status || "pending";

              const campaignCount =
                campaigns.filter(
                  (campaign) =>
                    campaign.enquiry_id === item.id
                ).length;

              return (

                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    openEnquiry(item)
                  }
                  className="group flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-[#edf2ea] sm:gap-4"
                >

                  {/* COMPANY INITIALS */}

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-semibold text-primary">

                    {(item.company_name ||
                      item.full_name ||
                      "BDI")
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join("")
                      .toUpperCase()}

                  </div>

                  {/* ENQUIRY SUMMARY */}

                  <div className="min-w-0 flex-1">

                    <p className="break-words text-sm font-semibold text-primary-dark sm:text-base">

                      {item.company_name ||
                        item.full_name}

                    </p>

                    <p className="mt-1 text-xs text-gray-500">

                      {item.advertising_type ||
                        "Advertising request"}

                      {" · "}

                      {formatDate(item.created_at)}

                    </p>

                    {campaignCount > 0 && (

                      <p className="mt-1 text-xs font-medium text-primary">

                        {campaignCount} linked{" "}

                        {campaignCount === 1
                          ? "campaign"
                          : "campaigns"}

                      </p>

                    )}

                  </div>

                  <div className="hidden w-40 shrink-0 break-words text-xs text-gray-600 lg:block">

                    {placementLabel(
                      item.preferred_placement
                    )}

                  </div>

                  <span
                    className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold ${statusClass(status)}`}
                  >

                    {statusLabel(status)}

                  </span>

                  <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-primary" />

                </button>

              );

            })}

          </div>

        ) : (

          <div className="rounded-md border border-gray-200 bg-[#fdfbf6] p-10 text-center">

            <Inbox className="mx-auto mb-3 h-7 w-7 text-primary" />

            <p className="font-serif text-xl text-primary-dark">

              No matching enquiries

            </p>

            <p className="mt-2 text-sm text-gray-500">

              New advertising enquiries will appear here.

            </p>

          </div>

        )}

        {/* PAGINATION */}

        {filteredEnquiries.length > 0 && (

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

            <p className="text-gray-500">

              Showing{" "}

              {(currentPage - 1) * PAGE_SIZE + 1}

              {"–"}

              {Math.min(
                currentPage * PAGE_SIZE,
                filteredEnquiries.length
              )}

              {" of "}

              {filteredEnquiries.length}

            </p>

            <div className="flex items-center gap-2">

              <button
                type="button"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={() =>
                  setPage(currentPage - 1)
                }
                className="rounded-md border border-gray-300 p-2 text-primary disabled:opacity-30"
              >

                <ChevronLeft className="h-4 w-4" />

              </button>

              <span className="text-xs text-gray-600">

                {currentPage} / {totalPages}

              </span>

              <button
                type="button"
                aria-label="Next page"
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setPage(currentPage + 1)
                }
                className="rounded-md border border-gray-300 p-2 text-primary disabled:opacity-30"
              >

                <ChevronRight className="h-4 w-4" />

              </button>

            </div>

          </div>

        )}

      </section>

      {/* ================================================
          COMPLETE ENQUIRY POPUP
      ================================================ */}

      {selectedEnquiry && (

        <Modal
          title={
            selectedEnquiry.company_name ||
            selectedEnquiry.full_name
          }
          onClose={closeEnquiry}
          busy={busy}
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

            {/* ENQUIRY STATUS */}

            <div className="flex flex-wrap items-center justify-between gap-3">

              <p className="text-sm text-gray-500">

                Submitted{" "}

                {formatDate(
                  selectedEnquiry.created_at
                )}

              </p>

              <span
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${statusClass(
                  selectedEnquiry.review_status
                )}`}
              >

                {statusLabel(
                  selectedEnquiry.review_status
                )}

              </span>

            </div>

            {/* ADVERTISER DETAILS */}

            <section className="space-y-4">

              <h3 className="flex items-center gap-2 font-semibold text-primary-dark">

                <Building2 className="h-5 w-5" />

                Advertiser Information

              </h3>

              <div className="grid gap-4 sm:grid-cols-2">

                <Information
                  label="Contact person"
                  value={selectedEnquiry.full_name}
                />

                <Information
                  label="Company"
                  value={display(
                    selectedEnquiry.company_name
                  )}
                />

                <Information
                  label="Email address"
                  value={display(selectedEnquiry.email)}
                />

                <Information
                  label="Phone number"
                  value={display(selectedEnquiry.phone)}
                />

                <Information
                  label="Website"
                  value={display(selectedEnquiry.website)}
                />

              </div>

              {/* CONTACT ACTIONS */}

              <div className="flex flex-wrap gap-2">

                {validEmail && (

                  <a
                    href={`mailto:${encodeURIComponent(
                      email
                    ).replace(/%40/g, "@")}?subject=${encodeURIComponent(
                      "BDI Advertising Enquiry"
                    )}`}
                    className={secondaryButton}
                  >

                    <Mail className="h-4 w-4" />

                    Email

                  </a>

                )}

                {phone && (

                  <a
                    href={`tel:${phone}`}
                    className={secondaryButton}
                  >

                    <Phone className="h-4 w-4" />

                    Call

                  </a>

                )}

                {whatsappNumber && (

                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryButton}
                  >

                    <MessageCircle className="h-4 w-4" />

                    WhatsApp

                  </a>

                )}

                {website && (

                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryButton}
                  >

                    <Globe className="h-4 w-4" />

                    Website

                  </a>

                )}

              </div>

            </section>

            {/* ==========================================
                ADVERTISING REQUEST
            ========================================== */}

            <section className="space-y-4 border-t border-gray-200 pt-5">

              <h3 className="font-semibold text-primary-dark">

                Advertising Request

              </h3>

              <div className="grid grid-cols-2 gap-4">

                <Information
                  label="Advertising type"
                  value={display(
                    selectedEnquiry.advertising_type
                  )}
                />

                <Information
                  label="Preferred placement"
                  value={placementLabel(
                    selectedEnquiry.preferred_placement
                  )}
                />

                <Information
                  label="Estimated budget"
                  value={display(
                    selectedEnquiry.estimated_budget
                  )}
                />

                <Information
                  label="Campaign duration"
                  value={display(
                    selectedEnquiry.campaign_duration
                  )}
                />

              </div>

              {selectedEnquiry.message && (

                <div className="rounded-md bg-[#edf2ea] p-4">

                  <p className="mb-2 text-sm font-semibold text-primary-dark">

                    Advertiser&apos;s message

                  </p>

                  <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-700">

                    {selectedEnquiry.message}

                  </p>

                </div>

              )}

            </section>

            {/* ==========================================
                INTERNAL NOTES
            ========================================== */}

            <section className="space-y-3 border-t border-gray-200 pt-5">

              <label
                htmlFor="enquiry-notes"
                className="block font-semibold text-primary-dark"
              >

                Internal Notes

              </label>

              <textarea
                id="enquiry-notes"
                rows={4}
                disabled={busy}
                value={notes}
                onChange={(e) =>
                  setNotes(e.target.value)
                }
                placeholder="Record discussions, commercial arrangements or follow-up information..."
                className={`${inputClass} resize-y`}
              />

              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  updateEnquiry()
                }
                className={secondaryButton}
              >

                Save Notes

              </button>

              {selectedEnquiry.reviewed_at && (

                <p className="text-xs text-gray-500">

                  Last reviewed:{" "}

                  {formatDate(
                    selectedEnquiry.reviewed_at
                  )}

                </p>

              )}

            </section>

            {/* ==========================================
                REVIEW ACTIONS
            ========================================== */}

            <section className="space-y-3 border-t border-gray-200 pt-5">

              <h3 className="font-semibold text-primary-dark">

                Review Enquiry

              </h3>

              <div className="flex flex-wrap gap-2">

                {selectedEnquiry.review_status !== "approved" && (

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      updateEnquiry("approved")
                    }
                    className={primaryButton}
                  >

                    <CheckCircle2 className="h-4 w-4" />

                    Approve

                  </button>

                )}

                {selectedEnquiry.review_status !== "contacted" && (

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      updateEnquiry("contacted")
                    }
                    className={secondaryButton}
                  >

                    Mark Contacted

                  </button>

                )}

                {selectedEnquiry.review_status !== "pending" && (

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      updateEnquiry("pending")
                    }
                    className={secondaryButton}
                  >

                    Reopen

                  </button>

                )}

                {selectedEnquiry.review_status !== "rejected" && (

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      updateEnquiry("rejected")
                    }
                    className="inline-flex items-center gap-2 rounded-md border border-red-200 px-4 py-3 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >

                    Reject

                  </button>

                )}

              </div>

            </section>

            {/* ==========================================
                ASSOCIATED CAMPAIGNS
            ========================================== */}

            <section className="space-y-4 border-t border-gray-200 pt-5">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <h3 className="font-semibold text-primary-dark">

                  Advertising Campaigns

                </h3>

                {selectedEnquiry.review_status === "approved" && (

                  <Link
                    href={`/admin/advertising?enquiry=${encodeURIComponent(
                      selectedEnquiry.id
                    )}&create=1`}
                    className={primaryButton}
                  >

                    <Megaphone className="h-4 w-4" />

                    Create Campaign

                  </Link>

                )}

              </div>

              {selectedEnquiry.review_status !== "approved" && (

                <p className="text-xs text-gray-500">

                  Approve the enquiry before creating a new campaign.

                </p>

              )}

              {linkedCampaigns.length > 0 ? (

                <div className="divide-y divide-gray-200 rounded-md border border-gray-200">

                  {linkedCampaigns.map(
                    (campaign) => (

                      <div
                        key={campaign.id}
                        className="flex items-center justify-between gap-3 p-4"
                      >

                        <div className="min-w-0">

                          <p className="break-words text-sm font-medium text-primary-dark">

                            {campaign.title}

                          </p>

                          <p className="mt-1 text-xs text-gray-500">

                            {placementLabel(
                              campaign.placement
                            )}

                          </p>

                        </div>

                        <span className="shrink-0 rounded-md bg-[#edf2ea] px-2.5 py-1 text-xs font-semibold text-primary">

                          {campaignStatus(campaign)}

                        </span>

                      </div>

                    )
                  )}

                </div>

              ) : (

                <p className="text-sm text-gray-500">

                  No advertising campaigns have been created
                  from this enquiry.

                </p>

              )}

              {linkedCampaigns.length > 0 && (

                <Link
                  href={`/admin/advertising?enquiry=${encodeURIComponent(
                    selectedEnquiry.id
                  )}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >

                  View associated campaigns

                  <ArrowUpRight className="h-4 w-4" />

                </Link>

              )}

            </section>

            {/* ==========================================
                FOOTER ACTIONS
            ========================================== */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-5">

              <button
                type="button"
                disabled={busy}
                onClick={deleteEnquiry}
                className="inline-flex items-center gap-2 rounded-md border border-red-200 px-4 py-3 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
              >

                <Trash2 className="h-4 w-4" />

                Delete enquiry

              </button>

              <button
                type="button"
                disabled={busy}
                onClick={closeEnquiry}
                className={secondaryButton}
              >

                Close

              </button>

            </div>

          </div>

        </Modal>

      )}

    </div>
  );
}