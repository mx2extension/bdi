"use client";

import {
  useState,
  useEffect,
  useCallback,
  type FormEvent,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Building2,
  CheckCircle2,
  Clock,
  Copy,
  KeyRound,
  RefreshCw,
  Search,
  XCircle,
  ArrowUpRight,
  Loader2,
  Trash2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

// ======================================================
// TYPES
// ======================================================

type SubmissionJob = {
  title?: string;
  employer_name?: string;
  employer_website?: string;
  department?: string;
  description?: string;
  requirements?: string[];
  location?: string;
  type?: string;
  workplace_type?: string;
  application_email?: string;
  application_phone?: string;
  application_url?: string;
  application_instructions?: string;
  application_deadline?: string | null;
};

type Submission = {
  id: string;
  reference: string;

  employer_name: string;
  title: string;

  contact_name: string;
  contact_email: string;
  contact_phone: string;

  status: string;
  pending_action: string | null;
  request_version: number;

  closed_at: string | null;
  created_at: string | null;
  reviewed_at: string | null;

  rejection_reason: string | null;
  published_career_id: string | null;
  is_live: boolean;

  job: SubmissionJob;
};

type ReviewResult = {
  ok: boolean;
  records?: Submission[];
  pending_count?: number;
  management_code?: string;
  message?: string;
};

type RecoveryResult = {
  reference: string;
  management_code: string;
};

// ======================================================
// GLOBAL COMPONENT STYLES
// ======================================================

const inputClass =
  "w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-colors focus:border-primary";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50";

// ======================================================
// HELPERS
// ======================================================

function getError(err: unknown) {
  if (
    typeof err === "object" &&
    err !== null &&
    "message" in err
  ) {
    return String(err.message);
  }

  return "Unable to complete this operation.";
}

function formatDate(value?: string | null) {
  if (!value) return "Not specified";

  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatus(record: Submission) {
  if (record.pending_action === "submit") {
    return "Awaiting Approval";
  }

  if (record.pending_action === "update") {
    return "Update Requested";
  }

  if (record.pending_action === "reopen") {
    return "Republication Requested";
  }

  if (record.closed_at) {
    return "Closed";
  }

  if (record.is_live) {
    return "Published";
  }

  if (record.status === "rejected") {
    return "Rejected";
  }

  return "Not Published";
}

function getStatusClass(record: Submission) {
  if (record.pending_action) {
    return "bg-amber-50 text-amber-800";
  }

  if (
    record.closed_at ||
    record.status === "rejected"
  ) {
    return "bg-red-50 text-red-700";
  }

  if (record.is_live) {
    return "bg-green-50 text-green-700";
  }

  return "bg-gray-100 text-gray-600";
}

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function EmployerSubmissions() {
  const router = useRouter();

  const [supabase] = useState(() => createClient());

  const [records, setRecords] = useState<
    Submission[]
  >([]);

  const [pendingCount, setPendingCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [reasons, setReasons] = useState<
    Record<string, string>
  >({});

  const [recovery, setRecovery] =
    useState<RecoveryResult | null>(null);

  // ====================================================
  // DATABASE REQUEST FUNCTION
  // ====================================================

  const request = useCallback(
    async (
      action: string,
      reference: string | null = null,
      version: number | null = null,
      reason: string | null = null,
      query = ""
    ): Promise<ReviewResult> => {
      const { data, error } = await supabase.rpc(
        "bdi_staff_career_review",
        {
          p_action: action,
          p_reference: reference,
          p_version: version,
          p_reason: reason,
          p_search: query,
        }
      );

      if (error) throw error;

      if (!data?.ok) {
        throw new Error(
          data?.message ||
            "Unable to complete the request."
        );
      }

      return data as ReviewResult;
    },
    [supabase]
  );

  // ====================================================
  // LOAD EMPLOYER SUBMISSIONS
  // ====================================================

  const loadSubmissions = useCallback(
    async (query = "") => {
      setLoading(true);
      setError("");

      try {
        const data = await request(
          "list",
          null,
          null,
          null,
          query
        );

        setRecords(data.records || []);
        setPendingCount(data.pending_count || 0);
      } catch (err) {
        setError(getError(err));
        setRecords([]);
        setPendingCount(0);
        setRecovery(null);
      } finally {
        setLoading(false);
      }
    },
    [request]
  );

  useEffect(() => {
    void loadSubmissions();
  }, [loadSubmissions]);

  // ====================================================
  // SEARCH
  // ====================================================

  function handleSearch(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setNotice("");
    void loadSubmissions(search);
  }

  // ====================================================
  // APPROVE OR REJECT SUBMISSION
  // ====================================================

  async function reviewSubmission(
    submission: Submission,
    decision: "approve" | "reject"
  ) {
    setProcessing(true);
    setError("");
    setNotice("");

    try {
      const result = await request(
        decision,
        submission.reference,
        submission.request_version,
        reasons[submission.reference] || null
      );

      setNotice(
        result.message ||
          "Review completed successfully."
      );

      const updated = await request(
        "list",
        null,
        null,
        null,
        search
      );

      setRecords(updated.records || []);

      setPendingCount(
        updated.pending_count || 0
      );

      router.refresh();
    } catch (err) {
      setError(getError(err));
    } finally {
      setProcessing(false);
    }
  }

  // ====================================================
  // CLOSE OR PERMANENTLY DELETE EXTERNAL VACANCY
  // ====================================================

  async function removeEmployerJob(
    submission: Submission,
    action: "close" | "delete"
  ) {
    const confirmed = window.confirm(
      action === "delete"
        ? [
            "Permanently delete this vacancy?",
            "",
            "This will remove the public listing, employer submission record and its management credentials.",
            "",
            "This action cannot be undone.",
          ].join("\n")
        : "Close this vacancy and immediately remove it from the public website?"
    );

    if (!confirmed) return;

    setProcessing(true);
    setError("");
    setNotice("");
    setRecovery(null);

    try {
      const { data, error } = await supabase.rpc(
        "bdi_admin_remove_employer_job",
        {
          p_reference: submission.reference,
          p_request_version:
            submission.request_version,
          p_action: action,
        }
      );

      if (error) throw error;

      if (!data?.ok) {
        throw new Error(
          data?.message ||
            "Unable to remove this vacancy."
        );
      }

      setNotice(
        data.message ||
          "Vacancy updated successfully."
      );

      const updated = await request(
        "list",
        null,
        null,
        null,
        search
      );

      setRecords(updated.records || []);

      setPendingCount(
        updated.pending_count || 0
      );

      router.refresh();
    } catch (err) {
      setError(getError(err));
    } finally {
      setProcessing(false);
    }
  }

  // ====================================================
  // EMPLOYER MANAGEMENT CODE RECOVERY
  // ====================================================

  async function recoverCode(
    submission: Submission
  ) {
    const confirmed = window.confirm(
      [
        "Have you verified that this employer owns the vacancy?",
        "",
        "Generating a replacement code will immediately invalidate the original management code.",
      ].join("\n")
    );

    if (!confirmed) return;

    setProcessing(true);
    setError("");
    setNotice("");
    setRecovery(null);

    try {
      const result = await request(
        "recover",
        submission.reference,
        null,
        "ownership-confirmed"
      );

      if (!result.management_code) {
        throw new Error(
          "Unable to generate the replacement code."
        );
      }

      setRecovery({
        reference: submission.reference,
        management_code: result.management_code,
      });

      setNotice(
        "Replacement management code generated successfully."
      );

      window.scrollTo({
        top: document.getElementById(
          "employer-submissions"
        )?.offsetTop || 0,
        behavior: "smooth",
      });
    } catch (err) {
      setError(getError(err));
    } finally {
      setProcessing(false);
    }
  }

  // ====================================================
  // COPY MANAGEMENT CODE
  // ====================================================

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);

      setNotice("Code copied successfully.");
    } catch {
      setError(
        "Please select and copy the code manually."
      );
    }
  }

  // ====================================================
  // FILTER EMPLOYER SUBMISSIONS
  // ====================================================

  const filtered = records.filter((record) => {
    switch (filter) {
      case "pending":
        return Boolean(record.pending_action);

      case "published":
        return record.is_live;

      case "closed":
        return Boolean(record.closed_at);

      case "rejected":
        return (
          record.status === "rejected" ||
          Boolean(record.rejection_reason)
        );

      default:
        return true;
    }
  });

  const busy = loading || processing;

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <section
      id="employer-submissions"
      className="scroll-mt-28 space-y-5"
    >

      {/* =========================================
          SECTION HEADER
      ========================================= */}

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div>
          <h2 className="font-serif text-2xl text-primary-dark">
            Employer Submissions
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Review submitted vacancies, approve updates
            and manage external employer opportunities.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={() =>
            void loadSubmissions(search)
          }
          className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-[#fdfbf6] px-4 py-3 text-sm text-primary transition-colors hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              loading ? "animate-spin" : ""
            }`}
          />

          Refresh
        </button>

      </div>

      {/* =========================================
          ERROR AND SUCCESS MESSAGES
      ========================================= */}

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-700"
        >
          {error}

          {error
            .toLowerCase()
            .includes("administrator") && (
              <Link
                href="/admin/login"
                className="mt-2 block font-semibold underline"
              >
                Return to existing admin login
              </Link>
            )}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {notice}
        </div>
      )}

      {/* =========================================
          OVERVIEW STATISTICS
      ========================================= */}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {[
          {
            label: "Pending Reviews",
            count: pendingCount,
            icon: Clock,
            color: "text-amber-700",
          },
          {
            label: "Published",
            count: records.filter(
              (item) => item.is_live
            ).length,
            icon: CheckCircle2,
            color: "text-primary",
          },
          {
            label: "Closed",
            count: records.filter(
              (item) => item.closed_at
            ).length,
            icon: XCircle,
            color: "text-gray-500",
          },
          {
            label: "Loaded Records",
            count: records.length,
            icon: Building2,
            color: "text-primary",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-5"
            >
              <Icon
                className={`mb-4 h-5 w-5 ${item.color}`}
              />

              <p className="text-3xl font-semibold text-primary-dark">
                {item.count}
              </p>

              <p className="mt-2 text-xs text-gray-500">
                {item.label}
              </p>
            </div>
          );
        })}

      </div>

      {/* =========================================
          SEARCH AND FILTERS
      ========================================= */}

      <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-4">

        <form
          onSubmit={handleSearch}
          className="flex flex-col gap-3 lg:flex-row"
        >

          <div className="relative flex-1">

            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              aria-label="Search employer submissions"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search employer, vacancy, reference or contact details"
              className={`${inputClass} pl-10`}
            />

          </div>

          <select
            aria-label="Filter submissions"
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
            className="rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary"
          >
            <option value="all">
              All Records
            </option>

            <option value="pending">
              Pending Reviews
            </option>

            <option value="published">
              Published
            </option>

            <option value="closed">
              Closed
            </option>

            <option value="rejected">
              Rejected
            </option>
          </select>

          <button
            type="submit"
            disabled={busy}
            className={primaryButton}
          >
            Search
          </button>

        </form>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

          <p className="text-xs text-gray-500">
            Showing {filtered.length} of{" "}
            {records.length} loaded records.
            Up to 100 matching records.
          </p>

          {(search || filter !== "all") && (
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setSearch("");
                setFilter("all");
                void loadSubmissions("");
              }}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Clear Filters
            </button>
          )}

        </div>
      </div>

      {/* =========================================
          GENERATED REPLACEMENT MANAGEMENT CODE
      ========================================= */}

      {recovery && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-5 sm:p-6">

          <div className="mb-3 flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-primary" />

            <h3 className="font-serif text-xl text-primary-dark">
              Replacement Management Code
            </h3>
          </div>

          <p className="text-sm text-gray-600">
            Vacancy reference: {recovery.reference}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-md border border-green-200 bg-white p-4">

            <code className="min-w-0 select-all break-all font-mono text-sm font-semibold text-primary-dark">
              {recovery.management_code}
            </code>

            <button
              type="button"
              onClick={() =>
                void copyCode(
                  recovery.management_code
                )
              }
              className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm text-primary"
            >
              <Copy className="h-4 w-4" />

              Copy Code
            </button>

          </div>

          <p className="mt-4 text-xs leading-relaxed text-gray-600">
            The old management code has been invalidated.
            Share this replacement privately with the
            verified employer before dismissing it.
          </p>

          <button
            type="button"
            onClick={() => setRecovery(null)}
            className="mt-4 text-sm font-semibold text-primary hover:underline"
          >
            Dismiss
          </button>

        </div>
      )}

      {/* =========================================
          LOADING STATE
      ========================================= */}

      {loading ? (
        <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-12 text-center">

          <Loader2 className="mx-auto mb-4 h-7 w-7 animate-spin text-primary" />

          <p className="text-sm text-gray-500">
            Loading employer submissions...
          </p>

        </div>

      ) : filtered.length > 0 ? (

        /* =========================================
           EMPLOYER SUBMISSION CARDS
        ========================================= */

        <div className="space-y-5">

          {filtered.map((submission) => {
            const job = submission.job || {};

            return (
              <article
                key={submission.id}
                className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-7"
              >

                {/* VACANCY HEADER */}

                <div className="flex flex-wrap items-start justify-between gap-4">

                  <div>
                    <p className="text-xs text-gray-500">
                      {submission.reference}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl leading-snug text-primary-dark">
                      {job.title ||
                        submission.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      {job.employer_name ||
                        submission.employer_name}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Submitted{" "}
                      {formatDate(
                        submission.created_at
                      )}
                    </p>
                  </div>

                  <span
                    className={`rounded-md px-3 py-2 text-xs font-medium ${getStatusClass(
                      submission
                    )}`}
                  >
                    {getStatus(submission)}
                  </span>

                </div>

                {/* PENDING UPDATE INFORMATION */}

                {submission.pending_action === "update" &&
                  submission.is_live && (
                    <div className="mt-4 rounded-md bg-[#eeeee5] p-3 text-xs leading-relaxed text-gray-700">
                      The existing approved vacancy remains
                      published until the requested changes
                      are approved.
                    </div>
                  )}

                {/* JOB AND EMPLOYER DETAILS */}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">

                  <div className="space-y-3 text-sm text-gray-600">

                    <p>
                      <strong className="text-gray-800">
                        Location:
                      </strong>{" "}
                      {job.location ||
                        "Not specified"}
                    </p>

                    <p>
                      <strong className="text-gray-800">
                        Employment:
                      </strong>{" "}
                      {job.type ||
                        "Not specified"}
                    </p>

                    <p>
                      <strong className="text-gray-800">
                        Workplace:
                      </strong>{" "}
                      {job.workplace_type ||
                        "Not specified"}
                    </p>

                    <p>
                      <strong className="text-gray-800">
                        Deadline:
                      </strong>{" "}
                      {formatDate(
                        job.application_deadline
                      )}
                    </p>

                  </div>

                  {/* PRIVATE CONTACT INFORMATION */}

                  <div className="rounded-md bg-[#eeeee5] p-4">

                    <h4 className="mb-3 text-sm font-semibold text-primary-dark">
                      Employer Contact
                    </h4>

                    <div className="space-y-2 break-words text-sm text-gray-600">

                      <p>
                        {submission.contact_name}
                      </p>

                      <p>
                        {submission.contact_email}
                      </p>

                      <p>
                        {submission.contact_phone}
                      </p>

                    </div>

                    <p className="mt-3 text-xs text-gray-500">
                      Private verification information.
                    </p>

                  </div>

                </div>

                {/* EXPANDABLE VACANCY INFORMATION */}

                <details className="mt-5 rounded-md border border-gray-200 p-4">

                  <summary className="cursor-pointer text-sm font-semibold text-primary">
                    View Full Vacancy Information
                  </summary>

                  <div className="mt-5 space-y-5 text-sm text-gray-600">

                    <div>

                      <h4 className="mb-3 font-semibold text-gray-800">
                        Job Description
                      </h4>

                      <p className="whitespace-pre-wrap break-words leading-relaxed">
                        {job.description ||
                          "Not provided"}
                      </p>

                    </div>

                    {job.requirements?.length ? (
                      <div>

                        <h4 className="mb-3 font-semibold text-gray-800">
                          Requirements
                        </h4>

                        <ul className="list-disc space-y-2 pl-5">

                          {job.requirements.map(
                            (requirement, index) => (
                              <li key={index}>
                                {requirement}
                              </li>
                            )
                          )}

                        </ul>

                      </div>
                    ) : null}

                    <div className="space-y-2 break-words">

                      <h4 className="font-semibold text-gray-800">
                        Application Information
                      </h4>

                      <p>
                        Email:{" "}
                        {job.application_email ||
                          "Not provided"}
                      </p>

                      <p>
                        Phone:{" "}
                        {job.application_phone ||
                          "Not provided"}
                      </p>

                      <p>
                        Application website:{" "}
                        {job.application_url ||
                          "Not provided"}
                      </p>

                      <p>
                        Employer website:{" "}
                        {job.employer_website ||
                          "Not provided"}
                      </p>

                      {job.application_instructions && (
                        <p className="whitespace-pre-wrap leading-relaxed">
                          {job.application_instructions}
                        </p>
                      )}

                    </div>

                  </div>

                </details>

                {/* PREVIOUS REVIEW FEEDBACK */}

                {submission.rejection_reason && (
                  <div className="mt-5 rounded-md bg-red-50 p-4 text-sm text-red-700">

                    Previous review feedback:{" "}
                    {submission.rejection_reason}

                  </div>
                )}

                {/* =================================
                    APPROVE OR REJECT REQUESTS
                ================================= */}

                {submission.pending_action && (
                  <div className="mt-6 space-y-4">

                    <label className="block">

                      <span className="mb-2 block text-sm font-medium text-gray-700">
                        Feedback to Employer
                      </span>

                      <textarea
                        rows={3}
                        maxLength={2000}
                        value={
                          reasons[
                            submission.reference
                          ] || ""
                        }
                        onChange={(e) =>
                          setReasons((prev) => ({
                            ...prev,
                            [submission.reference]:
                              e.target.value,
                          }))
                        }
                        placeholder="Optional feedback when rejecting the request."
                        className={inputClass}
                      />

                    </label>

                    <div className="flex flex-wrap gap-3">

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void reviewSubmission(
                            submission,
                            "approve"
                          )
                        }
                        className={primaryButton}
                      >
                        <CheckCircle2 className="h-4 w-4" />

                        {submission.pending_action ===
                        "update"
                          ? "Approve Update"
                          : submission.pending_action ===
                            "reopen"
                            ? "Approve Republication"
                            : "Approve & Publish"}
                      </button>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void reviewSubmission(
                            submission,
                            "reject"
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-md border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                      >
                        <XCircle className="h-4 w-4" />

                        Reject Request
                      </button>

                    </div>

                  </div>
                )}

                {/* =================================
                    ADMIN MANAGEMENT CONTROLS
                ================================= */}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-5">

                  <div className="flex flex-wrap items-center gap-2">

                    {/* RECOVER MANAGEMENT CODE */}

                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void recoverCode(
                          submission
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-gray-100 disabled:opacity-50"
                    >
                      <KeyRound className="h-4 w-4" />

                      Recover Code
                    </button>

                    {/* CLOSE VACANCY */}

                    {!submission.closed_at && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void removeEmployerJob(
                            submission,
                            "close"
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-100 disabled:opacity-50"
                      >
                        <XCircle className="h-4 w-4" />

                        Close Vacancy
                      </button>
                    )}

                    {/* PERMANENTLY DELETE VACANCY */}

                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void removeEmployerJob(
                          submission,
                          "delete"
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />

                      Delete
                    </button>

                  </div>

                  {/* VIEW PUBLIC VACANCY */}

                  {submission.is_live &&
                    submission.published_career_id && (
                      <Link
                        href={`/careers/${submission.published_career_id}`}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                      >
                        View Vacancy

                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}

                </div>

              </article>
            );
          })}

        </div>

      ) : (

        /* =========================================
           EMPTY STATE
        ========================================= */

        <div className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-12 text-center">

          <Building2 className="mx-auto mb-4 h-9 w-9 text-gray-400" />

          <h3 className="font-serif text-xl text-primary-dark">
            No Employer Submissions Found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            New employer submissions and update requests
            will automatically appear here when you load
            or refresh this page.
          </p>

        </div>
      )}

    </section>
  );
}