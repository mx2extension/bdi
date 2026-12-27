"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  CheckCircle2,
  Search,
  KeyRound,
  Trash2,
  Copy,
  Building2,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import {
  InclusionBadge,
  InclusionDetails,
} from "@/components/careers/InclusionFields";

type EmployerSubmission = {
  id: string;
  reference: string;
  employer_name: string;
  title: string;

  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;

  status?: string;
  pending_action?: string | null;
  request_version: number;
  closed_at?: string | null;
  is_live?: boolean;
  rejection_reason?: string | null;
  published_career_id?: string | null;

  job: {
    title?: string;
    employer_name?: string;
    location?: string;
    type?: string;
    department?: string;
    workplace_type?: string;
    description?: string;
    requirements?: string[];
    employer_website?: string;
    application_email?: string;
    application_phone?: string;
    application_url?: string;
    application_instructions?: string;
    application_deadline?: string;
    disability_inclusive?: boolean;
    disability_categories?: string[];
    accessibility_notes?: string;
  };
};

type ReviewResponse = {
  ok: boolean;
  records?: EmployerSubmission[];
  pending_count?: number;
  management_code?: string;
  reference?: string;
  message?: string;
};

export default function EmployerSubmissions() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const [records, setRecords] = useState<EmployerSubmission[]>([]);
  const [pendingCount, setPendingCount] = useState(0);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [recovered, setRecovered] = useState<{
    reference: string;
    code: string;
  } | null>(null);

  const request = useCallback(
    async (
      action: string,
      reference: string | null = null,
      version: number | null = null,
      reason: string | null = null,
      term: string | null = null
    ) => {
      const { data, error } = await supabase.rpc(
        "bdi_staff_career_review",
        {
          p_action: action,
          p_reference: reference,
          p_version: version,
          p_reason: reason,
          p_search: term,
        }
      );

      if (error) throw new Error(error.message);

      const result = data as ReviewResponse | null;

      if (!result?.ok) {
        throw new Error(
          result?.message || "Unable to process request."
        );
      }

      return result;
    },
    [supabase]
  );

  const loadRecords = useCallback(
    async (term = "") => {
      setLoading(true);

      try {
        const result = await request(
          "list",
          null,
          null,
          null,
          term
        );

        setRecords(result.records || []);
        setPendingCount(result.pending_count || 0);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load employer submissions."
        );
      } finally {
        setLoading(false);
      }
    },
    [request]
  );

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  const handleReview = async (
    submission: EmployerSubmission,
    action: "approve" | "reject"
  ) => {
    let reason = "";

    if (action === "reject") {
      const entered = window.prompt(
        "Reason for rejecting this request:"
      );

      if (entered === null) return;

      reason = entered;
    }

    setProcessing(submission.id);
    setError("");
    setNotice("");

    try {
      const result = await request(
        action,
        submission.reference,
        submission.request_version,
        reason
      );

      setNotice(result.message || "Request reviewed.");

      await loadRecords(search);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Review failed."
      );
    } finally {
      setProcessing("");
    }
  };

  const recoverCode = async (
    submission: EmployerSubmission
  ) => {
    if (
      !window.confirm(
        "Have you verified that this person owns the vacancy? Generating a replacement invalidates the old management code."
      )
    ) {
      return;
    }

    setProcessing(submission.id);
    setError("");

    try {
      const result = await request(
        "recover",
        submission.reference,
        null,
        "ownership-confirmed"
      );

      if (result.management_code) {
        setRecovered({
          reference: submission.reference,
          code: result.management_code,
        });
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to recover code."
      );
    } finally {
      setProcessing("");
    }
  };

  const removeJob = async (
    submission: EmployerSubmission,
    action: "close" | "delete"
  ) => {
    const confirmed = window.confirm(
      action === "delete"
        ? "Permanently delete this employer vacancy and invalidate its management code?"
        : "Close this vacancy and remove it from the public website?"
    );

    if (!confirmed) return;

    setProcessing(submission.id);
    setError("");
    setNotice("");

    try {
      const { data, error } = await supabase.rpc(
        "bdi_admin_remove_employer_job",
        {
          p_reference: submission.reference,
          p_request_version: submission.request_version,
          p_action: action,
        }
      );

      if (error) throw new Error(error.message);

      if (!data?.ok) {
        throw new Error(
          data?.message || "Unable to remove vacancy."
        );
      }

      setNotice(data.message || "Vacancy updated.");

      await loadRecords(search);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to remove vacancy."
      );
    } finally {
      setProcessing("");
    }
  };

  const filtered = records.filter((submission) => {
    if (filter === "pending") {
      return Boolean(submission.pending_action);
    }

    if (filter === "published") {
      return submission.is_live;
    }

    if (filter === "closed") {
      return Boolean(submission.closed_at);
    }

    if (filter === "inclusive") {
      return submission.job?.disability_inclusive === true;
    }

    return true;
  });

  return (
    <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl text-primary-dark">
            Employer submissions
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            {pendingCount} pending review
          </p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-md border border-gray-200 bg-transparent p-3 text-sm"
        >
          <option value="all">All submissions</option>
          <option value="pending">Pending review</option>
          <option value="published">Published</option>
          <option value="closed">Closed</option>
          <option value="inclusive">
            Disability-inclusive
          </option>
        </select>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void loadRecords(search);
        }}
        className="flex gap-2"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search reference, employer or position..."
          className="min-w-0 flex-1 rounded-md border border-gray-200 bg-transparent p-3 text-sm"
        />

        <button
          type="submit"
          aria-label="Search submissions"
          className="rounded-md bg-primary px-4 text-white"
        >
          <Search className="h-4 w-4" />
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="rounded-md bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="rounded-md bg-green-50 p-4 text-sm text-green-800"
        >
          {notice}
        </div>
      )}

      {recovered && (
        <div className="space-y-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
          <div className="flex justify-between gap-3">
            <h3 className="font-semibold text-primary-dark">
              Replacement management code
            </h3>

            <button
              type="button"
              aria-label="Hide replacement code"
              onClick={() => setRecovered(null)}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs text-gray-600">
            {recovered.reference}
          </p>

          <code className="block break-all text-lg text-primary-dark">
            {recovered.code}
          </code>

          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  recovered.code
                );
                setNotice("Replacement code copied.");
              } catch {
                setNotice("Please copy the code manually.");
              }
            }}
            className="inline-flex items-center gap-2 text-sm text-primary"
          >
            <Copy className="h-4 w-4" />
            Copy code
          </button>
        </div>
      )}

      {loading ? (
        <p className="py-8 text-center text-sm text-gray-600">
          Loading submissions...
        </p>
      ) : (
        <div className="space-y-4">
          {filtered.map((submission) => {
            const job = submission.job || {};
            const disabled = processing === submission.id;

            return (
              <article
                key={submission.id}
                className="space-y-4 rounded-lg border border-gray-200 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-gray-500">
                      {submission.reference}
                    </p>

                    <h3 className="mt-1 font-serif text-xl text-primary-dark">
                      {job.title || submission.title}
                    </h3>

                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                      <Building2 className="h-4 w-4" />
                      {job.employer_name ||
                        submission.employer_name}
                    </p>

                    <div className="mt-3">
                      <InclusionBadge value={job} />
                    </div>
                  </div>

                  <span className="rounded-md bg-primary/5 px-3 py-2 text-xs font-semibold text-primary">
                    {submission.pending_action
                      ? `Pending ${submission.pending_action}`
                      : submission.closed_at
                      ? "Closed"
                      : submission.is_live
                      ? "Published"
                      : submission.status || "Not published"}
                  </span>
                </div>

                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-primary">
                    View vacancy and verification details
                  </summary>

                  <div className="mt-4 space-y-4 text-sm text-gray-700">
                    <p>
                      <strong>Location:</strong> {job.location}
                    </p>

                    <p>
                      <strong>Type:</strong> {job.type}
                    </p>

                    <p>
                      <strong>Workplace:</strong>{" "}
                      {job.workplace_type || "Not specified"}
                    </p>

                    <p className="whitespace-pre-wrap break-words">
                      {job.description}
                    </p>

                    {job.requirements?.length ? (
                      <ul className="list-disc space-y-1 pl-5">
                        {job.requirements.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    ) : null}

                    {[
                      ["Department", job.department],
                      ["Website", job.employer_website],
                      ["Application email", job.application_email],
                      ["Application phone", job.application_phone],
                      ["Application link", job.application_url],
                      [
                        "Application instructions",
                        job.application_instructions,
                      ],
                      ["Deadline", job.application_deadline],
                    ].map(([label, value]) =>
                      value ? (
                        <p key={label} className="break-words">
                          <strong>{label}:</strong> {value}
                        </p>
                      ) : null
                    )}

                    <InclusionDetails value={job} />

                    {!job.disability_inclusive && (
                      <p className="text-xs text-gray-500">
                        No disability inclusion declaration.
                      </p>
                    )}

                    <div className="space-y-1 border-t border-gray-200 pt-4">
                      <p className="font-semibold text-primary-dark">
                        Private employer verification
                      </p>

                      <p>{submission.contact_name}</p>

                      <p className="break-all">
                        {submission.contact_email}
                      </p>

                      <p>{submission.contact_phone}</p>
                    </div>
                  </div>
                </details>

                {submission.rejection_reason && (
                  <p className="text-sm text-red-700">
                    {submission.rejection_reason}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 border-t border-gray-200 pt-4">
                  {submission.pending_action && (
                    <>
                      <button
                        disabled={disabled}
                        onClick={() =>
                          handleReview(submission, "approve")
                        }
                        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm text-white disabled:opacity-50"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Approve
                      </button>

                      <button
                        disabled={disabled}
                        onClick={() =>
                          handleReview(submission, "reject")
                        }
                        className="rounded-md border border-red-200 px-4 py-2.5 text-sm text-red-700"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  <button
                    disabled={disabled}
                    onClick={() => recoverCode(submission)}
                    className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2.5 text-sm text-primary"
                  >
                    <KeyRound className="h-4 w-4" />
                    Recover code
                  </button>

                  {!submission.closed_at && (
                    <button
                      disabled={disabled}
                      onClick={() =>
                        removeJob(submission, "close")
                      }
                      className="rounded-md border border-gray-200 px-3 py-2.5 text-sm text-gray-700"
                    >
                      Close vacancy
                    </button>
                  )}

                  <button
                    disabled={disabled}
                    onClick={() =>
                      removeJob(submission, "delete")
                    }
                    className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2.5 text-sm text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </article>
            );
          })}

          {!filtered.length && (
            <p className="py-8 text-center text-sm text-gray-500">
              No matching submissions.
            </p>
          )}
        </div>
      )}
    </section>
  );
}